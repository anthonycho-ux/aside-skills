# Alberta Corporate Income Tax (AT1) - Reference

> Snapshot: figures below are as-of values verified for the 2026 filing year, tied to the source links in the text. Before any figure reaches a deliverable, fetch the linked source and read the current-year row. Rates and thresholds change every year; a previous-quarter snapshot is expected to be wrong for quarterly figures.

Scope: a corporation with a permanent establishment (PE) in Alberta. Alberta-provincial layer only; federal T2, GST/HST, payroll and owner compensation are covered elsewhere in this pack.

Primary sources (verify before relying on any figure - Alberta updates circulars without renumbering the URL):
- Alberta corporate income tax program page: https://www.alberta.ca/corporate-income-tax
- Information Circular **CT-1R3 - Overview of the Alberta Corporate Income Tax Program** (Sept 2025): https://open.alberta.ca/publications/information-circular-ct-1
- Information Circular **CT-2R11 - Corporate Income Tax Filing and Payment Requirements** (Sept 2025): https://open.alberta.ca/publications/information-circular-ct-2
- Information Circular **CT-3R7 - Assessments, Audits and Dispute Resolution**: https://open.alberta.ca/publications/information-circular-ct-3
- **Alberta Corporate Income Tax Filing Exemption Checklist** (Jan 2025): https://www.alberta.ca/system/files/custom_downloaded_images/tbf-tra-alberta-corporate-income-tax-filing-exemption-checklist.pdf
- Rates & prescribed interest: https://www.alberta.ca/about-tax-levy-rates-prescribed-interest-rates
- *Alberta Corporate Tax Act* (ACTA) and regulations: https://open.alberta.ca/publications/a15

---

## 1. The core fact: Alberta self-administers

Alberta is one of only two provinces (with Quebec) that has **not** signed a corporate tax collection agreement with the CRA. Alberta corporate income tax is administered by **Tax and Revenue Administration (TRA)**, a branch of Alberta Treasury Board and Finance, under the *Alberta Corporate Tax Act*. Practical consequences for a corporation with an Alberta PE:

| Dimension | Federal (CRA) | Alberta (TRA) |
|---|---|---|
| Return | T2 | **AT1** (separate return, separate schedules) |
| Account number | Business Number (BN, RC program) | **Corporate Account Number (CAN)** = Corporate Access Number on the Alberta Certificate of Incorporation |
| E-filing channel | Corporation Internet Filing / EFILE | **AT1 Net File** (TRA-certified software) |
| Payments | CRA remittance channels | Paid **directly to TRA**, separately |
| Portal | My Business Account / Represent a Client | **TRACS** (TRA Client Self-Service) |
| Authorization | AUT-01 / RC59 | **AT4930 Alberta Consent Form**, or third-party org access in TRACS |
| Objection | T400A to CRA Appeals | **AT97 Notice of Objection** to TRA (or filed in TRACS) |

There is **no single-window filing**: filing a T2 with an Alberta allocation does not satisfy Alberta. Two returns, two payment streams, two assessment notices. (Source: https://www.alberta.ca/corporate-income-tax)

Alberta's taxable income calculation **parallels** the federal one, but discretionary deductions may be claimed differently - taxpayers may claim different discretionary deductions such as capital cost allowance for federal and provincial purposes (alberta.ca/corporate-income-tax). Divergent discretionary balances also break the filing exemption (see §2(g)).

---

## 2. Who must file the AT1 - and the exemption

**General rule (CT-2R11 ¶1):** a corporation with a permanent establishment in Alberta at any time during the taxation year is required to file an Alberta Corporate Income Tax Return (AT1) in respect of each taxation year, unless the corporation is exempt from doing so.

### 2.1 Filing exemption - exact current wording

From the **Filing Exemption Checklist** (Jan 2025), verbatim:

> Notwithstanding the general requirement to file an AT1, the following corporations are not required to file an AT1:
> - A corporation that is a registered charity throughout the taxation year.
> - A corporation that by virtue of the application of section 35 of the *Alberta Corporate Tax Act* has no tax payable for the taxation year.
> - A corporation that meets **all** of the following criteria:
>   - is a Canadian-controlled private corporation throughout the taxation year,
>   - has no permanent establishment outside Alberta at any time during the taxation year,
>   - has no taxable income for the taxation year before the application of a loss for a subsequent taxation year,
>   - has no taxable income for the taxation year before excluding an amount resulting from the exercise of an option in a subsequent taxation year,
>   - is not entitled to a refund of any overpayment for the taxation year,
>   - has gross revenue not exceeding $500,000 as disclosed in its financial statements prepared for the taxation year,
>   - files a federal T2 Corporation Income Tax Return, and
>   - had discretionary tax account balances (for example, undepreciated capital cost, reserves, losses) that were the same for Alberta tax purposes as they were for federal tax purposes.

CT-2R11 ¶2-3 states the same test in legislative order and adds: To be exempt from filing an AT1, a corporation must meet **all** the criteria.

**Reading the test correctly (where preparers get burned):**
- It is conjunctive. Failing **one** criterion means the AT1 must be filed.
- No taxable income is the binding condition for most small corporations - a profitable CCPC under $500k gross revenue is **not** exempt. The $500,000 gross-revenue test is a ceiling on top of a nil-taxable-income requirement, not an alternative to it.
- Gross revenue is the **financial-statement** figure, not federal taxable income and not the SBD business limit (also $500,000 - a coincidence, not a link).
- The discretionary-balance criterion means any Alberta/federal divergence (e.g. a different CCA claim in a prior year, differing loss carryforward pools, differing reserves) permanently disqualifies the exemption until the pools re-converge.
- Registered charity and s.35 exemptions (Crown, pension, non-profit corporations - CT-2R11 ¶5) are separate standalone routes.

**Credit claims override the exemption entirely (CT-2R11 ¶4; checklist):** a corporation must file an AT1 to claim an **agri-processing investment tax credit, Alberta qualifying environmental trust tax credit, Alberta investor tax credit, capital investment tax credit, film and television tax credit, or innovation employment grant** - notwithstanding it may meet all other exemption criteria.

**Wrongly assumed exemption (CT-2R11 ¶18(c)):** if the corporation believed it was exempt and later determines within the normal reassessment period it was not, it must file the AT1 within **90 days** from the later of the date of that determination and the AT1 filing deadline. TRA then uses the **federal T2 filing date** to decide whether a late-filing penalty applies (¶22) - a timely T2 substantially mitigates this exposure.

### 2.2 Permanent establishment

Generally a fixed place of business - office, branch, mine, oil well, farm (CT-2R11 ¶7; CTIB-1R2: https://open.alberta.ca/publications/corporate-income-tax-inter-bulletin-ctib-1-taxability-corporation-alberta-permanent-establishment). Two traps:

- **Dormant/wind-down corporations:** A corporation that stops its normal business activity but continues to carry out financial transactions from a place in Alberta, is normally considered to be maintaining a permanent establishment in Alberta. The level of financial transaction activity can be minimal - e.g. paying property tax, occasional interest receipts, efforts to dispose of property (¶8). File unless exempt.
- **Out-of-province corporations** with an Alberta PE must be **extra-provincially registered in Alberta** and hold a CAN before they can file (https://www.alberta.ca/register-out-of-province-corporation).

Multi-jurisdiction income allocation: AT1 Schedule 2 and Interpretation Bulletin CTIB-3R2 (https://open.alberta.ca/publications/corporate-income-tax-inter-bulletin-ctib-3-corporations-allocating-income-more-than-one-jurisdiction).

---

## 3. Deadlines

| Item | Rule | Dec 31 year-end example |
|---|---|---|
| **AT1 filing** | Within **6 months** of taxation year-end; considered filed the date **received by TRA** (CT-2R11 ¶12-13) | **June 30** |
| **Balance due - general corporation** | End of the **2nd month** after year-end (balance-due day) (¶45) | **Feb 28/29** |
| **Balance due - qualifying CCPC** | End of the **3rd month** after year-end (¶46) | **March 31** |
| **Instalments** | Monthly, on or before the last day of each month in the taxation year (¶45, ¶49) | Jan 31, Feb 28… Dec 31 |
| Weekend/holiday | Deadline rolls to the next business day TRA is open (¶13; alberta.ca/corporate-income-tax) | - |

Month-end vs. mid-month year-ends: if the year-end is the last day of a month, the deadline is the last day of the sixth month; otherwise it is the **same numeric date** in the sixth month (June 30 year-end → Dec 31; Aug 15 year-end → Feb 15) (¶13).

### 3.1 Instalment exemptions and thresholds (CT-2R11 ¶46-48)

A **CCPC** may skip monthly instalments and defer all tax to the **third-month** balance-due day if:
- it claims the Alberta small business deduction and has taxable income **≤ $500,000** in the current year, **or**
- it claimed the Alberta SBD and had taxable income **≤ $500,000** in the immediately preceding year, **or**
- its **first instalment base** or tax payable for the year is **≤ $2,000**.

A **non-CCPC** may skip instalments and pay by its **second-month** balance-due day if its tax for the year or its first instalment base is **≤ $2,000**.

A **new corporation** (other than one formed by amalgamation) pays no instalments in its first taxation year; total tax is due by its balance-due day.

### 3.2 Instalment calculation options (¶50-52)

- **Option 1** - 12 instalments of 1/12 of estimated Alberta Tax Payable for the current year.
- **Option 2** - 12 instalments of 1/12 of the **first instalment base** (prior-year Alberta Tax Payable).
- **Option 3** - two instalments of 1/12 of the **second instalment base** (Alberta Tax Payable two years back), then 10 instalments of 1/10 of the excess of the first instalment base over those two.

No reduction for refundable tax credits when computing instalments (¶51). Short years, amalgamations, s.88(1) wind-ups and s.85 transfers all adjust the instalment bases (¶54-58).

---

## 4. Rates (current, effective July 1, 2020 - applies to 2025)

| Measure | Rate |
|---|---|
| General corporate rate | **8%** |
| Small business rate | **2%** |
| Small business deduction (rate reduction) | 6% |
| Manufacturing & processing rate | n/a (no separate M&P rate) |
| Small business threshold / business limit | **$500,000** |

Source: https://www.alberta.ca/about-tax-levy-rates-prescribed-interest-rates (historical rates: https://open.alberta.ca/publications/historical-corporate-income-tax-rates)

Combined with the 2025 federal rates: ~**23%** general (15% + 8%) and ~**11%** on SBD-eligible active business income (9% + 2%) - among the lowest in Canada.

**Alberta SBD:** available to a CCPC not in an associated group on active business income up to $500,000; associated groups share one $500,000 threshold (alberta.ca/corporate-income-tax; CT-1R3). Claimed on **AT1 Schedule 1 (AT2)**. Note Alberta grinds/associations parallel federal concepts but are computed on the Alberta schedule - do not assume the federal Schedule 7/23 result carries automatically.

**Alberta credits and grants (each requires an AT1):**
- **Innovation Employment Grant (IEG)** - 8% of eligible Alberta SR&ED expenditures after Dec 31, 2020, plus an additional 12% on eligible expenditures above the base level. AT1 Schedule 29 (AT29) + AT4970 project listing. IC IEG-1R5: https://open.alberta.ca/publications/corporate-tax-act-information-circular-ieg-1-alberta-innovation-employment-grant
- **Foreign Investment Income Tax Credit** - AT1 Schedule 4 (AT201).
- **Film and Television Tax Credit** (https://www.alberta.ca/film-television-tax-credit) and **Agri-Processing Investment Tax Credit** (https://www.alberta.ca/alberta-agri-processing-investment-tax-credit), co-administered with Alberta Jobs, Economy and Trade.

---

## 5. Filing methods

### 5.1 Mandatory Net File (the big recent change)

For taxation years **beginning after December 31, 2024**, essentially **all** corporations must file the AT1 and all applicable schedules electronically via **Net File**, except a corporation that (CT-2R11 ¶14; Special Notice Vol. 5 No. 67, https://open.alberta.ca/publications/alberta-corporate-tax-act-special-notice-vol-5-no-67):
- is an **insurance corporation**,
- is a **non-resident corporation**,
- **reports in functional currency**, or
- is **exempt from taxation under section 35** of the ACTA.

The former carve-out for corporations with gross revenue under $1 million has been **removed** from the prescribed corporation definition in the Alberta Corporate Tax Regulation. For a calendar-2025 year-end there is effectively **no paper option**.

**Penalty for non-compliance: $1,000** per return (¶15).

**Tax preparers:** a person or partnership accepting payment to prepare **more than five** AT1s in a calendar year must Net File, except returns prepared for no payment, up to five prepared for payment, and returns of insurance/non-resident/functional-currency corporations (¶16). Penalty: **$100** per failure (¶17).

### 5.2 Mechanics

- Net File requires **TRA-certified software**; list: https://open.alberta.ca/publications/alberta-corporate-tax-act-software-certified-for-at1-returns
- **No access code or registration is required to Net File**, but a valid **CAN** is required.
- Availability: Mon-Sat 07:00-24:00 MST; Sun 17:30-24:00 MST.
- Amended AT1s can also be Net Filed.
- Legacy accepted formats where Net File is not mandatory (¶10): full AT1 + schedules on paper, **Alberta RSI** (Return and Schedule Information, software-generated), or Net File.

### 5.3 TRACS (TRA Client Self-Service) - https://www.alberta.ca/tra-client-self-service

TRACS is the account portal, **not** the AT1 filing channel (returns go through Net File). In TRACS a corporation or authorized third-party organization can: confirm receipt/completion of returns; view assessments, reassessments and notices; view balances; update address and contact info; delegate access; set up **direct deposit** for refunds; submit documents; file a **Notice of Objection**; request a **waiver of penalties and interest**; and read decision letters.

**Electronic notice delivery:** effective **April 1, 2026**, online mail through TRACS becomes the **default** delivery method for CIT correspondence (including notices of assessment/reassessment) for all newly incorporated Alberta corporations, all existing corporations with a TRACS account, and all corporations that have granted access to a third-party organization. Paper delivery must be **requested** (form in TRACS, or a public non-TRACS request form), is valid **2 years**, and must be renewed within the 60-day window before expiry or it reverts to online mail. Returned mail cancels paper delivery. (Special Notice Vol. 8 No. 8: https://open.alberta.ca/publications/tax-revenue-administration-special-notice-vol-8-no-8; https://www.alberta.ca/tracs-online-mail-transition)

**Address sync:** TRA automatically updates a corporation's mailing address to match CRA records if not updated with TRA in the last 90 days, and may suppress mailings until the address is corrected. The AT1 return itself does **not** update the address; only one mailing address is retained; alternate addresses are not accepted.

**Representative authorization:** representatives request access via the Manage Clients function of a third-party organization account (https://www.alberta.ca/third-party-organizations); otherwise **AT4930 Alberta Consent Form** (https://cfr.forms.gov.ab.ca/Form/TRA11697) is completed by an owner, partner, director, trustee or delegated individual and uploaded by the representative in TRACS.

---

## 6. Penalties and interest - and how they differ from CRA

| Item | Alberta (TRA) | Contrast with CRA |
|---|---|---|
| **Late filing** | 5% of unpaid tax on the filing deadline, **plus 1% per complete month** (max 12) between deadline and actual filing (CT-2R11 ¶21) | Same base structure federally, but **Alberta has no separate repeat-offender escalation** (CRA's 10% + 2%/month up to 20 months after a demand and a prior-3-year penalty) |
| **Failure to e-file (corporation)** | **$1,000** | CRA: up to $100 per return |
| **Failure to e-file (tax preparer)** | **$100** per failure | CRA: $100 per return |
| **Failure to file at all** | Offence: fine **$1,000-$25,000**, and/or imprisonment up to 12 months (¶23) | Parallel federal offence provisions |
| **Instalment penalty** | 50% of the amount by which net debit interest exceeds the greater of **$1,000** and 25% of the interest that would have been payable had no instalments been made (¶65) | Mirrors the federal instalment penalty formula |
| **Gross negligence** | Greater of **$100** and 50% of the understated tax; TRA **will assess** it if CRA assessed a comparable penalty for the same negligence (¶82-83) | Federally-driven in practice - a CRA gross-negligence assessment imports an Alberta one |
| **Interest** | Debit and credit interest, **computed and compounded daily**, at Alberta's own **prescribed rates** (¶60) | Rates are set by Alberta, not CRA; they differ. 2026 Q1-Q3: **DR 7.0% / CR 1.5%** (https://www.alberta.ca/about-tax-levy-rates-prescribed-interest-rates) |
| **Interest deductibility** | TRA debit interest is **not deductible** in computing Alberta taxable income; credit interest **is** income (¶61) | Same treatment federally |

Alberta-specific interest mechanics worth knowing:
- **Contra/offset method up to the balance-due day (¶63-64):** required and actual payments create a running principal balance; debit and credit interest are totalled separately at the balance-due day, credit interest offsets debit interest only, excess credit interest is ignored, and the **debit rate is used for both sides** so rate differentials don't penalize the corporation.
- **35-day grace after assessment (¶66):** if the assessed amount is paid in full within 35 days of the notice's mailing date, no further arrears interest accrues; otherwise interest runs from the notice date.
- **Refund forfeiture (¶25):** TRA may only refund an overpayment if the AT1 was filed **within three years** of the taxation year-end. Otherwise the refund is forfeited to the Crown. Refunds under $20 are paid only on request (¶26).
- **Objections:** within **90 days** of the notice date; extension request required after that; no objection may be filed after **one year and 90 days**. A separate objection is required per year-end/notice. (alberta.ca/corporate-income-tax; AT97: https://cfr.forms.gov.ab.ca/form/TRA0001)
- **Waiver of penalties and interest:** TRA has discretion to waive/cancel where circumstances were beyond the person's control; request in TRACS or via **AT4764** (https://cfr.forms.gov.ab.ca/Form/TRA14697).
- **Late-filing softener:** historically, a mailed AT1 received within five business days of the deadline (or couriered within one business day) has not attracted a late-filing penalty - an administrative practice stated in the archived CT-2R7 and not repeated in CT-2R11; do not rely on it, and it is moot under mandatory Net File.

---

## 7. AT1 schedules and the T2/GIFI relationship

Forms index: https://www.alberta.ca/corporate-income-tax (Forms section)

| Schedule (form) | Captures |
|---|---|
| **AT1** (TRA11722) | Main return; identification, CAN, Alberta Tax Payable |
| **Schedule 1 (AT2)** | Alberta Small Business Deduction |
| **Schedule 2 (AT271)** | Alberta Income Allocation Factor (multi-jurisdiction allocation - salaries/wages and gross revenue) |
| **Schedule 3 (AT3)** | Alberta Other Tax Deductions and Credits |
| **Schedule 4 (AT201)** | Alberta Foreign Investment Income Tax Credit |
| **Schedule 10 (AT293)** | Alberta Loss Carry-Back Application |
| **Schedule 12 (AT112)** | Alberta Income/Loss Reconciliation (the bridge from federal net income to Alberta) |
| **Schedule 13 (AT13)** | Alberta Capital Cost Allowance |
| **Schedule 14** | Alberta Cumulative Eligible Capital / related (verify current availability on the forms page) |
| **Schedule 15 (AT237)** | Alberta Resource Related Deductions |
| **Schedule 16 (AT238)** | Alberta Scientific Research Expenditures |
| **Schedule 17 (AT170)** | Alberta Reserves |
| **Schedule 18 (AT18)** | Alberta Dispositions of Capital Property (separate versions before/after July 1, 2019) |
| **Schedule 20 (AT20)** | Alberta Charitable Donations and Gifts Deduction |
| **Schedule 21 (AT173)** | Alberta Current-Year Loss and Continuity of Losses |
| **Schedule 29 (AT29)** + AT4970 | Innovation Employment Grant and project listing |
| **AT107 / AT108 / AT109** | Alberta elections on disposition of property (to a taxable Canadian corporation / by a partnership / to a Canadian partnership) |

**Dependence on the federal return:** Alberta taxable income is computed *starting from* the federal figures. Certified software carries federal net income, GIFI financial-statement data and schedule detail into the AT1; Schedule 12 reconciles Alberta income/loss to the federal computation, and Schedules 13/17/21 carry the Alberta-only versions of pools that can legitimately diverge (CCA, reserves, losses). Practical consequences:

- The AT1 is normally prepared **after** the T2 in the same software file. Preparing the AT1 first invites reconciliation errors.
- Where Alberta discretionary claims differ from federal (a permitted choice), the corporation must maintain **two sets of pool continuity schedules indefinitely**, and it also loses the filing exemption in every later year until the pools match.
- Alberta adopted the federal **immediate expensing** and accelerated-CCA measures (Special Notice Vol. 5 No. 62: https://open.alberta.ca/publications/alberta-corporate-tax-act-special-notice-vol-5-no-62; allocation among associated corporations, Vol. 5 No. 63: https://open.alberta.ca/publications/alberta-corporate-tax-act-special-notice-vol-5-no-63).
- **Elections on disposition (AT107/AT108)** must be filed by the AT1 due date for the last taxation year; AT109 by the date the AT1 is first due for a corporate partner (CT-2R11 ¶34-35). A federal s.85 rollover does **not** automatically carry to Alberta where the Alberta election form is required.

---

## 8. What an out-of-province preparer misses

1. **Assuming the T2 covers Alberta.** It does not. Two returns, two payments, two assessments. Most provinces harmonized decades ago; Alberta and Quebec did not.
2. **Not having a CAN.** An out-of-province corporation must be extra-provincially registered in Alberta and hold a Corporate Access Number before it can Net File. This registration step blocks filing entirely and takes lead time.
3. **Treating the $500,000 gross-revenue figure as the exemption.** The exemption requires **nil taxable income** and seven other conditions simultaneously. Profitable CCPC = file.
4. **Missing the 2025 mandatory Net File change.** For years beginning after Dec 31, 2024 the old $1M gross-revenue paper carve-out is gone; the penalty is $1,000, not $100.
5. **Different balance-due day tracks.** CCPC third-month deferral in Alberta hinges on the **Alberta** SBD claim and $500k taxable income (or a ≤$2,000 instalment base) - do not import the federal conclusion without checking the Alberta test.
6. **Paying Alberta tax to CRA.** Misdirected payments are a common and slow-to-unwind error; Alberta instalments and balances go to TRA on TRA's own channels (https://www.alberta.ca/about-making-payments-tra). When paying a February year-end balance, ensure the payment is **applied to the matching year-end date**.
7. **Separate authorization.** A CRA AUT-01/RC59 grants nothing at TRA. AT4930 or TRACS third-party access is required, and without it the preparer cannot see notices - which, after April 1, 2026, are delivered **only in TRACS** by default.
8. **Missing notices after the online-mail switch.** If nobody monitors TRACS and no paper request is on file (or the 2-year request lapses), assessments, reassessments and demands can go unread while penalties and daily-compounded interest accrue.
9. **Dormant Alberta corporations.** Minimal financial activity from an Alberta place still constitutes a PE - an inactive shell often must still file.
10. **Alberta interest rates are not CRA rates.** Alberta sets its own prescribed debit/credit rates quarterly; forecasting arrears with CRA rates is wrong.
11. **Alberta-specific credits require the AT1** even when the corporation would otherwise be exempt from filing (IEG, film/TV, agri-processing, QET, investor, capital investment).
12. **Section 36.2 amendment duty.** A CRA or Revenu Québec (re)assessment affecting the Alberta computation must be reported to TRA within **90 days**, with a copy of the notice. Failure extends the Alberta normal reassessment period **indefinitely** - an exposure with no federal counterpart in this form.
13. **Three-year refund limitation.** File within three years of year-end or an Alberta refund is forfeited outright.
14. **No separate Alberta M&P rate and no Alberta capital tax** - but also no Alberta analogue to reduce the compliance load; the whole AT1 chain still has to be run.

---

## Verification checklist before relying on this file

- [ ] Confirm the current CT-1 / CT-2 revision numbers and dates at the two open.alberta.ca links (CT-1R3 and CT-2R11 were current as of September 2025).
- [ ] Re-check the rate table for any change to the 8% / 2% / $500,000 figures.
- [ ] Re-check the quarterly prescribed debit/credit interest rates.
- [ ] Re-check the mandatory Net File exception list and the TRACS online-mail transition status.
- [ ] Confirm the Filing Exemption Checklist has not been reissued after January 2025.
