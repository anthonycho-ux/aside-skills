---
name: `derive-site-api`
description: `Capture a site's private JSON/GraphQL API from the Aside browser, then replay it browserless over plain HTTP. Use when a site has no public API but its pages fetch JSON, when looping browser navigation, or when building a CLI for a site.`
autoInject:
  keywords:
      - `site api`
      - `private api`
      - `graphql`
      - `capture api`
      - `xhr replay`

---

# Derive a site's private API

## Goal

Watch a real page make its own JSON calls once, steal the exact request shape, then call that endpoint directly with stdlib HTTP forever after. No browser in the loop.

## Intent

Driving a browser per request costs seconds and real memory. The page underneath is almost always a thin shell over a private JSON API. One capture pays for unlimited cheap calls. This captures and replays. It does not bypass auth, solve CAPTCHAs, or forge credentials. If the site needs a session, carry its headers forward, never fake them.

## Aside environment, read this first

The canonical Hermes skill `har-derived-api-client` assumes Playwright with `record_har_path` or a reachable CDP endpoint. **Neither works from an Aside REPL session.** Proven 2026-08-14 on open.spotify.com.

- `attachBrowserTab()` returns a wrapper, not a Playwright `Page`. There is no `.context()`, so `newCDPSession()` is unavailable.
- The wrapper exposes `_sendToTarget(method, params)` and `Network.enable` accepts the call, but `page.on('Network.responseReceived')` never fires. The event emitter is not wired to raw CDP domains. Do not spend turns on this.
- Working path is to monkeypatch `window.fetch` inside the page with `page.evaluate()`, stash results on a `window` global, then read them back.

Run the capture in the main session, not a subagent. Subagents get no access to the parent's authenticated tabs.

## Procedure

1. **Find the tab.** `listBrowserTabs()`, then `attachBrowserTab(targetId)`. Confirm login state from a snapshot before assuming the session is authenticated. A logged out page still renders playlists and public content, so a plausible looking page proves nothing.

2. **Patch fetch before the interaction fires.** Preserve the original on a global so repeated patches do not nest.

```js
await page.evaluate(() => {
  window.__capturedCalls = [];
  const orig = window.__origFetch || window.fetch;
  window.__origFetch = orig;
  window.fetch = async function (...args) {
    const url = typeof args[0] === 'string' ? args[0] : args[0]?.url;
    const method = args[1]?.method || 'GET';
    const h = args[1]?.headers;
    const reqHeaders = h instanceof Headers ? Object.fromEntries(h.entries()) : h || null;
    const reqBody = typeof args[1]?.body === 'string' ? args[1].body : null;
    const resp = await orig.apply(this, args);
    try {
      const c = resp.clone();
      const ct = c.headers.get('content-type') || '';
      const respBody = ct.includes('json') ? (await c.text()).slice(0, 6000) : null;
      window.__capturedCalls.push({ url, method, reqHeaders, reqBody, status: resp.status, respBody });
    } catch (e) {}
    return resp;
  };
});
```

3. **Trigger the real interaction.** Fill the search box, click the button, whatever fires the XHR. Debounced inputs need a genuine pause, so `await sleep(3000)` after filling. Clearing and refilling the field is the cheapest way to fire a fresh call.

4. **Read the calls back.** `await page.evaluate(() => window.__capturedCalls)`.

5. **Pick the right entry.** One user action can produce several calls to the same endpoint, and only some carry a body. Filter, never grab the first match.

```js
const hits = calls.filter(c => c.url?.includes('<endpoint fragment>'));
const target = hits.find(c => c.reqBody);
```

6. **Write the client with stdlib only.** Recreate method, path, query, body, and the headers the site actually needs. Auth token, client token, app platform, app version. Then test it from a terminal, outside the browser entirely. That run is the proof, not the capture.

7. **Verify against a second and third query.** One success can be a cached fluke.

## Pitfalls

- **On a 401/403, diff credentials between captures before blaming anything else.** Verified 2026-10-08 on the Hermes-side `har-derived-api-client` run: Spotify anonymous sessions keep the Bearer token stable across sessions while `client-token` rotates per session. The first 401 there was a truncated hardcoded token, not expiry - a credential diff between two captures separates the rotating fields from the durable ones instantly. Never guess which credential expired.
- **UA rejection is site-dependent, not universal.** Many sites reject `python-urllib`/`python-requests` while accepting an identical request claiming to be Chrome (Spotify did), but Greenhouse returned HTTP 200 to both browser UA and `Python-urllib/3.11` with identical bodies (verified live 2026-10-08). Copying a real desktop Chrome UA remains the safe default - just don't assume a 403 means UA until credentials have been diffed.
- **Grabbing the first matching call yields an empty body.** Filter for the entry that has one.
- **`reqBody` arrives undefined when the site passes a `Request` object** instead of url plus options. Handle both branches, clone the Request, and `await .text()` it.
- **A snapshot showing personal looking content is not proof of login.** Check for a Log in button.
- **Tokens expire.** The derived client is only as durable as the credential it carries. Re-capture when it starts returning 401. Persisted GraphQL hashes also rotate with app releases.
- **Full navigation wipes the patch.** `page.reload()` and `page.goto()` destroy an in-page `window.fetch` patch; SPA clicks keep it alive. Trigger the capture with in-app navigation (click Home, open a result, expand a list), or re-patch after every full load. Proven 2026-08-16 on open.spotify.com: two hook installs were silently wiped by reloads before switching to in-app clicks.
- **Truncated headers break the replay.** Logging `auth.slice(0, 80)` for readability is fine, but store the full header value. Spotify bearer tokens are ~400 chars; replaying a truncated one returns 401 while the live page's identical call succeeds. The 401 is a data bug, not an expired token.
- **Token endpoints can be anti-abuse gated.** Spotify's `/api/token` requires a TOTP computed from a secret inside the JS bundle, so calling it directly returns 400 Unauthorized request. Capture the Authorization header from a real api-partner call instead of chasing the token endpoint.
- **Server rendered pages have no XHR to derive.** The data came inside the HTML. Scrape it or find the interaction that does fetch JSON. An empty derivation (`No API-looking entries found`, exit 1) IS the verdict - treat it as an honest signal, not a failure of the tool (verified on Wikipedia Main Page 2026-10-08).
- **Query semantics must be verified per site.** A `keyword` param is often plain text matching, not a structured filter: on Greenhouse Flexport, `keyword=remote` matched `Canada Remote` location text and Account Executive roles alike - it is not a remote-work filter. Read the returned rows before trusting a keyword as a digest criterion.
- **Rotating per-session credentials make browserless replay pointless.** When the credential that matters rotates every session (Spotify `client-token`), each replay needs a fresh capture, which means the browser stays in the loop. Use this technique for such sites only when a real token-refresh strategy exists.
- **The capture file holds live secrets.** Treat any saved client or HAR as sensitive and delete it once the shape is understood.

## Verification

The technique is proven only when a script run from a plain terminal, with no browser process involved, returns the same data the page showed. Quote that terminal output. A successful capture proves nothing on its own.

Worked reference, Spotify search, 2026-08-14. Endpoint `POST api-partner.spotify.com/pathfinder/v2/query`, operation `searchDesktop`, persisted query sha256 hash in `extensions`, headers `authorization` Bearer plus `client-token` plus `app-platform: WebPlayer`. Replayed with `urllib` across three queries after adding a Chrome User-Agent.

Worked reference 2, Spotify library, 2026-08-16 (entry: 2026-08-16 19:05 MDT). Same endpoint, operations `libraryV3` (hash `cb996f38c4e0f98c53e46546e0b58f1ed34ab6c31cd00d17698af6ce2ac0f3af`, returns `me.libraryV3.items[].item.data`) and `fetchPlaylist` (hash `91d4c2bc3e0cd1bc672281c4f1f59f43ff55ba726ca04a45810d99bd091f3f0e`, returns `playlistV2.content`). Playlist content items arrive under `itemV2`, not `item`; `content.totalCount` is the true track count. Bearer token captured from a live in-page call after OTP login; no `client-token` header was required for these operations.

## Worked reference 3

Greenhouse public job board (Remix app), verified by Hermes `har-derived-api-client` run and independently re-verified by Sol via curl, 2026-10-08. Endpoint `GET https://job-boards.greenhouse.io/<board>?_data=routes/$url_token&keyword=<query>` - the search is a Remix loader reload, not a separate JSON search endpoint; `_data` selects the loader route. No cookies or tokens needed for public boards. Returns `jobPosts.data[]` (title, location, department) plus `departments[]` for filter construction. Replays with `urllib` stdlib, no browser in the loop. Note: keyword is text matching, not a structured filter (see Pitfalls).

## Operational notes (from the 2026-10-08 Hermes verification)

- **Run the skill's replay scripts directly, not through `hermes -z`.** Two `hermes -z` runs died silently with 0-byte logs under gateway/cron contention - Hermes only flushes output on completion. The capture/replay scripts are plain Python; LLM routing around them is the fragile part. The LLM's value was analysis and honest reporting, not execution.
- **scp Python files to sov; never heredoc them.** f-string heredocs break on shell interpolation and `+` characters truncate token extraction. Write the file locally, `scp`, verify, run.

## Notes

Legal and practical boundary. This replays requests the user's own browser already makes, as that user. It does not defeat access control. Do not use it to scrape at a volume the site would not tolerate, and do not carry another person's session.

- **Price the browser before pricing an API.** Before recommending a paid data API, check whether a logged-in page already renders the same data. If the page streams over websocket (fetch-patch captures nothing), read the rendered DOM with `snapshot()` instead. Proven 2026-10-09: TradingView's SPX options chain gave per-strike greeks, IV, OI and volume for USD 0, after a USD 5 to 199/mo API comparison had missed it. The user caught it, not the agent.

## Worked reference 4 - real-time spot price without the browser (2026-10-29)

TradingView streams quotes over a persistent WebSocket; there is nothing to distill for spot price. A fetch/XHR patch captures only `data.tradingview.com/ping` and a telemetry endpoint - the actual price feed never goes through HTTP.

**Working lane:** Yahoo `^GSPC` chart endpoint, plain HTTP, no auth, real-time during market hours:

```sh
curl -s -H "User-Agent: Mozilla/5.0" \
  'https://query1.finance.yahoo.com/v8/finance/chart/%5EGSPC?interval=1m&range=1d'
# -> chart.result[0].meta.regularMarketPrice, regularMarketTime, marketState
```

Browser fallback when a TradingView tab happens to be open: attach it, then `page.evaluate(() => document.title.match(/([\d,]+\.?\d*)\s*[▲▼]/)?.[1])` - returns e.g. `7,574.21`. This is the same price the chart streams, but it dies when the tab closes, so it is the fallback, not the primary.

Lesson: when the goal is a number a logged-in page already renders, check for a plain-HTTP mirror (Yahoo, Stooq) before assuming the websocket is the only path.
