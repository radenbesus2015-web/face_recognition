// config.ts untuk Next.js
function isSecureBy(pref: "auto" | "secure" | "insecure"): boolean {
  if (pref === "secure") return true;
  if (pref === "insecure") return false;
  return typeof window !== "undefined" ? window.location.protocol === "https:" : false;
}

function withSchemeSmart(base: string, scheme: string) {
  if (!base) {
    if (typeof window !== "undefined") return `${scheme}://${window.location.host}`;
    return "";
  }
  if (/^(https?|wss?):\/\//i.test(base)) {
    return base.replace(/^(https?|wss?):\/\//i, scheme + "://");
  }
  if (base.startsWith("/")) {
    const host = typeof window !== "undefined" ? window.location.host : "localhost";
    return `${scheme}://${host}${base}`;
  }
  return `${scheme}://${base}`;
}

const rawBase = (process.env.NEXT_PUBLIC_WS_HTTP_BASE || "").trim();
const tlsRaw = (process.env.NEXT_PUBLIC_TLS_CONNECTION || "auto").trim().toLowerCase() as
  | "auto" | "secure" | "insecure";

const isSecure = isSecureBy(tlsRaw);
const WS_SCHEME = isSecure ? "wss" : "ws";
const HTTP_SCHEME = isSecure ? "https" : "http";

export const CONFIG = {
  WS_HTTP_BASE: rawBase,
  TLS_CONNECTION: tlsRaw,
  isSecure,
  WS_SCHEME,
  HTTP_SCHEME,
  WS_API: withSchemeSmart(rawBase, WS_SCHEME),
  HTTP_API: withSchemeSmart(rawBase, HTTP_SCHEME),
};

export default CONFIG;

