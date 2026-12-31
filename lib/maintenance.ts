/**
 * Site-wide maintenance mode.
 *
 * Set MAINTENANCE_MODE=true (Vercel env var, then redeploy) and the proxy
 * answers every request with this self-contained page. It deliberately has no
 * external assets, no API calls and no app rendering, so it keeps working when
 * the backend (api./auth. hosts) is switched off entirely.
 *
 * Status is 503 + Retry-After so search engines treat the outage as temporary
 * and keep the existing index instead of dropping pages.
 */

const RETRY_AFTER_SECONDS = "86400"

export function isMaintenanceMode(): boolean {
  return process.env.MAINTENANCE_MODE === "true"
}

const PAGE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>AfroTransact is taking a short break</title>
<style>
  :root { color-scheme: light dark; --bg:#faf7f2; --fg:#1d1a16; --muted:#6b645a; --accent:#c2410c; }
  @media (prefers-color-scheme: dark) { :root { --bg:#14110e; --fg:#f3ede4; --muted:#a39a8d; --accent:#fb923c; } }
  * { box-sizing: border-box; }
  body { margin:0; min-height:100vh; display:grid; place-items:center; padding:24px;
         background:var(--bg); color:var(--fg);
         font:16px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif; }
  main { max-width:30rem; text-align:center; }
  .mark { font-weight:700; letter-spacing:.04em; color:var(--accent); font-size:.9rem; text-transform:uppercase; }
  h1 { font-size:clamp(1.6rem,5vw,2.2rem); line-height:1.2; margin:.6rem 0 1rem; }
  p { color:var(--muted); margin:0 0 .8rem; }
  a { color:var(--accent); }
</style>
</head>
<body>
<main>
  <div class="mark">AfroTransact</div>
  <h1>We&rsquo;re taking a short break</h1>
  <p>The marketplace is temporarily offline while we make some big improvements. Thank you for your patience and your support.</p>
  <p>Questions? Reach us at <a href="mailto:support@afrotransact.com">support@afrotransact.com</a>.</p>
</main>
</body>
</html>`

export function maintenanceResponse(): Response {
  return new Response(PAGE, {
    status: 503,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "retry-after": RETRY_AFTER_SECONDS,
      "cache-control": "no-store",
    },
  })
}
