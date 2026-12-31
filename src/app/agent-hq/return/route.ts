import { createHash } from "node:crypto";

// This response is identical for every request. Do not use the site layout,
// analytics, cookies or a server-side redirect that would expose a login code.
const script = `
"use strict";
const query = new URLSearchParams(location.search);
history.replaceState(null, "", location.pathname);
const state = query.get("state") || "";
if (location.origin === "https://pezvo.in" && /^[a-zA-Z0-9_-]{43}$/.test(state)
    && query.getAll("state").length === 1) {
  const code = query.get("code");
  const result = new URLSearchParams({state});
  if (code && code.length <= 6000 && query.getAll("code").length === 1 && !query.has("error")) {
    result.set("code", code);
  } else {
    result.set("error", "cancelled");
  }
  document.getElementById("status").textContent = "Returning to Agent HQ on your Mac…";
  location.replace("http://127.0.0.1:8769/#finish=" + encodeURIComponent(result.toString()));
}
`;
const css = `
body{margin:0;background:#f0f7f6;color:#103d47;font:16px/1.55 system-ui,sans-serif}
main{max-width:420px;margin:15vh auto;padding:30px;background:white;border:1px solid #c7dedc;border-radius:18px}
strong{font-size:13px;letter-spacing:.1em;color:#086b6a}
h1{margin:14px 0 8px;letter-spacing:-.03em;font-size:27px}p{margin:0;color:#37575f}
`;
function allow(value: string) {
  return "'sha256-" + createHash("sha256").update(value).digest("base64") + "'";
}

export const dynamic = "force-dynamic";
export function GET() {
  return new Response(`<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer"><title>PEZVO · Agent HQ sign-in</title>
<style>${css}</style></head><body><main><strong>PEZVO</strong><h1>Connect to Agent HQ</h1>
<p id="status">Open Connections in Agent HQ on your Mac to start signing in. Keep the app running until you return.</p>
</main><script>${script}</script></body></html>`, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store, max-age=0",
      "Content-Security-Policy": `default-src 'none'; script-src ${allow(script)}; style-src ${allow(css)}; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,
      "X-Robots-Tag": "noindex, nofollow, noarchive",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
    },
  });
}
