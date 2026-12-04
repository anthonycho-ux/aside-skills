---
name: "site-to-skill"
description: "Reverse engineer a website, web app, SaaS, or developer tool into an Aside skill. Use when viewing a site and deciding or asking to build a skill from it, inspect its API/MCP/agent surfaces, or turn its capabilities into durable agent tooling."
autoInject:
  keywords:
      - "site to skill"
      - "reverse engineer site"
      - "make skill from site"
      - "turn website into skill"

---

# Site to Skill

Reverse engineers any visited web application, SaaS landing page, developer documentation, or API surface into a durable Aside user skill.

## Goal

Convert an arbitrary website into an actionable, tested Aside skill that lets any fleet agent interact with the service programmatically or via browser automation.

## Intent

When discovering a new web tool or service in the browser, extracting its developer primitives (APIs, CLI wrappers, MCP servers, SDKs, or DSLs) produces immediate leverage.
Instead of treating websites as static pages or manual mouse-driven UIs, this skill codifies the reverse-engineering workflow into a reproducible pipeline.
Do not use this skill for simple site scrapers (use `derive-site-api` or webfetch) or pure design clones (use `clone-ui`).

## Procedure

### Step 1: Scan for Machine Interfaces

Before writing code or relying on manual browser clicks, probe the website for existing agent-consumable primitives in this priority order:

1. **Agent integrations**: Check for MCP servers, Claude Code/Cursor skills, or `npx skills add` packages.
2. **REST / GraphQL APIs**: Look for `docs`, `api`, `developer`, or `llms.txt` links in header/footer navigation.
3. **Private Client APIs**: If no public API exists, inspect Network XHR/Fetch calls using Aside browser session cookies.
4. **CLI / SDK packages**: Search npm, PyPI, or GitHub for official or community-maintained CLI clients.
5. **DSL / Diagram-as-code formats**: Identify whether the site consumes plain text representations (Mermaid, PlantUML, Markdown, custom DSL).

### Step 2: Establish the Execution Strategy

Select the highest-leverage interaction tier:
- **Tier 1 (Direct API / DSL)**: Preferred. Headless HTTP POST/GET using cookies or API tokens without opening extra tabs.
- **Tier 2 (CLI / MCP)**: Wrap available local or remote tools in Bash scripts.
- **Tier 3 (Browser Automation)**: When authentication or interaction is strictly DOM-based, script Playwright actions with deterministic locators.

### Step 3: Bundle Reference Materials

Durable skills must be self-contained:
- Download official syntax guides, schemas, or reference sheets into `<skill-dir>/references/`.
- Prevent hallucinated parameters by grounding future model calls in exact frozen documentation.

### Step 4: Author the Skill File

Create `<accountRoot>/skills/user/<skill-name>/SKILL.md` following the standard contract:
- Valid YAML frontmatter with `name` and `description` (triggers only).
- Clear `## Goal` and `## Intent` headers.
- Procedural step-by-step instructions.
- Checkable verification standard.

### Step 5: Live Verification & Acceptance Test

Execute at least one real request against the service:
- Confirm status 200 or expected payload.
- Verify output artifact or live state.
- Never declare the skill complete without a live round-trip test.
