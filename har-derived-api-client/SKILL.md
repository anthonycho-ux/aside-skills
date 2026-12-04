---
name: "har-derived-api-client"
description: "Turn one browser session's XHR/fetch traffic into a plain HTTP client for a site's private API. In Aside, capture calls in the logged-in browser via the fetch/XHR patch (derive-site-api), dump them as HAR, then distill with har_to_client.py and replay with plain HTTP. Use when a site has no public API, when looping browser navigation, or when building a CLI for a site. Port of NousResearch/hermes-agent optional-skills/web-development/har-derived-api-client (MIT)."
autoInject:
  keywords:
      - "har file"
      - "api client from har"
      - "xhr traffic"
      - "private api client"

---

# HAR-derived API client (Aside port)

## Goal

One browser pass compresses into replayable HTTP calls. Later requests are plain HTTP, not browser driving.

## Intent

Browser automation costs seconds per action. A page is usually a thin shell over a JSON API. Capture once, distill endpoints and headers, replay directly. This does not bypass auth, solve CAPTCHAs, or forge credentials. Carry the captured session headers and cookies as-is. If the session 401s, recapture.

## Upstream

This is the Aside port of `optional-skills/web-development/har-derived-api-client` in NousResearch/hermes-agent (MIT). Upstream ships three scripts; only `har_to_client.py` carries over unchanged. The two capturers (`har_capture.py`, `har_capture_cdp.py`) target Hermes's own Playwright/CDP browser backends and do not run in the Aside REPL — proven constraints are in `derive-site-api`. Capture here is the fetch/XHR monkeypatch instead.

## Files

- `scripts/har_to_client.py` — upstream, unchanged. Reads a real HAR, filters to XHR/fetch/JSON, groups by endpoint, prints params, headers, bodies, and replay hints (User-Agent, cookie/auth presence).
- `scripts/dump_har.js` — converts `window.__capturedCalls` into a minimal HAR file that `har_to_client.py` accepts.

## Procedure

1. **Capture in the browser.** In the Aside REPL, attach the logged-in tab and patch `window.fetch` and `XMLHttpRequest` per `derive-site-api` step 2. Trigger the real interaction, then confirm `window.__capturedCalls` has entries.
2. **Dump HAR.** Source `scripts/dump_har.js` into the REPL, then `await dumpHar('<session-tmp>/out.har')`.
3. **Distill.** `python3 <skill-dir>/scripts/har_to_client.py <session-tmp>/out.har --host <domain> --max-body 400`. Read the endpoints and the `### Replay hints` block.
4. **Write the client.** Recreate the request exactly — same method, path template, query params, body. Copy the User-Agent from the replay hints at minimum; resend cookies/auth headers if the hints show them.
5. **Test browserless.** Run the client and confirm it returns the same data the browser saw. Quote the output.
6. **Optional CLI.** Wrap the derived call in a small `argparse` script.

## Pitfalls

- Default library User-Agent gets 403. Send the captured browser UA. Caveat: the fetch patch only captures headers the page set explicitly, so `reqHeaders` often lacks `user-agent`. Get the real UA separately with `await page.evaluate(() => navigator.userAgent)` and send that.
- Debounced inputs need a real pause before the call fires; wait before reading `__capturedCalls`.
- Server-rendered pages have no XHR to distill — `har_to_client.py` prints "No API-looking entries".
- Captured HARs and cookies are live secrets. Keep them in session tmp, delete after deriving.
- CSRF/nonce/token headers expire. Re-capture rather than patching URLs by hand.

## Verification

End-to-end proof on a live site: capture a search interaction, dump the HAR, run `har_to_client.py`, replay with plain HTTP, and confirm the response JSON matches what the browser received.
