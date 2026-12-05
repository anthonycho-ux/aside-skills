# Aside Skills

This repository is the public catalog of ten Aside agent skills. Each skill packages instructions and supporting files for a specific agent workflow.

## Skills

- `site-to-skill`: Reverse engineers a website, web app, SaaS product, or developer tool into an Aside skill.
- `derive-site-api`: Captures a private JSON or GraphQL API used by a site in the Aside browser and replays it over plain HTTP without browser navigation.
- `insane-search`: Fetches bot-blocked pages that WebFetch and curl cannot reach, including pages behind access errors, rate limits, or browser challenges.
- `enhance-prompt`: Clarifies a rough or ambiguous prompt into a self-contained version that can be pasted anywhere.
- `google-forms`: Fills and submits Google Forms with a deterministic direct HTTP POST recipe and defines the read-back rule for browser fills.
- `visual-cards`: Renders designed card images such as diagrams, timelines, comparisons, and contracts from small HTML fragments in parchment and ink.
- `audio-scribe`: Transcribes a voice memo or audio file with Gemini, uses Whisper on Workers AI as a fallback, and polishes the result into clean text.
- `last30days`: Researches what people said in the last 30 days across social and web sources without an API key by using logged-in browser lanes.
- `har-derived-api-client`: Turns browser XHR and fetch traffic captured as HAR data into a plain HTTP client for a private site API.
- `calgary-swim`: Answers whether City of Calgary drop-in pools are available in one command.

## Install

Install a skill from the public repository:

```sh
curl -fsSL https://raw.githubusercontent.com/anthonycho-ux/aside-skills/main/install.sh | sh -s -- <skill-name>
```

Install from a local checkout:

```sh
./install.sh <skill-name>
```

The installer writes to `$HOME/.aside/u/0/skills/user` by default. The local installer supports `--force` to replace an existing installation and `--dest` to select a different installation root:

```sh
./install.sh <skill-name> --force
./install.sh <skill-name> --dest /path/to/skills
```

## Repository layout

Each skill uses one folder named after that skill. The folder contains `SKILL.md` plus any scripts, references, assets, or package metadata required by the skill. Skill content is not nested inside another skill folder.

`<Aside>/canadian-corporate-tax` is an existing literal Aside folder. It remains documented here as a legacy folder and is not part of the ten-skill catalog.

## Catalog checks

A new skill must pass `scripts/check.sh` before it is added to this catalog.

The published `visual-cards` folder excludes `node_modules`. Its package metadata remains in the repository so dependencies can be installed when needed.

## Secrets policy

No secret values are intentionally published in this repository. If a secret value is found, treat it as exposed, replace it with `REDACTED` in the repository, and rotate the affected credential.

## Support

For a maintained, year-updated version and actual filing work: anthony.cho@sovin.org (Soluto Consulting).
