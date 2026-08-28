# Aside Skills

Agent skills built in Aside and published here so they can be installed, reviewed, and reused by any agent or human.

## Structure

Each skill lives under its own folder. The `<Aside>` folder marks these as skills created inside Aside, the browser agent platform.

- `<Aside>/canadian-corporate-tax/` — Canadian corporate income tax expertise: T2 preparation, Alberta AT1, GST/HST, owner compensation, CCA and deductibility, CRA compliance deadlines and penalties.

## Installing a skill

Copy the skill folder into your agent's skills directory. For Aside, that is `~/.aside/u/0/skills/user/<skill-name>/`. The skill is loaded from its `SKILL.md`, which references the `references/` files by domain.

## Notes

- Every rate, threshold, and deadline in the reference files is year-sensitive. Re-verify against the cited canada.ca or alberta.ca source before relying on it for a filing.
- These files are operating knowledge, not tax advice. A real filing should be reviewed by someone licensed to give it.
