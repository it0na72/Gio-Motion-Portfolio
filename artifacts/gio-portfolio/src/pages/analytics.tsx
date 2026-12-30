import { useCallback, useEffect, useMemo, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import "./analytics.css";

type Entry = { name: string; count: number };

type Summary = {
  days: number;
  storage: "upstash" | "memory";
  total: number;
  uniqueDays: number;
  daily: { day: string; views: number }[];
  paths: Entry[];
  referrers: Entry[];
  countries: Entry[];
  devices: Entry[];
  languages: Entry[];
};

const API_BASE = import.meta.env.VITE_API_URL || "/api";
const TOKEN_KEY = "gio.analytics.token";

const copy = {
  pt: {
    eyebrow: "privado",
    title: "Analytics",
    intro:
      "Visitas agregadas ao site, sem cookies e sem recolher dados pessoais. Só fica registado o caminho, a origem, o país, o tipo de dispositivo e o idioma.",
    token: "Token de acesso",
    tokenHint: "O mesmo valor de ANALYTICS_TOKEN no Render.",
    unlock: "Entrar",
    lockError: "Token inválido.",
    days: (value: number) => `Últimos ${value} dias`,
    views: "Visitas",
    perDay: "Média por dia",
    activeDays: "Dias com tráfego",
    topCountry: "País principal",
    daily: "Visitas por dia",
    paths: "Páginas",
    referrers: "Origem",
    countries: "Países",
    devices: "Dispositivos",
    languages: "Idiomas",
    empty: "Sem dados neste período.",
    memory:
      "Armazenamento em memória: o contador reinicia quando o serviço do Render adormece ou é redesenhado. Liga o Upstash para guardar histórico.",
    upstash: "Histórico persistente (Upstash).",
    loading: "A carregar",
    signOut: "Sair",
    error: "Não foi possível carregar os dados.",
    today: "hoje",
  },
  en: {
    eyebrow: "private",
    title: "Analytics",
    intro:
      "Aggregate site visits, no cookies and no personal data. Only the path, the source, the country, the device class and the language are stored.",
    token: "Access token",
    tokenHint: "The same value as ANALYTICS_TOKEN on Render.",
    unlock: "Enter",
    lockError: "Invalid token.",
    days: (value: number) => `Last ${value} days`,
    views: "Views",
    perDay: "Daily average",
    activeDays: "Days with traffic",
    topCountry: "Top country",
    daily: "Views per day",
    paths: "Pages",
    referrers: "Source",
    countries: "Countries",
    devices: "Devices",
    languages: "Languages",
    empty: "No data in this period.",
    memory:
      "In-memory storage: the counter resets when the Render service sleeps or redeploys. Connect Upstash to keep history.",
    upstash: "Persistent history (Upstash).",
    loading: "Loading",
    signOut: "Sign out",
    error: "Could not load the data.",
    today: "today",
  },
  jp: {
    eyebrow: "非公開",
    title: "アクセス解析",
    intro:
      "クッキーを使わず、個人情報も保存しないアクセス集計です。記録するのはページ、参照元、国、端末の種類、言語だけです。",
    token: "アクセストークン",
    tokenHint: "Render の ANALYTICS_TOKEN と同じ値です。",
    unlock: "開く",
    lockError: "トークンが正しくありません。",
    days: (value: number) => `過去${value}日`,
    views: "閲覧数",
    perDay: "1日平均",
    activeDays: "閲覧のあった日",
    topCountry: "主な国",
    daily: "日別の閲覧数",
    paths: "ページ",
    referrers: "参照元",
    countries: "国",
    devices: "端末",
    languages: "言語",
    empty: "この期間のデータはありません。",
    memory:
      "メモリ保存のため、Render のサービスが停止または再起動すると集計はリセットされます。履歴を残すには Upstash を接続してください。",
    upstash: "履歴を保存中（Upstash）。",
    loading: "読み込み中",
    signOut: "終了",
    error: "データを読み込めませんでした。",
    today: "今日",
  },
} as const;

const deviceLabels: Record<string, Record<string, string>> = {
  pt: { desktop: "Computador", mobile: "Telemóvel", tablet: "Tablet" },
  en: { desktop: "Desktop", mobile: "Mobile", tablet: "Tablet" },
  jp: { desktop: "パソコン", mobile: "スマホ", tablet: "タブレット" },
};

function useRegionNames(lang: string) {
  return useCallback(
    (code: string) => {
      if (!code || code === "XX") return "?";
      try {
        return (
          new Intl.DisplayNames([lang], { type: "region" }).of(code) ?? code
        );
      } catch {
        return code;
      }
    },
    [lang],
  );
}

function useLanguageNames(lang: string) {
  return useCallback(
    (code: string) => {
      try {
        return (
          new Intl.DisplayNames([lang], { type: "language" }).of(code) ?? code
        );
      } catch {
        return code;
      }
    },
    [lang],
  );
}

function Bars({
  title,
  entries,
  format,
}: {
  title: string;
  entries: Entry[];
  format?: (name: string) => string;
}) {
  const max = Math.max(1, ...entries.map((entry) => entry.count));
  return (
    <section className="an-panel">
      <h2>{title}</h2>
      {entries.length === 0 ? (
        <p className="an-empty">-</p>
      ) : (
        <ul className="an-list">
          {entries.map((entry) => (
            <li key={entry.name}>
              <div className="an-list-head">
                <span className="an-list-name">
                  {format ? format(entry.name) : entry.name}
                </span>
                <span className="an-list-count">{entry.count}</span>
              </div>
              <span
                className="an-bar"
                style={{ width: `${Math.max(2, (entry.count / max) * 100)}%` }}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function AnalyticsPage() {
  const { language } = useLanguage();
  const t = copy[language] ?? copy.en;
  const [token, setToken] = useState(
    () => sessionStorage.getItem(TOKEN_KEY) ?? "",
  );
  const [draft, setDraft] = useState("");
  const [days, setDays] = useState(30);
  const [data, setData] = useState<Summary | null>(null);
  const [status, setStatus] = useState<"locked" | "loading" | "ready" | "error">(
    token ? "loading" : "locked",
  );
  const [message, setMessage] = useState("");

  const regionName = useRegionNames(language);
  const languageName = useLanguageNames(language);

  useEffect(() => {
    const robots = document.querySelector<HTMLMetaElement>(
      'meta[name="robots"]',
    );
    const previous = robots?.content;
    if (robots) robots.content = "noindex, nofollow";
    const previousTitle = document.title;
    document.title = `Analytics | Gio`;
    return () => {
      if (robots && previous !== undefined) robots.content = previous;
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    setStatus("loading");
    fetch(`${API_BASE}/analytics/summary?days=${days}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (response) => {
        if (cancelled) return;
        if (response.status === 401) {
          sessionStorage.removeItem(TOKEN_KEY);
          setToken("");
          setStatus("locked");
          setMessage(t.lockError);
          return;
        }
        if (!response.ok) throw new Error(String(response.status));
        const json = (await response.json()) as Summary;
        setData(json);
        setStatus("ready");
        setMessage("");
      })
      .catch(() => {
        if (!cancelled) {
          setStatus("error");
          setMessage(t.error);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [token, days, t.lockError, t.error]);

  const peak = useMemo(
    () => Math.max(1, ...(data?.daily.map((entry) => entry.views) ?? [1])),
    [data],
  );

  const kpis = useMemo(() => {
    if (!data) return [];
    return [
      { label: t.views, value: data.total.toLocaleString(language) },
      {
        label: t.perDay,
        value: (data.total / Math.max(1, data.days)).toLocaleString(language, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        }),
      },
      { label: t.activeDays, value: `${data.uniqueDays}/${data.days}` },
      {
        label: t.topCountry,
        value: data.countries[0] ? regionName(data.countries[0].name) : "-",
      },
    ];
  }, [data, language, regionName, t]);

  if (status === "locked") {
    return (
      <section className="an-page">
        <div className="an-shell">
          <div className="an-lock">
            <p className="an-eyebrow">{t.eyebrow}</p>
            <h1>{t.title}</h1>
            <p className="an-intro">{t.intro}</p>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                const value = draft.trim();
                if (!value) return;
                sessionStorage.setItem(TOKEN_KEY, value);
                setToken(value);
                setStatus("loading");
              }}
            >
              <label htmlFor="an-token">{t.token}</label>
              <input
                id="an-token"
                type="password"
                autoComplete="off"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="ANALYTICS_TOKEN"
              />
              <button type="submit">{t.unlock}</button>
            </form>
            <p className="an-hint">{message || t.tokenHint}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="an-page">
      <div className="an-shell">
        <header className="an-header">
          <div>
            <p className="an-eyebrow">{t.eyebrow}</p>
            <h1>{t.title}</h1>
          </div>
          <div className="an-actions">
            <div className="an-range" role="group" aria-label={t.days(days)}>
              {[7, 30, 90].map((value) => (
                <button
                  key={value}
                  type="button"
                  className={value === days ? "is-active" : undefined}
                  onClick={() => setDays(value)}
                >
                  {value}d
                </button>
              ))}
            </div>
            <button
              type="button"
              className="an-signout"
              onClick={() => {
                sessionStorage.removeItem(TOKEN_KEY);
                setToken("");
                setData(null);
                setStatus("locked");
              }}
            >
              {t.signOut}
            </button>
          </div>
        </header>

        <p className="an-intro">{t.intro}</p>

        <p className={`an-storage ${data?.storage === "memory" ? "is-warn" : ""}`}>
          {data?.storage === "memory" ? t.memory : t.upstash}
        </p>

        {status === "error" && <p className="an-error">{message}</p>}
        {status === "loading" && !data && <p className="an-empty">{t.loading}</p>}

        {data && (
          <>
            <div className="an-kpis">
              {kpis.map((kpi) => (
                <div className="an-kpi" key={kpi.label}>
                  <span>{kpi.label}</span>
                  <strong>{kpi.value}</strong>
                </div>
              ))}
            </div>

            <section className="an-panel an-chart">
              <h2>{t.daily}</h2>
              {data.total === 0 && <p className="an-empty">{t.empty}</p>}
              <div className="an-chart-plot">
                {data.daily.map((entry) => (
                  <div
                    className="an-chart-col"
                    key={entry.day}
                    title={`${entry.day}: ${entry.views}`}
                  >
                    <span
                      className={entry.views > 0 ? "an-chart-bar" : "an-chart-bar is-zero"}
                      style={{
                        height: `${entry.views === 0 ? 2 : Math.max(4, (entry.views / peak) * 100)}%`,
                      }}
                    />
                  </div>
                ))}
              </div>
              <div className="an-chart-axis">
                <span>{data.daily[0]?.day}</span>
                <span>{data.daily[data.daily.length - 1]?.day}</span>
              </div>
            </section>

            <div className="an-grid">
              <Bars title={t.paths} entries={data.paths} />
              <Bars title={t.referrers} entries={data.referrers} />
              <Bars
                title={t.countries}
                entries={data.countries}
                format={regionName}
              />
              <Bars
                title={t.devices}
                entries={data.devices}
                format={(name) => deviceLabels[language]?.[name] ?? name}
              />
              <Bars
                title={t.languages}
                entries={data.languages}
                format={languageName}
              />
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default AnalyticsPage;
