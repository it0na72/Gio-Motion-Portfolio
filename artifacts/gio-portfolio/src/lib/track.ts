const API_BASE = import.meta.env.VITE_API_URL || "/api";

/**
 * One request per page view, no cookies, no identifiers.
 * The API stores only aggregate counters (path, referrer host, country,
 * device class, language).
 */
export function trackPageView(path: string) {
  if (typeof window === "undefined") return;
  if (path.startsWith("/analytics") || path.startsWith("/model")) return;
  if (import.meta.env.VITE_DISABLE_ANALYTICS === "true") return;

  const body = JSON.stringify({
    path,
    referrer: document.referrer,
    lang: navigator.language,
  });

  try {
    void fetch(`${API_BASE}/track`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    /* analytics must never break the page */
  }
}
