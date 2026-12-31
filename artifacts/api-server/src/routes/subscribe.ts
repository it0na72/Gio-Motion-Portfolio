import { Router, type IRouter } from "express";
import { logger } from "../lib/logger";

/*
 * Newsletter signup for the free PDF, forwarded to Kit (ConvertKit).
 *
 * Two env vars on Render:
 *   KIT_API_KEY  the v3 API key from Kit settings
 *   KIT_FORM_ID  the numeric id of the form that delivers the PDF
 *
 * Without them the endpoint answers 503 and the page falls back to the
 * direct email address, so nothing breaks while the keys are missing.
 */

const KIT_ENDPOINT = "https://api.convertkit.com/v3/forms";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const WINDOW_MS = 60_000;
const LIMIT = 5;
const hits = new Map<string, { count: number; resetAt: number }>();

function overLimit(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now > entry.resetAt) {
    if (hits.size > 2000) hits.clear();
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > LIMIT;
}

const router: IRouter = Router();

router.post("/subscribe", async (req, res) => {
  if (overLimit(req.ip ?? "unknown")) {
    res.status(429).json({ error: "Too many attempts. Try again in a minute." });
    return;
  }

  const body = (req.body ?? {}) as Record<string, unknown>;
  const email =
    typeof body.email === "string" ? body.email.trim().slice(0, 160) : "";

  if (!EMAIL.test(email)) {
    res.status(400).json({ error: "That email does not look right." });
    return;
  }

  const apiKey = process.env.KIT_API_KEY;
  const formId = process.env.KIT_FORM_ID;

  if (!apiKey || !formId) {
    logger.warn("subscribe: KIT_API_KEY or KIT_FORM_ID missing");
    res.status(503).json({ error: "Newsletter is not configured yet." });
    return;
  }

  try {
    const response = await fetch(`${KIT_ENDPOINT}/${formId}/subscribe`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: apiKey,
        email,
        fields: { source: "portfolio" },
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      logger.error(
        { status: response.status, detail: detail.slice(0, 300) },
        "subscribe: Kit rejected the request",
      );
      res.status(502).json({ error: "Kit rejected the request." });
      return;
    }

    logger.info({ source: "portfolio" }, "subscribe: new subscriber");
    res.status(200).json({ ok: true });
  } catch (error) {
    logger.error({ err: error }, "subscribe: request failed");
    res.status(502).json({ error: "Could not reach the newsletter." });
  }
});

export default router;
