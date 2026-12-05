# Verification manifest

Last full verification: 2026-12-04 (tax year 2025 and 2026 rules; CPP 2026 figures confirmed against canada.ca).

| Reference | Verified through | Primary sources |
|---|---|---|
| SKILL.md procedure | 2026-12-04 | canada.ca corporate tax pages |
| federal-corporate-tax.md | 2026-12-04 | canada.ca T2 pages, laws-lois.justice.gc.ca |
| deductions-and-cca.md | 2026-12-04 | canada.ca CCA pages, CRA explainer |
| gst-hst-and-compliance.md | 2026-12-04 | canada.ca GST/HST pages |
| owner-compensation.md | 2026-12-04 | canada.ca payroll and CPP pages, ITA and EI Act text |
| alberta-at1.md | 2026-12-04 | alberta.ca corporate tax pages |

Run scripts/verify-rates.sh from the repository root to re-check that every source link in this skill still resolves.

Link-check receipt, 2026-12-04: 130 of 132 extracted URLs resolve (HTTP 200); the 2 exceptions are extraction artifacts from the regex documented in verify-rates.sh, and both real targets verify 200 by hand (ITA landing page and Regulation 1100/Schedule II). Nine dead links left from the July 2026 build were re-sourced to current CRA and open.alberta.ca pages the same day.
