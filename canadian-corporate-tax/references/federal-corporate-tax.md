# Federal Corporate Income Tax - Canada (T2 Core Reference)

> Snapshot: figures below are as-of values verified for the 2026 filing year, tied to the source links in the text. Before any figure reaches a deliverable, fetch the linked source and read the current-year row. Rates and thresholds change every year; a previous-quarter snapshot is expected to be wrong for quarterly figures.

Scope: federal T2 fundamentals - return structure, corporation types, rates, small business
deduction, income classification, refundable taxes, integration theory, deadlines, losses.
Provincial tax, CCA/deductions detail, owner compensation, and GST/HST live in sibling files.

Currency of information: figures below are for **tax years ending in 2025**, verified against
canada.ca in July 2026. Rates and thresholds are legislated and change; **re-verify the rate
page and the current-year T4012 before relying on any number for a live filing.**

Primary sources used throughout:
- T2 Corporation - Income Tax Guide (T4012): https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide.html
- Corporation tax rates: https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/corporations/corporation-tax-rates.html
- Income Tax Act (consolidated): https://laws-lois.justice.gc.ca/eng/acts/i-3.3/

---

## 1. T2 return structure

Every resident corporation must file a T2 for every tax year, **even with nil income or nil tax**.
The only exceptions are tax-exempt Crown corporations, Hutterite colonies, and corporations that
were registered charities throughout the year (ITA 150(1)(a)).
https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-before-you-start.html

Electronic filing is **mandatory** for corporations other than insurance corporations,
non-resident corporations, corporations reporting in a functional currency, and s.149
tax-exempt corporations (ITA 150.1(2.1), Reg. 205.1(2)). A paper/bar-code filing by a
corporation required to e-file attracts the mandatory-e-filing penalty. Same source.

### The jacket (9 pages)

| Page | What it captures | Guide chapter |
|---|---|---|
| 1 | Identification: BN, name, addresses, **corporation type (line 040)**, tax year start/end, NAICS, residency, first/final return flags | Ch.1 |
| 2 | Attachments checklist - the yes answers here drive which schedules are required | Ch.2 |
| 3 | Additional information, net income/loss reconciliation entry point, **taxable income** (losses applied: lines 331-335) | Ch.3 |
| 4 | **Small business deduction** (lines 400, 405, 410, 426, 428, 430) | Ch.4 |
| 5 | General tax reduction, M&P deduction | Ch.5 |
| 6-7 | Refundable portion of Part I tax (line 450), **ERDTOH/NERDTOH** (lines 530/545), dividend refund | Ch.6 |
| 8 | Part I tax computation; Part IV and other parts payable | Ch.7 |
| 9 | Summary of tax and credits, balance/refund, certification, direct deposit | Ch.8 |

Chapter 2 (the attachments page) is the practical control sheet: it lists the information
schedules and calculation schedules and is the fastest way to confirm nothing is missing.
https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-chapter-2-page-2-t2-return.html

### T2 Short Return

Two pages plus Schedule 1 (and possibly S8 and S50). Available only to (a) a CCPC throughout the
year with **nil net income or a loss** for tax purposes, or (b) a s.149 tax-exempt corporation -
and in either case the corporation must have a permanent establishment in only one province or
territory, claim no refundable credits (other than instalment refunds), have **received and paid
no taxable dividends**, report in Canadian dollars, have no Ontario transitional tax debit, and
no s.34.2 amount. Fail any condition → file the full T2.
https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-before-you-start.html

### GIFI

The General Index of Financial Information is a standardized chart of accounts (four-digit codes)
used to transmit financial statements electronically instead of attaching PDFs. Statements are
filed as GIFI schedules, not as attachments. Reference: Guide RC4088, GIFI.
https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4088.html

- **S100 - Balance Sheet Information.** Assets, liabilities, equity in GIFI codes. Must balance.
- **S125 - Income Statement Information.** Revenue and expenses in GIFI codes; also carries the
  operating-name/NAICS breakdown when there are multiple income statements.
- **S141 - Notes Checklist (GIFI).** Identifies who prepared the financial statements
  (accountant involvement, type of report: audit / review / compilation) and whether notes
  are attached. Required whenever financial statement information is filed.

### Schedule map - always vs conditional

| Schedule | Purpose | When required |
|---|---|---|
| **S100 / S125 / S141** | GIFI balance sheet, income statement, notes checklist | **Effectively always** for a corporation filing financial statements |
| **S1 - Net Income (Loss) for Income Tax Purposes** | Reconciles accounting net income to taxable income (add back non-deductibles, deduct CCA, etc.) | **Always** (also required with the T2 Short) |
| **S8 - Capital Cost Allowance** | CCA by class | Whenever the corporation owns depreciable property or claims CCA |
| **S50 - Shareholder Information** | Shareholders owning **10% or more** of common or preferred shares (name, SIN/BN, % held) | Private corporations; conditional on the ownership test |
| **S53 - General Rate Income Pool (GRIP)** | Tracks GRIP, the pool out of which a CCPC may pay **eligible** dividends | CCPCs that have or pay eligible dividends |
| **S3 - Dividends Received, Taxable Dividends Paid, and Part IV Tax Calculation** | Dividends in/out; computes Part IV tax and the dividend refund | Whenever dividends are received or paid |
| S4 - Corporation Loss Continuity and Application | Non-capital, net capital, farm, restricted farm, limited partnership loss continuity and carrybacks | Whenever losses exist or are applied/carried back |
| S6 - Summary of Dispositions of Capital Property | Capital gains/losses | On any capital disposition |
| S7 - Aggregate Investment Income and Income Eligible for the SBD | Computes AII and **adjusted aggregate investment income (AAII)** | CCPCs with investment income; drives the passive-income grind |
| S9 - Related and Associated Corporations | Discloses the related/associated group | Whenever related or associated corporations exist |
| S11 - Transactions with Shareholders, Officers or Employees | Non-arm's-length transactions | Conditional |
| S23 - Agreement Among Associated CCPCs to Allocate the Business Limit | Allocates the $500,000 limit; total ≤ 100% | **Mandatory for any associated CCPC group** |
| S49 - Agreement Among Associated CCPCs to Allocate the Expenditure Limit | SR&ED expenditure limit allocation | Associated CCPCs claiming SR&ED |
| S88 - Internet Business Activities | Websites/pages generating income | Corporations earning income from web pages/sites |
| S91 - Treaty-Based Exemptions | Non-residents claiming treaty relief | Non-residents only |
| S130 - Excessive Interest and Financing Expenses Limitation (EIFEL) | EIFEL regime | Larger or highly debt-financed corporations; generally out of scope for owner-managed files |

Complete schedule list (federal + provincial):
https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-appendices.html

---

## 2. Corporation types (line 040, page 1)

Type is determined **at the end of the tax year**, and it governs entitlement to rates and
deductions. Guide Ch.1; ITA 89(1), 125(7); IT-391 (Status of Corporations); IT-458 (CCPC).
https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-chapter-1-page-1-t2-return.html

### Box 1 - Canadian-controlled private corporation (CCPC)

All of the following must hold at year-end:
1. It is a **private** corporation.
2. It is resident in Canada and either incorporated in Canada, or resident in Canada continuously
   from 18 June 1971 to the end of the year.
3. It is **not controlled, directly or indirectly in any manner whatever**, by one or more
   non-resident persons.
4. It is not controlled by one or more public corporations (other than a prescribed venture
   capital corporation, Reg. 6700).
5. It is not controlled by a Canadian-resident corporation whose shares are listed on a
   designated stock exchange **outside** Canada.
6. It is not controlled by any combination of the persons in 3-5.
7. **Hypothetical-single-person test:** if all shares held by non-residents, public corporations
   (other than prescribed VCCs), and listed corporations were owned by one person, that person
   would not control the corporation.
8. No class of its shares is listed on a designated stock exchange.

Control for CCPC purposes includes *de facto* control (ITA 256(5.1)), not just >50% of votes -
this is where CCPC status is most often lost unexpectedly (shareholder agreements, unanimous
shareholder agreements, options, non-resident spousal holdings).

A CCPC that has elected under ITA 89(11) not to be a CCPC for certain purposes still ticks box 1.

### Box 2 - Other private corporation
Resident in Canada, not public, not controlled by public corporations (other than prescribed VCCs)
or prescribed federal Crown corporations or a combination. Typically: a private corporation
controlled by non-residents. Loses the SBD and CCPC-only refundable-tax treatment on business
income, but **still generates ERDTOH/NERDTOH from Part IV tax**.

### Box 3 - Public corporation
Resident with a class of shares listed on a designated **Canadian** stock exchange, or elected/
designated as public under Reg. 4800(1). ITA 89(1), 248(1).

### Box 4 - Corporation controlled by a public corporation
A Canadian subsidiary of a public corporation. Not itself a public corporation for type purposes.

### Box 5 - Other corporation
Residual: general insurers, Crown corporations, etc.

### Related vs associated

- **Related** (ITA 251(2)): persons connected by blood, marriage/common-law, adoption; a
  corporation and the person (or related group) controlling it; corporations controlled by the
  same person or related persons. Related persons are deemed **not to deal at arm's length**
  (ITA 251(1)(a)).
- **Associated** (ITA 256(1)): six enumerated situations, broadly - one controls the other; both
  controlled by the same person or group; cross-ownership of ≥25% of any class combined with
  related-person control; etc. Extended by deeming rules in ITA 256(1.1)-(6), including options
  (256(1.4)), de facto control (256(5.1)), and the anti-avoidance rule in **256(2.1)** (separate
  existence mainly to multiply the SBD → deemed associated).
- **Why it matters:** association forces sharing of the $500,000 business limit (S23), aggregates
  taxable capital and AAII for the grinds, aggregates taxable income for the 3-month balance-due
  test, and shares the SR&ED expenditure limit. Related status alone does not share the limit;
  **associated** status does.
https://laws-lois.justice.gc.ca/eng/acts/i-3.3/section-256.html
https://laws-lois.justice.gc.ca/eng/acts/i-3.3/section-251.html

### Why CCPC status matters
Only a CCPC can claim the SBD; only a CCPC/substantive CCPC pays the additional refundable tax
(ART) on investment income and generates NERDTOH from Part I; the capital gains exemption on
QSBC shares, employee stock option deferral, enhanced SR&ED refundable credits, and the 3-month
balance-due extension all hinge on CCPC status.

### Substantive CCPC
An anti-avoidance concept (ITA 248(1), enacted 2022) capturing corporations that are private and
Canadian-resident but not technically CCPCs, where the ownership structure was arranged to avoid
CCPC status. Substantive CCPCs are subject to the CCPC investment-income refundable-tax regime
(ART, refundable Part I) but **do not get the SBD**. Reported at line 290 of the T2.

---

## 3. Federal rates - tax years ending in 2025

Source: https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/corporations/corporation-tax-rates.html
(page last updated 2025-05-30)

| Step | Rate | Authority |
|---|---|---|
| Basic Part I tax | **38%** of taxable income | ITA 123(1) |
| Less federal abatement (income earned in a province) | **−10%** | ITA 124(1) |
| = Rate after abatement | **28%** | |
| Less general rate reduction | **−13%** | ITA 123.4(2) |
| = **Federal general rate on active business income** | **15%** | |
| Federal rate with SBD (CCPC, income within business limit) | **9%** | ITA 125(1) |
| Zero-emission technology manufacturing (general / SBD) | 7.5% / 4.5% | ITA 125.2 |
| Additional tax on banks and life insurers | +1.5% above a $100M shared exemption | |
| Income **not** earned in a province or territory | **25%** (38 − 13, no abatement) | ITA 124(1) |
| Personal services business (PSB) | 28% + 5% additional = **33%** | ITA 123.5 |

Key structural points:

- The **federal abatement (10%)** applies only to taxable income earned in a Canadian province or
  territory, allocated by permanent establishment on Schedule 5. Income earned outside Canada (or
  offshore) receives no abatement, hence the 25% figure.
- The **general rate reduction (13%)** is denied on: income eligible for the SBD, aggregate
  investment income of a CCPC, personal services business income, and income of certain
  specialized entities. This is why a CCPC's investment income does **not** get 15% treatment.
- The **SBD is computed at 19%** of the least of four amounts, which mechanically converts 28%
  into 9% (28 − 19 = 9).
https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-chapter-4-page-4-t2-return.html

### Federal rate on CCPC investment income

| Component | Rate |
|---|---|
| Basic Part I after abatement | 28% |
| No general rate reduction on AII | - |
| Additional refundable tax (ART) on AII (ITA 123.3) | +10⅔% |
| **Total federal rate on CCPC aggregate investment income** | **38⅔% (38.67%)** |
| Refundable portion of Part I tax (ITA 129(4)) | 30⅔% of AII (added to NERDTOH) |
| Net non-refundable federal cost after full dividend refund | ≈ 8% |

ITA 123.3: https://laws-lois.justice.gc.ca/eng/acts/i-3.3/section-123.3.html

---

## 4. Small Business Deduction mechanics

ITA 125; Guide Ch.4:
https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-chapter-4-page-4-t2-return.html
https://laws-lois.justice.gc.ca/eng/acts/i-3.3/section-125.html

Available only to a corporation that was a **CCPC throughout the tax year**.

**SBD = 19% × the least of:**

| Line | Amount |
|---|---|
| 400 | Income from **active business carried on in Canada** |
| 405 | Taxable income (adjusted: reduced for foreign-tax-credit grossed amounts, ITA 125(1)(b)) |
| 410 | **Business limit** (after S23 allocation among associated CCPCs) |
| 428 | **Reduced business limit** (line 426) minus any limit assigned under ITA 125(3.2) |

Result goes to line 430 and flows to page 8.

### Business limit
$500,000 federally (ITA 125(2)), prorated for short tax years by days/365 (ITA 125(5)(b)).
Associated CCPCs share one $500,000 limit and must file **Schedule 23**; total allocated
percentages cannot exceed 100%. If no agreement is filed, CRA can allocate - and may allocate nil.

### Grind 1 - Taxable capital (ITA 125(5.1)(a))
Business limit reduces **straight-line to nil as total taxable capital employed in Canada of the
corporation and its associated group moves from $10,000,000 to $50,000,000**, measured for the
**preceding** tax year. Reduction = $500,000 × [(TC − $10M) / $40M]. Taxable capital is computed
on Schedule 33/34/35 (Part I.3 measure). Note: the $50M ceiling replaced the old $15M ceiling for
tax years beginning after 6 April 2022 - for older years, verify which version applies.

### Grind 2 - Passive investment income (ITA 125(5.1)(b))
Where the CCPC and its associated group have **adjusted aggregate investment income (AAII)** for
the **preceding** tax year(s) between $50,000 and $150,000, the business limit is reduced by
**$5 for every $1 of AAII above $50,000**, reaching nil at $150,000 of AAII.

    Reduction = 5 × (AAII − $50,000)

AAII is computed in **Part 2 of Schedule 7**. It is aggregate investment income adjusted to
exclude capital gains/losses on property used principally in an active business carried on
primarily in Canada (and shares of connected CCPCs so used), and to include certain other amounts.
Applies to tax years beginning after 2018.

### Interaction of the two grinds
The reduction applied is the **greater** of the taxable-capital reduction and the passive-income
reduction - not the sum. Both are only relevant where active business income exceeds the reduced
limit; a CCPC with $100,000 of ABI and a reduced limit of $400,000 is unaffected.

### Active business income (ITA 125(7))
Active business carried on by a corporation = any business carried on by the corporation other
than a **specified investment business** or a **personal services business**, and includes an
adventure in the nature of trade. Income incidental to the active business (e.g. interest on
short-term operating cash genuinely used in the business) is included.

Two extension rules worth remembering:
- **ITA 129(6):** income of a corporation from property that is deductible by an associated
  corporation in computing its active business income is deemed to be **active business income**
  of the recipient - but income deemed active by 129(6) is **not eligible for the SBD** and is
  taxed at the general rate.
- **ITA 125(1)(a)(i) / 125(7) specified corporate income:** income from providing services or
  property to a private corporation in which the corporation (or a non-arm's-length person) holds
  a direct or indirect interest is generally excluded from SBD-eligible income unless the payer
  assigns part of its business limit under **ITA 125(3.2)** (line 428).

---

## 5. Income classification

| Category | Definition | Federal treatment |
|---|---|---|
| **Active business income (ABI)** | Any business other than a SIB or PSB, plus adventures in the nature of trade (ITA 125(7)) | 9% within the business limit (CCPC); 15% above it; not refundable |
| **Aggregate investment income (AII)** | Net taxable capital gains (in excess of net capital losses applied) plus income from property - interest, rents, royalties, net of property losses; **excludes** deductible taxable dividends and exempt income (ITA 129(4)) | 38⅔% for a CCPC, of which 30⅔% is refundable via NERDTOH |
| **Specified investment business (SIB)** | A business whose **principal purpose is to derive income from property** (interest, rent, royalties, dividends), unless it employs **more than five full-time employees** throughout the year, or an associated corporation provides managerial/administrative/financial/maintenance services that would otherwise require more than five FTEs (ITA 125(7)) | Income is property income → no SBD, no general rate reduction, taxed at 38⅔% with refundable component |
| **Personal services business (PSB)** | An incorporated employee - an individual who performs services would reasonably be regarded as an employee of the payer but for the corporation, where the incorporated employee (or a related person) is a specified shareholder, unless the corporation employs **more than five full-time employees** throughout the year or the amount is received from an associated corporation (ITA 125(7)) | **33% federal** (28% + 5% ITA 123.5); no SBD, no general rate reduction, and deductions restricted to salary/wages and a narrow list under ITA 18(1)(p) |

Why the distinction changes the rate: the SBD and general rate reduction are both denied to
property/SIB and PSB income. The rate delta on the same dollar can be 9% (ABI, CCPC) vs 38⅔%
(investment) vs 33% (PSB) at the federal level alone. A rental or holding operation with five or
fewer full-time employees is a SIB by default - this is the most common misclassification in
owner-managed files.

---

## 6. Refundable taxes

Design intent: prevent deferral of personal tax by earning investment income inside a
corporation. Corporate-level tax on investment income is deliberately set **above** the top
personal rate, with the excess refunded when the corporation distributes.

Guide Ch.6:
https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-chapter-6-pages-6-7-t2-return.html

### Refundable portion of Part I tax (line 450)
For a CCPC (and substantive CCPC), **30⅔% of aggregate investment income** - subject to the
formula limits in ITA 129(4), which cap it by the lesser of (a) 30⅔% of AII, (b) 30⅔% of
(taxable income − amount eligible for SBD − amounts giving rise to foreign tax credits, adjusted),
and (c) Part I tax payable. Added to **NERDTOH**.

### Part IV tax (line 712, Schedule 3)
ITA 186(1). A private or subject corporation pays Part IV tax of **38⅓%** on:
- **Portfolio dividends** (from non-connected corporations) that are deductible under ITA 112/113; and
- Dividends from **connected** corporations, but only to the extent the payer received a dividend
  refund as a result of paying the dividend (i.e. the tax follows the refund).

Part IV tax is fully refundable. It is allocated between ERDTOH and NERDTOH per year-end.
https://laws-lois.justice.gc.ca/eng/acts/i-3.3/section-186.html

### RDTOH - two accounts since 2019 (ITA 129(4))

| Account | Additions | Refunded by |
|---|---|---|
| **ERDTOH** (eligible) | Part IV tax on **eligible** dividends from non-connected corporations; Part IV tax on connected-corporation dividends to the extent the payer's refund came from its ERDTOH; transfers on amalgamation/wind-up | Payment of **eligible** dividends (and, secondarily, non-eligible dividends once NERDTOH is exhausted) |
| **NERDTOH** (non-eligible) | **Refundable portion of Part I tax** (line 450); Part IV tax not allocated to ERDTOH; transfers on amalgamation/wind-up | Payment of **non-eligible** dividends first |

### Dividend refund
**38⅓% of taxable dividends paid**, limited to the relevant account balance:
- Eligible dividends paid → lesser of 38⅓% of those dividends and the ERDTOH balance.
- Non-eligible dividends paid → lesser of 38⅓% and NERDTOH; then any excess may draw on the
  remaining ERDTOH balance.

The ordering rule is the point of the 2019 split: it stops a corporation from converting
investment-income tax into an eligible-dividend refund. Non-eligible dividends must drain NERDTOH
before touching ERDTOH.

**Hard trap:** the dividend refund is statute-barred if the T2 is not filed **within three years**
of the end of the tax year. A late-filed return can permanently forfeit the refund. An actual
payment to shareholders is required (cash or property at FMV) unless the dividend is a deemed
dividend. Dividends from the capital dividend account, capital gains dividends, and dividends
caught by ITA 129(1.2) do not qualify.

### GRIP / eligible dividends
A CCPC may designate a dividend as **eligible** only to the extent of its **General Rate Income
Pool** - broadly, income that was taxed at the general corporate rate (Schedule 53). Excess
designations trigger **Part III.1 tax** (line 710). Non-CCPC private corporations track the mirror
account, **LRIP** (Schedule 54), and must pay out LRIP as non-eligible dividends first.

---

## 7. Integration theory

The Canadian system is designed so that income earned through a corporation and distributed to a
shareholder bears approximately the **same total tax** as income earned directly by the individual.
The mechanism is the dividend gross-up and dividend tax credit (ITA 82(1), 121), calibrated to the
corporate rate that produced the dividend.

| | Eligible dividend | Non-eligible dividend |
|---|---|---|
| Underlying corporate rate assumed | General rate | Small business rate |
| Gross-up | 38% | 15% |
| Federal DTC | 6/11 of the gross-up (≈15.0198% of the grossed-up amount) | 9/13 of the gross-up (≈9.0301% of the grossed-up amount) |
| Source pool | GRIP (S53) | Everything else |

ITA 121: https://laws-lois.justice.gc.ca/eng/acts/i-3.3/section-121.html
Eligible dividends: https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/corporations/eligible-dividends.html

Practical consequences:

1. **Integration is approximate, not exact.** Because provincial corporate rates and provincial
   DTC rates are set independently, the combined result is usually a small annual *cost* or
   *saving* relative to earning the income personally. The direction and size depend on the
   province and the dividend type; check the specific provincial file before asserting a number.
2. **Deferral, not avoidance, is the real benefit.** Income left in the corporation at 9%-15%
   defers the personal tax until distribution; the deferral advantage is roughly the difference
   between the corporate rate and the shareholder's marginal rate.
3. **Investment income is deliberately over-taxed at 38⅔%** so that no deferral is available; the
   refundable mechanism returns the excess only when the corporation distributes.
4. **This is what drives the salary-vs-dividend decision.** Salary is deductible to the
   corporation and generates RRSP room and CPP obligations; dividends are paid from after-tax
   corporate income and carry the gross-up/DTC. Under perfect integration the choice would be
   near-neutral on tax alone, so the decision usually turns on non-tax factors (RRSP room, CPP,
   payroll deadlines, income-splitting/TOSI, the SBD grind, provincial rate mismatch). Detailed
   treatment belongs in the owner-compensation reference, not here.

---

## 8. Filing and payment deadlines

Source: https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-before-you-start.html

### Return filing - 6 months after year-end (ITA 150(1)(a))
If the year-end is the last day of a month, the return is due the last day of the sixth month
after. If not, it is due the same numbered day of the sixth month after.

| Year-end | Filing deadline |
|---|---|
| March 31 | September 30 |
| June 30 | December 31 |
| August 31 | February 28 |
| September 23 | March 23 |
| October 2 | April 2 |

Weekend/holiday: on time if received or postmarked the next business day.
**A return must be filed no later than three years after the year-end to receive a refund** (and,
separately, to preserve the dividend refund).

### Balance due - 2 months, or 3 months for an eligible CCPC (ITA 157(1))
Generally all corporation taxes (except Part III and Part XII.6) are due **two months** after
year-end. The balance for Parts I, VI, VI.1 and XIII.1 is due **three months** after year-end only
if **all** of the following hold:
1. The corporation was a **CCPC throughout the tax year**; **and**
2. It is claiming the SBD for the year, or was allowed the SBD in the previous year; **and**
3. Either (a) if not associated: its **taxable income for the previous year did not exceed its
   business limit** for that year; or (b) if associated: the total taxable incomes of all
   associated corporations for their last tax years ending in the previous calendar year did not
   exceed the total of their business limits for those years.

For this test, prior-year taxable income is measured **before** applying loss carrybacks.

Note the asymmetry that catches people: **the filing deadline is 6 months but the payment deadline
is 2 or 3 months.** Interest runs from the balance-due day even if the return is filed on time.

### Instalments (ITA 157)
- **Exemption:** no instalments required if total of Part I, VI, VI.1 and XIII.1 taxes payable for
  **either the previous year or the current year is $3,000 or less**.
- **Monthly** instalments are the default: due the last day of every complete month of the tax
  year; the first is due one month less a day from the start of the tax year.
- **Quarterly** instalments are available to an **eligible small CCPC**. Per ITA 157(1.1)-(1.4),
  the corporation must generally: be a CCPC throughout the year, have claimed the SBD in the
  current or previous year, have **taxable income of $500,000 or less** in the current or previous
  year (with associated corporations aggregated), have **taxable capital employed in Canada of
  $10 million or less** (with associated corporations), and have a **perfect compliance history**
  for the previous 12 months (no failure to remit or file on time for income tax, GST/HST,
  payroll, or other source deductions). Losing perfect compliance drops the corporation back to
  monthly instalments - verify the current wording of 157(1.1)-(1.4) before relying on the exact
  conditions, as they have been amended over time.
- Instalment bases: prior-year tax, second-preceding-year tax, or an estimate of current-year tax
  (the estimate method risks instalment interest if under-estimated).
- Instalment due dates are viewable in My Business Account / Represent a Client.

### Penalties
- **Late filing:** 5% of the unpaid tax at the due date, plus 1% per complete month, to a maximum
  of 12 months (ITA 162(1)). Repeat failure within three years after a demand: 10% plus 2% per
  month to 20 months (ITA 162(2)).
- **Mandatory e-filing penalty** where e-filing was required (Reg. 205.1).
- **Large corporations** (taxable capital > $10M) face an additional Part I.3-related late-filing
  penalty (ITA 235).
- Arrears interest compounds daily at the prescribed rate; **interest and penalties are not
  deductible**.
- Relief: taxpayer relief provisions and the Voluntary Disclosures Program.

### Reassessment windows
- **Normal reassessment period:** 3 years from the notice of original assessment for a CCPC;
  4 years for other corporations (ITA 152(3.1)).
- Extended by 3 additional years for transactions involving a non-arm's-length non-resident,
  certain loss carrybacks, and provincial income reallocation.
- **Unlimited** where there is misrepresentation attributable to neglect, carelessness or wilful
  default, or fraud, or where a waiver (T2029) is filed.

---

## 9. Losses

Guide Ch.3, Losses and Schedule 4 (Corporation Loss Continuity and Application):
https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012/t2-corporation-income-tax-guide-chapter-3-page-3-t2-return.html
ITA 111: https://laws-lois.justice.gc.ca/eng/acts/i-3.3/section-111.html

| Loss type | Carryback | Carryforward | Deductible against |
|---|---|---|---|
| **Non-capital loss** (ITA 111(1)(a), 111(8)) | **3 years** | **20 years** | Any income, and taxable dividends subject to Part IV tax |
| **Net capital loss** (ITA 111(1)(b)) | **3 years** | **Indefinite** | Taxable capital gains only |
| Farm loss (ITA 111(1)(d)) | 3 years | 20 years | Any income (farm losses of a farming business) |
| Restricted farm loss (ITA 111(1)(c), 31) | 3 years | 20 years | Farm income only |
| Limited partnership loss (ITA 111(1)(e)) | none | Indefinite | Income from that same partnership, to the extent of at-risk amount |

Mechanics and traps:

- **Carrybacks are requested on Schedule 4**, not by amending the prior return. The claim is made
  in the loss year.
- Prior-year losses **cannot create or increase a current-year non-capital loss** - except that a
  net capital loss applied in the year can, because a net capital loss reduces taxable capital
  gains rather than being capped at taxable income.
- Capital losses are recognized at 50% (allowable capital loss); the net capital loss balance is
  a 50%-basis figure and must be adjusted if the inclusion rate of the year of use differs from
  the year of origin. **Note:** the 2024 proposal to raise the capital gains inclusion rate to
  2/3 was ultimately not enacted; the inclusion rate remains 1/2. Verify current status before
  relying on this for any year after 2024.
- **Acquisition of control (ITA 111(4), 111(5), 249(4))** is the biggest trap: on an AOC there is
  a deemed year-end; **net capital losses expire entirely** and cannot be carried forward past the
  AOC; **non-capital losses from a business survive only if that same business continues to be
  carried on with a reasonable expectation of profit**, and then are deductible only against
  income from that business or a similar business. Accrued losses on property are also
  crystallized. See IT-302R3.
- Loss determinations can be formally disputed (a notice of determination of loss can be requested
  and objected to) even where no tax is payable.

---

## Quick recall card

- 38 → 28 (abatement) → 15 (general reduction); SBD 19% → 9%.
- Business limit $500,000; grinds at taxable capital $10M-$50M and AAII $50k-$150k ($5:$1);
  **greater** of the two, not the sum; associated groups share via S23.
- CCPC investment income: 38⅔% federal, 30⅔% refundable into NERDTOH; Part IV 38⅓%;
  dividend refund 38⅓% of dividends paid; NERDTOH drains before ERDTOH on non-eligible dividends.
- File 6 months; pay 2 months (3 for eligible CCPC). Instalments unless tax ≤ $3,000; quarterly
  only for eligible small CCPCs with clean compliance.
- Non-capital losses 3 back / 20 forward; net capital 3 back / indefinite forward, dies on AOC.
- Dividend refund and any refund are lost if the T2 is filed more than 3 years after year-end.

## Known uncertainties in this document

- Instalment quarterly-eligibility conditions (ITA 157(1.1)-(1.4)) are summarized from the general
  CRA description plus the Act's structure; the exact statutory wording should be confirmed for a
  live file.
- Late-filing penalty percentages (ITA 162(1)/(2)) and reassessment periods (152(3.1)) are stated
  from the Act's long-standing text but were not re-read line by line during this pass.
- Provincial rates, credits, and any Alberta-specific mechanics are deliberately excluded here.
- Rates and thresholds are as of the July 2026 state of the CRA rate page for 2025 tax years;
  always re-open the rate page and the current T4012 before filing.
