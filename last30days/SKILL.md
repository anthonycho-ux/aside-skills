---
name: `last30days`
description: `No-API-key research on what people said in the last 30 days across Reddit, X, YouTube, LinkedIn, TikTok, Instagram, HN, Polymarket, GitHub, and web, via logged-in browser lanes. Use when Mac or omarchy agents need engagement-scored research.`
---

# last30days (fleet-native edition)

This is our system-customized adaptation of `mvanhorn/last30days-skill`. It
keeps the same research shape - find what people said about a topic in the last
30 days, scored by engagement - while routing gated sources through the fleet's
logged-in browser lanes and free sources instead of requiring paid API keys.
It is not the upstream package or its API-dependent engine.

Two callers:
- **Omarchy agents** (Hermes, Letta, coding agents): no browser, no cookies.
  They reach Aside over SSH + `aside mcp` and call one function.
- **Mac agents** (Aside session, subagents, herdr panes): run the lanes inline
  through REPL globals.

The output is one normalized **evidence bundle** (JSON). The caller's own model
is the judge - this skill does not synthesize the brief, it produces verified
evidence the caller narrates. That keeps synthesis on whatever lane the caller
already runs and keeps this skill cheap.

## The lane map (source -> no-key path)

| last30days source | Their key | Our no-key lane | Lane id |
|---|---|---|---|
| Reddit | free / ScrapeCreators | reddit public .json + search, insane-search fallback | `reddit` |
| X / Twitter | `X_BEARER_TOKEN` / cookies | `twitter` global (cookie-authed search-x lane) | `x` |
| YouTube | yt-dlp (free) | `youtube` skill getTranscript / search | `youtube` |
| LinkedIn | ScrapeCreators | `linkedin` skill, logged-in browser | `linkedin` |
| Hacker News | free | Algolia `hn.algolia.com` direct | `hackernews` |
| Polymarket | free | `gamma-api.polymarket.com` direct | `polymarket` |
| GitHub | free | GitHub REST/search, no auth for public | `github` |
| arXiv | free | arxiv API direct | `arxiv` |
| Techmeme / Digg | free | RSS/direct fetch | `web_feeds` |
| TikTok / Instagram / Meta Ads | `SCRAPECREATORS_API_KEY` | logged-in browser snapshot, insane-search | `social_meta` |
| Threads / Pinterest / Bluesky | app tokens | logged-in browser snapshot | `social_meta` |
| Web / Perplexity / Brave | paid search keys | `websearch` tool + `insane-search` | `web` |

**Free lanes need nothing from Aside.** `reddit`, `hackernews`, `polymarket`,
`github`, `arxiv`, `web_feeds`, `web` run anywhere - including directly on
omarchy - because they are unauthenticated. Only `x`, `linkedin`, `social_meta`,
and `youtube` transcripts need the logged-in Aside browser. An omarchy caller
can split: run free lanes itself, bridge only the gated ones.

## Evidence bundle contract

Every lane returns items in one shape so the caller's judge can merge and score:

```json
{
  "topic": "openai codex",
  "generated_at": "2026-10-12T21:40:00-06:00",
  "window_days": 30,
  "available_lanes": ["reddit", "x", "youtube", "hackernews", "polymarket", "github", "web"],
  "items": [
    {
      "lane": "x",
      "kind": "post",
      "title": "...",
      "text": "...",
      "author": "@handle",
      "url": "https://x.com/.../status/...",
      "published_at": "2026-10-08",
      "engagement": { "likes": 1200, "reposts": 80, "replies": 45, "views": 90000 },
      "comment_excerpt": "top reply text if fetched"
    }
  ],
  "lane_status": {
    "x": "ok",
    "linkedin": "auth-required",
    "tiktok": "skipped-unconfigured"
  }
}
```

`lane_status` mirrors last30days's `source_status` semantics: `ok`,
`no-results`, `partial`, `rate-limited`, `auth-required`, `unreachable`,
`timeout`, `skipped-unconfigured`, `error`. A non-`ok` status never means the
community was quiet - it means the lane did not return. Callers must not report
`nothing on X` for `auth-required` or `timeout`.

## Dispatch: omarchy -> Aside (the bridge)

Omarchy reaches the logged-in lanes through Aside's MCP stdio server over SSH.

Prereq (one-time, needs an authorized key):
`ssh <user>@<mac-host>` must accept a key from omarchy. As of 2026-10-12 the
Mac sshd is up but omarchy has no authorized key (Permission denied publickey).
Fix by appending omarchy's pubkey to `~/.ssh/authorized_keys` on the Mac, then
this transport is live. Until then omarchy runs only its own free lanes.

Call pattern (from omarchy, once key auth works):

```bash
ssh <user>@<mac-host> '/Users/<user>/.local/bin/aside mcp'
```

Then use the MCP `repl` tool to run the bridge dispatcher, which returns the
evidence bundle JSON on stdout. Hermes already uses this exact pattern
(`skills/user/hermes-bridge`) - reuse it; do not invent a second transport.

## Dispatch: on the Mac (Aside session or subagent)

Run the dispatcher in this session's REPL, or spawn a `fork_self` /
`standard` subagent when the sweep is heavy. The dispatcher is
`scripts/last30days.mjs` (run through REPL, not as a bare CLI - it needs the
`page`/`fetch`/site-skill globals).

```js
// from an Aside REPL / subagent
const bundle = await communityPulse("openai codex", {
  lanes: ["reddit", "x", "youtube", "hackernews", "web"],
  windowDays: 30,
});
console.log(JSON.stringify(bundle, null, 2));
```

## Execution rules

- Parse intent first: TOPIC, optional TARGET_TOOL, QUERY_TYPE
  (`PROMPTING`/`RECOMMENDATIONS`/`NEWS`/`COMPARISON`/`GENERAL`). Do not ask
  about target tool before research.
- Emit `available_lanes` from what actually responded this run, not from a
  config guess. Probe before announcing.
- Engagement first: always capture like/upvote/point/comment counts; that is
  the score the judge uses. An item with no engagement is still evidence but
  ranks below an upvoted one.
- Quote community comments verbatim with author + URL when a lane returns them.
  Two or more real comments get woven into the caller's narrative.
- Parallelize independent lanes; they share no state. Free lanes fan out as
  subagents; gated lanes serialize on the single logged-in browser.
- Time-box: 90s per lane, ~15 min total. A lane that misses its window is cut
  and reported `timeout`, not retried to death.
- No API keys are read, requested, or stored. If a lane's only path is a paid
  key the fleet does not have, mark `skipped-unconfigured` - never fake it.

## What this skill does NOT do

- Does not post, like, or modify anything.
- Does not synthesize the final brief - the caller's model does. This skill
  returns evidence.
- Does not read browser cookies beyond the logged-in session the lane already
  owns (no exporting AUTH_TOKEN/CT0 to a file).
- Does not replace `aggregate-research` for open-ended multi-day digs. This is
  the 30-day last30days shape specifically.
