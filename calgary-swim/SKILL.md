---
name: calgary-swim
description: Answer "can I swim?" for City of Calgary drop-in pools in one command. Use for public swim, lane swim, drop-in schedule, Canyon Meadows, Southland, any Calgary aquatic centre schedule, or pool availability.
---

# Calgary drop-in swim

Answer first, then detail. One command, no browser, about 1.5 s:

```sh
node ~/.aside/u/0/skills/user/calgary-swim/scripts/calgary-swim.mjs
```

Flags: `--class "Public Swim"` (default; also `Lane Swim`, `Lane Swim - Shared`, `Aqua Fitness`, `Deep Water Workout`, `Dive Tank Open`, `Lane Walking`), `--days 3`, `--facility CanyonMeadows | Southland | Acadia | ...`, `--json`, `--selftest`.

Output line: `11/13 19:30-21:00 Southland Leisure Centre | Pool | 300 spaces | no booking [later today]`.
`[running now]`, `[later today]`, `[over]` are computed from local time; nil means a future day.

## How the site actually works (verified 2026-11-12)

- Facility list: `/REGPROG/public/category/browse/AquaticCentres`. Each facility links `/REGPROG/public/category/browse/<Slug>` and has `<Slug>DropinSchedule`. 13 aquatic facilities.
- **The DropinSchedule page shows today only.** It carries no date picker (0 hits for datepicker/selectedDate). Future days come from the per-facility category GUID found in the page's own date links:
  `/REGPROG/public/Category/ClassList?CategoryGUID=<guid>&StartDate=YYYY-MM-DD&Participant=00000000-0000-0000-0000-000000000000`
- Cards parse cleanly from `div.card mb-4`: `h4` = class name, `fa-calendar-alt` = date as `Thu, 12-Nov-26`, `fa-clock` span = `3:00 PM - 4:00 PM` plus `(60 mins)`, `d-location`, `d-venue`, `fa-hashtag` = spaces, `div.card-footer` span = status.
- Status `Drop-in Only` means no booking, walk in. `Completed` means the session already ran or is closed. `Spaces` is the session capacity, not a live headcount.
- Login is required only for instructor-led classes and appointments. Public swim and lane swim are walk-in.
- Ignore the `Browser Unsupported` card in the markup. It is a template block, not an error.
- Page is server-rendered, so plain HTTP fetch is enough. No login, no cookies, no browser.

## Windows VM path

Aside inside the omarchy Windows guest answers the same question. Host id `<windows-aside-host-id>` (`<windows-host>`, online 2026-11-12):

```sh
~/.local/bin/aside exec --host <windows-aside-host-id> --json --permission guard --timeout 3m \
  "Open https://liveandplay.calgary.ca/REGPROG/public/category/browse/CanyonMeadowsDropinSchedule and report every Public Swim session today with start/end and spaces."
```

Verified 2026-11-12: returned the 3:00 PM Canyon Meadows session, matching the script. Use the script when speed matters; use the guest when the ask is to prove a Windows-side browser can do it.
