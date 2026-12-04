// last30days dispatcher - runs inside the Aside REPL.
// Exposes `communityPulse(topic, opts)` returning the normalized evidence bundle.
// Free lanes use `fetch` (cookie-aware). Gated lanes delegate to site-skill
// globals when present (searchx, linkedin, youtube); otherwise mark the lane
// auth-required rather than faking a result.
//
// Loaded with: eval(await (await fs.readFile('<dir>/scripts/last30days.mjs','utf8')))
// or pasted. Keep it dependency-free: no imports, REPL globals only.

const _CP_UA = { "User-Agent": "last30days/1.0 (fleet research)" };
const _CP_LANE_TIMEOUT_MS = 90000;

function _cpWithTimeout(p, ms, label) {
  return Promise.race([
    p,
    new Promise((_, rej) => setTimeout(() => rej(new Error("timeout:" + label)), ms)),
  ]);
}

function _cpItem(lane, kind, o) {
  return {
    lane, kind,
    title: o.title || "",
    text: (o.text || "").slice(0, 1200),
    author: o.author || "",
    url: o.url || "",
    published_at: o.published_at || null,
    engagement: o.engagement || {},
    comment_excerpt: o.comment_excerpt || null,
  };
}

// ---- free lanes (run anywhere there is fetch) ----

async function _cpLaneHackernews(topic, windowDays) {
  const since = Math.floor(Date.now() / 1000) - windowDays * 86400;
  const url = "https://hn.algolia.com/api/v1/search?query=" +
    encodeURIComponent(topic) + "&tags=story&numericFilters=created_at_i>" + since + "&hitsPerPage=15";
  const r = await fetch(url, { headers: _CP_UA });
  if (!r.ok) throw new Error("hn " + r.status);
  const j = await r.json();
  return (j.hits || []).map(h => _cpItem("hackernews", "story", {
    title: h.title, text: h.story_text || h.title,
    author: h.author, url: "https://news.ycombinator.com/item?id=" + h.objectID,
    published_at: h.created_at,
    engagement: { points: h.points, comments: h.num_comments },
  }));
}

async function _cpLaneReddit(topic, windowDays) {
  const url = "https://www.reddit.com/search.json?q=" + encodeURIComponent(topic) +
    "&sort=top&t=month&limit=20";
  const r = await fetch(url, { headers: _CP_UA });
  if (!r.ok) throw new Error("reddit " + r.status);
  const j = await r.json();
  const posts = (j.data && j.data.children || []).map(c => c.data);
  return posts.map(p => _cpItem("reddit", "post", {
    title: p.title, text: p.selftext || "",
    author: "u/" + p.author + " r/" + p.subreddit,
    url: "https://www.reddit.com" + p.permalink,
    published_at: p.created_utc ? new Date(p.created_utc * 1000).toISOString().slice(0, 10) : null,
    engagement: { upvotes: p.score, comments: p.num_comments, ratio: p.upvote_ratio },
  }));
}

async function _cpLanePolymarket(topic) {
  // Free-text topics rarely slug-match. Pull active high-volume markets and
  // keyword-filter client side; that is the only no-key shape Gamma offers.
  const r = await fetch("https://gamma-api.polymarket.com/markets?closed=false&limit=200&order=volume24hr&ascending=false", { headers: _CP_UA });
  if (!r.ok) throw new Error("polymarket " + r.status);
  const j = await r.json();
  const terms = topic.toLowerCase().split(/\s+/).filter(t => t.length > 3);
  const matches = (j || []).filter(m => {
    const hay = ((m.question || "") + " " + (m.description || "")).toLowerCase();
    return terms.some(t => hay.includes(t));
  }).slice(0, 10);
  return matches.map(m => _cpItem("polymarket", "market", {
    title: m.question, text: m.description || "",
    url: "https://polymarket.com/event/" + (m.slug || m.id),
    engagement: {
      odds_yes: m.outcomePrices ? (JSON.parse(m.outcomePrices || "[]")[0] || null) : null,
      volume_24h: m.volume24hr, liquidity: m.liquidity,
    },
  }));
}

async function _cpLaneGithub(topic, windowDays) {
  const since = new Date(Date.now() - windowDays * 86400e3).toISOString().slice(0, 10);
  const url = "https://api.github.com/search/repositories?q=" + encodeURIComponent(topic) +
    "+created:>" + since + "&sort=stars&order=desc&per_page=10";
  const r = await fetch(url, { headers: { ..._CP_UA, "Accept": "application/vnd.github+json" } });
  if (!r.ok) throw new Error("github " + r.status);
  const j = await r.json();
  return (j.items || []).map(g => _cpItem("github", "repo", {
    title: g.full_name, text: g.description || "",
    author: g.owner && g.owner.login, url: g.html_url,
    published_at: g.created_at && g.created_at.slice(0, 10),
    engagement: { stars: g.stargazers_count, forks: g.forks_count },
  }));
}

async function _cpLaneWeb(topic) {
  // No-key web signal via DuckDuckGo lite html (no API key). Parses result
  // anchors. The caller's own websearch tool is the richer lane; this is the
  // portable floor that works inside REPL with only fetch.
  const r = await fetch("https://lite.duckduckgo.com/lite/?q=" + encodeURIComponent(topic), { headers: _CP_UA });
  if (!r.ok) throw new Error("ddg " + r.status);
  const html = await r.text();
  const items = [];
  const re = /<a\b[^>]*href="([^"]+)"[^>]*class=['"]result-link['"][^>]*>([\s\S]*?)<\/a>/g;
  let m, n = 0;
  while ((m = re.exec(html)) && n < 10) {
    const url = m[1].replace(/^\/\/duckduckgo.com\/l\/.*?uddg=/, "");
    let real = url;
    try { real = decodeURIComponent(url); } catch (_) {}
    real = real.replace(/&amp;rut=.*$/, "").replace(/&rut=.*$/, "");
    items.push(_cpItem("web", "page", {
      title: m[2].replace(/<[^>]+>/g, "").trim(),
      url: real,
      engagement: {},
    }));
    n++;
  }
  return items;
}

// ---- gated lanes (need logged-in browser skills) ----

async function _cpLaneX(topic, windowDays) {
  // twitter is a cookie-authed function-bag global. Gate on getMe, then search
  // Latest with a since: window for freshness. Verified contract in search-x skill.
  if (!(typeof twitter !== "undefined" && twitter && typeof twitter.search === "function")) {
    const e = new Error("auth-required"); e.code = "auth-required"; throw e;
  }
  try { await twitter.getMe(); } catch (_) {
    const e = new Error("auth-required"); e.code = "auth-required"; throw e;
  }
  // search throws "not a function" until getMe has run in the current page
  // context (verified 2026-10-18). Re-run the session gate and retry once.
  // The since: operator is dropped; the window is enforced in code instead.
  const cutoff = Date.now() - windowDays * 86400e3;
  let res;
  try {
    res = await twitter.search(topic, { count: 30, product: "Latest" });
  } catch (_) {
    await twitter.getMe();
    res = await twitter.search(topic, { count: 30, product: "Latest" });
  }
  const raw = (res && (res.posts || res.tweets || res)) || [];
  const posts = raw.filter(p => {
    const t = Date.parse(p.createdAt || p.created_at || p.date || "");
    return !t || t >= cutoff;
  });
  return posts.map(p => {
    const handle = p.author && (p.author.screenName || p.author.username) ||
      p.handle || p.username || "";
    return _cpItem("x", "post", {
      text: p.text || p.full_text || p.content,
      author: "@" + handle,
      url: p.url || p.link || (p.id ? "https://x.com/" + (handle || "i/status") + "/status/" + p.id : ""),
      published_at: p.createdAt || p.created_at || p.date || null,
      engagement: {
        likes: p.likes, reposts: p.retweets, replies: p.replies,
        views: p.views, bookmarks: p.bookmarks,
      },
    });
  });
}

async function _cpLaneYoutube(topic) {
  if (!(typeof youtube !== "undefined" && youtube && typeof youtube.search === "function")) {
    const e = new Error("auth-required"); e.code = "auth-required"; throw e;
  }
  const res = await youtube.search(topic, { limit: 10 });
  const vids = res || [];
  // Enrich top videos with metadata for real engagement counts.
  const out = await Promise.all(vids.map(async v => {
    let meta = {};
    try { meta = await youtube.getMetadata(v.videoId); } catch (_) {}
    return _cpItem("youtube", "video", {
      title: v.title || meta.title, text: meta.description || "",
      author: v.channelName || meta.channelName, url: v.url,
      published_at: meta.publishDate || null,
      engagement: { views: meta.viewCount, duration_s: meta.durationSeconds },
    });
  }));
  return out;
}

const _CP_LANES = {
  reddit: _cpLaneReddit,
  hackernews: _cpLaneHackernews,
  polymarket: _cpLanePolymarket,
  github: _cpLaneGithub,
  web: _cpLaneWeb,
  x: _cpLaneX,
  youtube: _cpLaneYoutube,
};

const _CP_DEFAULT_LANES = ["reddit", "x", "youtube", "hackernews", "polymarket", "github", "web"];

async function communityPulse(topic, opts) {
  opts = opts || {};
  const windowDays = opts.windowDays || 30;
  const lanes = opts.lanes || _CP_DEFAULT_LANES;
  const bundle = {
    topic,
    generated_at: new Date().toISOString(),
    window_days: windowDays,
    available_lanes: [],
    items: [],
    lane_status: {},
  };
  const results = await Promise.all(lanes.map(async (lane) => {
    const fn = _CP_LANES[lane];
    if (!fn) { bundle.lane_status[lane] = "skipped-unconfigured"; return; }
    try {
      const items = await _cpWithTimeout(fn(topic, windowDays), _CP_LANE_TIMEOUT_MS, lane);
      bundle.items.push(...items);
      bundle.lane_status[lane] = items.length ? "ok" : "no-results";
      bundle.available_lanes.push(lane);
    } catch (e) {
      const msg = String(e && e.message || e);
      bundle.lane_status[lane] =
        msg.includes("timeout") ? "timeout" :
        msg === "auth-required" ? "auth-required" :
        /4\d\d|403/.test(msg) ? "auth-required" :
        /5\d\d/.test(msg) ? "unreachable" : "error";
    }
  }));
  void results;
  // Optional filters, both off by default so existing calls are unchanged.
  // geoTerms: keep an item only if title, text, author, or url mentions one.
  // topicMatch: keep an item only if it mentions a word from the topic.
  const _cpHay = it => ((it.title || "") + " " + (it.text || "") + " " + (it.author || "") + " " + (it.url || "")).toLowerCase();
  const _cpHasAny = (it, terms) => terms.some(t => _cpHay(it).includes(String(t).toLowerCase()));
  const _cpTopicWords = topic.toLowerCase().split(/\s+/).filter(w => w.length > 2);
  const before = bundle.items.length;
  const filteredOut = {};
  bundle.items = bundle.items.filter(it => {
    const keep = (!opts.geoTerms || _cpHasAny(it, opts.geoTerms)) &&
      (!opts.topicMatch || _cpHasAny(it, _cpTopicWords));
    if (!keep) filteredOut[it.lane] = (filteredOut[it.lane] || 0) + 1;
    return keep;
  });
  bundle.filtered_out = filteredOut;
  bundle.items_before_filter = before;
  bundle.items.sort((a, b) => {
    const score = it => (it.engagement.upvotes || 0) + (it.engagement.points || 0) * 3 +
      (it.engagement.likes || 0) + (it.engagement.stars || 0) * 2 +
      (it.engagement.views || 0) / 1000 + (it.engagement.comments || 0) * 5;
    return score(b) - score(a);
  });
  return bundle;
}
