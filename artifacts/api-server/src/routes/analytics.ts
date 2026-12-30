import { timingSafeEqual } from "node:crypto";
import { Router, type IRouter } from "express";
import { logger } from "../lib/logger";

/*
 * First-party, cookie-less analytics.
 *
 * One POST per page view, aggregated at write time into per-day counters.
 * Nothing personal is stored: no IP, no user id, no cookie. Only the country
 * that the platform resolves at the edge, the referrer host, a coarse device
 * class and the page path.
 *
 * Storage is pluggable:
 *   - Upstash Redis REST (set UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN)
 *   - otherwise an in-process store, which resets when the service restarts
 *
 * The dashboard is protected by ANALYTICS_TOKEN.
 */

type Bucket = "path" | "ref" | "country" | "device" | "lang";

type DayCounters = {
  total: number;
  path: Record<string, number>;
  ref: Record<string, number>;
  country: Record<string, number>;
  device: Record<string, number>;
  lang: Record<string, number>;
};

const emptyDay = (): DayCounters => ({
  total: 0,
  path: {},
  ref: {},
  country: {},
  device: {},
  lang: {},
});

const memory = new Map<string, DayCounters>();
const memoryDays: string[] = [];
const MAX_DAYS = 120;

const UPSTASH_URL = process.env.UPSTASH_REDIS_REST_URL;
const UPSTASH_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
const hasUpstash = Boolean(UPSTASH_URL && UPSTASH_TOKEN);

/*
 * Days are bucketed in the owner's timezone (Asia/Tokyo by default) so the
 * dashboard matches what he sees on the clock, not UTC midnight.
 */
const TZ_OFFSET_MINUTES = Number(process.env.ANALYTICS_TZ_OFFSET ?? 540);
const TZ_OFFSET_MS = TZ_OFFSET_MINUTES * 60 * 1000;

const dayKey = (date: Date) =>
  new Date(date.getTime() + TZ_OFFSET_MS).toISOString().slice(0, 10);

async function upstash(command: unknown[]) {
  if (!UPSTASH_URL || !UPSTASH_TOKEN) return null;
  try {
    const response = await fetch(UPSTASH_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${UPSTASH_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(command),
    });
    if (!response.ok) return null;
    return (await response.json()) as { result?: unknown };
  } catch {
    return null;
  }
}

function dayCounters(day: string) {
  let counters = memory.get(day);
  if (!counters) {
    counters = emptyDay();
    memory.set(day, counters);
    memoryDays.push(day);
    while (memoryDays.length > MAX_DAYS) {
      const oldest = memoryDays.shift();
      if (oldest) memory.delete(oldest);
    }
  }
  return counters;
}

async function bumpView(day: string) {
  dayCounters(day).total += 1;
  if (!hasUpstash) return;
  await upstash(["HINCRBY", `gio:${day}:total`, "views", 1]);
}

async function bump(day: string, bucket: Bucket, value: string) {
  const counters = dayCounters(day);
  counters[bucket][value] = (counters[bucket][value] ?? 0) + 1;
  if (!hasUpstash) return;
  await upstash(["HINCRBY", `gio:${day}:${bucket}`, value, 1]);
}

const clean = (value: unknown, max = 120) => {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
};

function deviceFromUserAgent(ua: string) {
  const value = ua.toLowerCase();
  if (/ipad|tablet|playbook|silk/.test(value)) return "tablet";
  if (/mobi|android|iphone|ipod/.test(value)) return "mobile";
  return "desktop";
}

function referrerHost(value: string) {
  if (!value) return "direct";
  try {
    const url = new URL(value);
    if (url.hostname.endsWith("gio.lusonihongo.com")) return "internal";
    return url.hostname.replace(/^www\./, "");
  } catch {
    return "direct";
  }
}

/*
 * Render does not expose a country header, so when no edge header is present
 * we resolve the country once per IP and keep only the two-letter code.
 * The IP itself lives in a small in-process cache for six hours and is never
 * written to storage.
 */
const GEO_ENABLED = process.env.ANALYTICS_GEO !== "off";
const GEO_TTL = 6 * 60 * 60 * 1000;
const geoCache = new Map<string, { country: string; at: number }>();

function isPrivateIp(ip: string) {
  if (!ip) return true;
  const value = ip.replace(/^::ffff:/, "");
  return (
    value === "::1" ||
    value === "127.0.0.1" ||
    value.startsWith("127.") ||
    value.startsWith("10.") ||
    value.startsWith("192.168.") ||
    value.startsWith("fc") ||
    value.startsWith("fd") ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(value)
  );
}

async function geoLookup(ip: string): Promise<string> {
  const cached = geoCache.get(ip);
  if (cached && Date.now() - cached.at < GEO_TTL) return cached.country;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1500);
  try {
    const response = await fetch(
      `http://ip-api.com/json/${encodeURIComponent(ip)}?fields=status,countryCode`,
      { signal: controller.signal },
    );
    const json = (await response.json()) as {
      status?: string;
      countryCode?: string;
    };
    const country =
      json.status === "success" && json.countryCode
        ? json.countryCode.toUpperCase().slice(0, 2)
        : "XX";
    if (geoCache.size > 500) geoCache.clear();
    geoCache.set(ip, { country, at: Date.now() });
    return country;
  } catch {
    return "XX";
  } finally {
    clearTimeout(timer);
  }
}

/*
 * Cheap abuse guard: a real visit sends one beacon per route change, so a
 * ceiling of sixty per minute per IP never touches a person and still keeps
 * a script from inflating the numbers.
 */
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT = 60;
const hits = new Map<string, { count: number; resetAt: number }>();

function overLimit(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now > entry.resetAt) {
    if (hits.size > 2000) hits.clear();
    hits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT;
}

const router: IRouter = Router();

router.post("/track", async (req, res) => {
  if (overLimit(req.ip ?? "unknown")) {
    res.status(204).end();
    return;
  }
  const body = (req.body ?? {}) as Record<string, unknown>;
  const path = clean(body.path, 160) || "/";
  const lang = clean(body.lang, 12).toLowerCase().slice(0, 5) || "unknown";
  const referrer = referrerHost(clean(body.referrer, 300));
  const headerCountry = clean(
      (req.headers["cf-ipcountry"] as string) ||
        (req.headers["x-vercel-ip-country"] as string) ||
        (req.headers["x-country"] as string),
      2,
    ).toUpperCase();
  const ip = req.ip ?? "";
  const country =
    headerCountry ||
    (GEO_ENABLED && !isPrivateIp(ip) ? await geoLookup(ip) : "XX");
  const device = deviceFromUserAgent(
    typeof req.headers["user-agent"] === "string"
      ? req.headers["user-agent"]
      : "",
  );

  const day = dayKey(new Date());
  await Promise.all([
    bumpView(day),
    bump(day, "path", path),
    bump(day, "ref", referrer),
    bump(day, "country", country),
    bump(day, "device", device),
    bump(day, "lang", lang),
  ]);

  res.status(204).end();
});

const token = () => process.env.ANALYTICS_TOKEN ?? "";

function authorised(header: string | undefined) {
  const expected = token();
  if (!expected) return false;
  const provided = (header ?? "").replace(/^Bearer\s+/i, "");
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

async function readDay(day: string): Promise<DayCounters | null> {
  if (hasUpstash) {
    const buckets: Bucket[] = ["path", "ref", "country", "device", "lang"];
    const results = await Promise.all(
      buckets.map((bucket) => upstash(["HGETALL", `gio:${day}:${bucket}`])),
    );
    const total = await upstash(["HGETALL", `gio:${day}:total`]);
    const counters = emptyDay();
    const parse = (raw: unknown) => {
      const list = Array.isArray(raw) ? raw : [];
      const out: Record<string, number> = {};
      for (let index = 0; index < list.length; index += 2) {
        out[String(list[index])] = Number(list[index + 1]) || 0;
      }
      return out;
    };
    counters.path = parse(results[0]?.result);
    counters.ref = parse(results[1]?.result);
    counters.country = parse(results[2]?.result);
    counters.device = parse(results[3]?.result);
    counters.lang = parse(results[4]?.result);
    counters.total = parse(total?.result).views ?? 0;
    return counters.total > 0 ? counters : null;
  }
  return memory.get(day) ?? null;
}

router.get("/analytics/summary", async (req, res) => {
  if (!token()) {
    res.status(503).json({ error: "ANALYTICS_TOKEN is not configured." });
    return;
  }
  if (!authorised(req.headers.authorization)) {
    res.status(401).json({ error: "Unauthorised." });
    return;
  }

  const requested = Number.parseInt(String(req.query.days ?? "30"), 10);
  const days = Math.min(365, Math.max(1, Number.isFinite(requested) ? requested : 30));

  const today = new Date();
  const labels: string[] = [];
  const totals: DayCounters[] = [];
  const merged = emptyDay();

  for (let offset = days - 1; offset >= 0; offset -= 1) {
    const day = dayKey(new Date(today.getTime() - offset * 86_400_000));
    labels.push(day);
    const counters = (await readDay(day)) ?? emptyDay();
    totals.push(counters);
    merged.total += counters.total;
    for (const bucket of ["path", "ref", "country", "device", "lang"] as Bucket[]) {
      for (const [key, value] of Object.entries(counters[bucket])) {
        merged[bucket][key] = (merged[bucket][key] ?? 0) + value;
      }
    }
  }

  const top = (record: Record<string, number>, limit = 8) =>
    Object.entries(record)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([name, count]) => ({ name, count }));

  res.json({
    days,
    storage: hasUpstash ? "upstash" : "memory",
    total: merged.total,
    daily: labels.map((day, index) => ({ day, views: totals[index].total })),
    paths: top(merged.path, 10),
    referrers: top(merged.ref, 8),
    countries: top(merged.country, 10),
    devices: top(merged.device, 3),
    languages: top(merged.lang, 6),
    uniqueDays: labels.filter((_, index) => totals[index].total > 0).length,
  });
});

router.get("/analytics/health", (_req, res) => {
  res.json({
    configured: Boolean(token()),
    storage: hasUpstash ? "upstash" : "memory",
    daysInMemory: memoryDays.length,
  });
});

logger.info(
  { storage: hasUpstash ? "upstash" : "memory" },
  "analytics ready",
);

export default router;
