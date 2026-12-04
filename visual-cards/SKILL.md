---
name: "visual-cards"
description: "Render designed card images (diagrams, timelines, comparisons, contracts) from small HTML fragments in parchment and ink. Use whenever a reply should include a visual card. Token-efficient: the CSS system is paid once in the template."
autoInject:
  keywords:
      - "visual card"
      - "designed card"
      - "card image"
      - "infographic card"

---

# Visual Cards

## Goal

A single designed PNG card is rendered from a small JSON spec or HTML body fragment in about two seconds, locally, with no AI image model and no server, verified before it is shown in chat.

## Intent

The user communicates with images by standing agreement. This skill exists so a substantive reply can carry a designed visual card at low token cost: the CSS design system is paid once in the template and each card costs only its content fragment. Invoke it whenever a reply should include a visual card, such as a diagram, timeline, comparison, verdict, or contract. Do not invoke it when the job is a real page or app surface (use `hallmark`), when the job is a pixel-faithful clone (use `clone-ui`), when full CSS fidelity or a live-site capture is required (use the browser/HTML path), when the reply is genuinely one-line trivial, or when the image must be produced by an AI image model.

## Procedure: primary (Satori JSON renderer)

Use this first. It is pure Node/WASM, no browser, no server, low token.

1. **Decide the one-line art direction first.** Subject matter determines visual direction: metaphor, composition, palette, texture, typography, and density must reflect the nature of the content. Reject generic dashboard styling when the topic has a native visual language (industrial, financial, medical, geographic, temporal). The card's visual form should make the subject's logic graspable at a glance.
2. **Write a JSON spec.** Minimal shape:

   ```json
   {
     "tag": "Verdict",
     "title": "Design once. Content forever.",
     "sub": "Optional one-line explanation.",
     "rows": [{"k":"Key", "v":"Value"}],
     "steps": [{"q":"Step", "a":"Meaning"}],
     "bars": [{"label":"Old", "value":"4500 tokens", "pct":100, "color":"dim"}],
     "verdict": {"k":"Principle", "v":"Pay for structure once.", "color":"blue"},
     "width": 680,
     "height": 560
   }
   ```

3. **Render with the Satori pipeline** (satori + resvg, pure Node/WASM). The PATH prefix is required, not optional: the sandbox Bash PATH omits `~/.local/bin`, so a bare `node` call dies with `command not found` (exit 127).

   ```sh
   export PATH="$HOME/.local/bin:/usr/local/bin:$PATH"
   node scripts/render-card.mjs /tmp/spec.json ./tmp/card.png
   ```

4. **Verify with display()**, then show in chat with `![caption](./tmp/card.png)`.
5. **Run the autonomous second-pass refinement.** After a valid card renders, apply an independent editorial pass to maximize information per pixel: remove decorative dead space, add missing causal links, contrast, and caveats, and sharpen hierarchy and spatial encoding. Information per pixel means recoverable meaning through design structure, not smaller text or visual clutter. Do not re-render without material substantive gain or a user request.

## Procedure: fallback (full-CSS browser screenshot)

Use the old HTML/Orca renderer only when full CSS fidelity is required.

1. **Write ONLY the card body fragment** (content, not CSS) to a temp file, using these classes: `.tag` / `.tag.amber` (small uppercase label), `<h1>` headline, `.sub` subtitle, `<em>` emphasis, `.pipe` > `.stage`(`.t`,`.d`) + `.arr` horizontal pipeline, `.step` > `.rail`(`.dot`,`.line`) + `.sbody`(`.q`,`.a`) vertical timeline, `.row`(`.k`,`.v`) key-value rows, `.hi` / `.hi.blue` (`.k`,`.v`) highlight verdict box, `.bar` / `.bar.amber` / `.bar.dim` (`.bl`, `.bt` with inline width, `.bv`) comparison bars.
2. **Render:**

   ```sh
   <skill-dir>/scripts/render.sh /tmp/body.html <session>/tmp/card.png [card-width]
   ```

3. **Show in chat** with `![caption](./tmp/card.png)` (verify with display() first).

## Design requirements

- **Mobile-first for social visuals (2026-08-17):** any card meant for Threads, X, Instagram, or a smartphone screen renders as a portrait mobile column, roughly 540px wide, 4:5 or 9:16, larger type, thumb-first, single column. A landscape desktop card is dead on arrival on social; do not ship one unless the destination is explicitly a desktop surface.
- **Mastery workshop gate (2026-08-16):** before rendering, name the room. The visual north star is the master workshops of Robert Greene's Mastery: the image should remind the viewer who they met in the book by standing in their room. The register lives at `memory/concepts/mastery-workshop-register.md` (Menlo Park for the builder who ships, Wild Card Gym for training, Faraday's lab for the patient probe, Einstein's patent office for first principles, Grandin's chute for design with empathy, the Wright shop for the engineering loop, Calatrava's studio for structure, Coltrane's practice room for practice, Franklin's print shop and Proust's cork-lined room for writing, Darwin's study for observation, Ramón y Cajal's attic for drawing the unseen). One line naming the room and its material palette precedes every card; the register's materials become the card's texture, and the dark dashboard skin is never the default.
- **Two first-class registers, Light and Dark (2026-08-17).** Not a default-plus-fallback; both are real modes, chosen by content and context, same material world, same warm hand, just lit differently. Pick per subject: a night scene, a candlelit workshop (Faraday, Roach), a monitor/status surface, or an explicit request for dark reaches for Dark; everything else defaults to Light. Never the generic dark-tech dashboard or monospace terminal look in either mode, that is the anti-pattern rejected 2026-08-17 (not my style).
  - **Light (default).** Parchment ground `#f4eddd` on `#e7dcc6`, serif ink `#26221e`/`#2b2723` body text, warm amber accent `#d8a94f`/`#b5651d`/`#d9a441`, subtle grain (inline SVG feTurbulence, self-contained), a two-tone top rule as the one color move. This is the register that was called perfection.
  - **Dark.** The same workshop at night, not a computer terminal: near-black warm ground `#100b08`/`#0e0a07` (never blue-black or pure `#000`), warm parchment-cream ink `#e6dcc8`/`#f2ead8` body text, the same amber accent family `#d4a574`/`#d8a94f`, the same grain and two-tone rule, a single soft light shaft is optional (`rgba(212,165,116,0.16)` fading to transparent). Serif headline and body throughout, same as Light; a small-caps sans for tags and labels only. No monospace anywhere except a genuine data readout that calls for it, and even then confirm it fits the subject first.
  - Legacy dark dashboard tokens (`#14171c`/`#1d2129`/`#3b6df0`) are retired from default use; reach for them only for a literal software-monitor screenshot recreation, never for a creative or personal card.
- Keep cards single-viewport: ~680-700px wide, under ~900px tall.
- Escape or avoid backticks and `$` in fragments written via heredoc.
- Save output under the session `tmp/` and reference with a relative path.

## Verification

- The PNG exists at the output path and `display()` shows a designed card with no tofu, overflow, or blank.
- The card stays single-viewport and follows the chosen art direction, not generic dashboard styling.
- The second-pass refinement ran and either improved the card or found no material gain; re-renders happened only on material gain or user request.

## Failure recovery

- **`bash: node: command not found` (exit 127).** Not a broken renderer. The sandbox Bash PATH is `/Users/<user>/.aside/runtime/bin:/usr/bin:/bin:/usr/sbin:/sbin` and excludes `~/.local/bin`. Re-run with the `export PATH=...` prefix above, or wrap in `bash -lc`.
- **The renderer errors.** For the Satori path, fix the spec shape against the minimal example and retry once; for the fallback, check the fragment classes against the list above. If the same error persists, report it and switch to the other renderer.
- **CJK glyphs render as tofu (Takumi pilot).** Register the CJK font under its own family name, not the Latin family, and reference both via a CSS-style fallback stack on the text node; see the Takumi notes.
- **A screenshot fails or comes back duplicated.** Open a fresh tab immediately before a non-fullPage viewport screenshot as the reliable fallback.

## Notes: Takumi pilot (not the default)

Satori remains the default renderer; use `scripts/render-card.mjs` for real work. The pilot script `scripts/render-card-takumi.mjs` accepts the exact same CardSpec JSON shape and pins `@takumi-rs/wasm@2.2.2` plus `@takumi-rs/helpers@2.2.2`:

```sh
export PATH="$HOME/.local/bin:/usr/local/bin:$PATH"
node scripts/render-card-takumi.mjs <spec.json> <out.png>
```

- Local fonts only. `@takumi-rs/wasm/node` auto-loads its wasm bytes via `node:fs` and `initSync` (no fetch), and the script never passes an `images` option or a remote `src`, so no network call occurs during render.
- The node tree shape differs from Satori's: `{ type: 'container'|'text', style: {...}, children: [...] }` with plain CSS-like (camelCase) style properties, versus Satori's `props.style` and `props.children` shape.
- CJK/Korean font handling: `/System/Library/Fonts/Supplemental/AppleGothic.ttf` (plain .ttf) registers and renders Korean glyphs cleanly; `/System/Library/Fonts/AppleSDGothicNeo.ttc` also registers and renders fine in isolation. Registering the CJK font under the same family name and weight as the Latin font (CardFont at 400) silently drops the CJK face: render() succeeds with no error, but Korean glyphs come out as tofu. The fix is to register the CJK font under its own family name (CardFontKR) and reference both via a CSS-style fallback stack on the text node (`fontFamily: 'CardFont, CardFontKR'`), exactly like plain CSS font-family fallback. This is what render-card-takumi.mjs does today. Mixed Latin and Korean strings render correctly in the same text node.
