/** Public URLs only: prevents accidental localhost canonicals or unsafe links. */
export function httpsUrl(value: string | undefined): string {
  if (!value) return "";
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password || url.hostname === "localhost" || /^(127\.|0\.|192\.168\.|10\.)/.test(url.hostname) || url.hostname === "[::1]") return "";
    return url.href;
  } catch { return ""; }
}
export function canonicalOrigin(value: string | undefined): string {
  const safe = httpsUrl(value);
  if (!safe) return "";
  const url = new URL(safe);
  if (url.hostname === "www.pezvo.in") url.hostname = "pezvo.in";
  return url.origin;
}
export function isIndexableDeployment(origin: string, environment?: string, mode?: string): boolean {
  return !!canonicalOrigin(origin) && environment !== "preview" && environment !== "development" && mode === "production";
}
