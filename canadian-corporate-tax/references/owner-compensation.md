# Owner Compensation - Moving Money from a Corporation to Its Shareholder (Canada, federal)

> Snapshot: figures below are as-of values verified for the 2026 filing year, tied to the source links in the text. Before any figure reaches a deliverable, fetch the linked source and read the current-year row. Rates and thresholds change every year; a previous-quarter snapshot is expected to be wrong for quarterly figures.

Scope: how a Canadian-controlled private corporation (CCPC) legitimately pays its shareholder-employee, and the traps around informal draws. Generic reference - the corporation and the shareholder. Federal rules only; provincial rates/credits are covered in the provincial lane. Dollar thresholds and rates change annually - always re-verify against the linked canada.ca page for the year in question.

---

## 1. The routes money can legitimately leave a corporation

A corporation is a separate person at law. Cash leaving it must be characterized as *something*. There are only a few legitimate characterizations, and each has a different corporate deduction, slip, and personal-tax outcome.

| Route | Corporate deduction? | Slip | Payroll withholding? | Creates RRSP room / CPP? | Documentation expected |
|---|---|---|---|---|---|
| Salary / wages / bonus | Yes (s. 9, 18(1)(a)) - reasonable amounts | T4 | Yes (income tax + CPP; usually no EI) | Yes / Yes | Payroll register, RP account, remittances |
| Dividend | **No** - paid from after-tax retained earnings | T5 | No | No / No | Resolution of the directors declaring the dividend |
| Repayment of a shareholder loan **owing to** the shareholder (credit balance) | No (return of capital lent) | None | No | No / No | Shareholder loan ledger showing the credit balance |
| Reimbursement of genuine business expenses paid personally | Yes - the *expense* is deducted, not the reimbursement | None | No | No / No | Original receipts, business purpose, expense report |
| Return of capital / PUC reduction, capital dividend (CDA), share redemption | Specialist territory | T5/T2054 etc. | No | No / No | Corporate resolutions, tax advice |
| **Anything else** (personal expenses paid by the corporation, unrecorded draws) | **No** | - | - | - | Assessed as a s. 15(1) benefit or a s. 15(2) loan |

Key asymmetry to internalize: **salary is a deduction, a dividend is not.** Salary reduces corporate taxable income dollar-for-dollar; a dividend is paid out of income the corporation has already been taxed on, and the integration machinery (gross-up + dividend tax credit) is what tries to make the two roughly equivalent.

Reference - corporation income tax basics: https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/corporations.html

---

## 2. SALARY / BONUS ROUTE

### 2.1 Corporate side
- Deductible under general principles (s. 9, limited by s. 18(1)(a)) provided the amount is **reasonable** (s. 67 reasonableness test). CRA has long accepted that salary/bonus to an active owner-manager of a CCPC out of active business income is generally not challenged as unreasonable, but that administrative tolerance does not extend to inactive family members. https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-67.html
- **Accrued bonus rule (s. 78(4)):** a bonus accrued at year-end must actually be *paid* within **180 days** of the corporation's year-end, or the deduction is deferred to the year of payment. https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-78.html
- Salary must be *paid* (or recorded as paid, with source deductions remitted) - an accrual with no payment and no remittance is not a valid salary.

### 2.2 Payroll account (RP)
The corporation must open a **payroll program account** (BN + RP0001) *before* the first remittance due date. https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/open-manage-payroll-account/how-register.html

### 2.3 Source deductions - what is withheld
| Deduction | Applies to a controlling shareholder-employee? | Note |
|---|---|---|
| Income tax | Yes | Withheld per federal + provincial payroll tables (T4032/PDOC) |
| CPP (employee + employer share) | Yes | 5.95% employee + 5.95% employer up to the YMPE, plus CPP2 (4% + 4%) on earnings between YMPE and YAMPE. Rates/limits change annually - verify. |
| EI | **Generally NO** | See 2.4 |

CPP rates and maximums (verify for the year): https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html
Payroll deductions calculator (PDOC): https://www.canada.ca/en/revenue-agency/services/e-services/digital-services-businesses/payroll-deductions-online-calculator.html

### 2.4 The EI rule for a controlling shareholder - why EI usually does not apply
Two independent provisions can make the employment **non-insurable**:
1. **EI Act s. 5(2)(b):** employment of a person by a corporation is not insurable if that person **controls more than 40% of the voting shares** of the corporation. This is a bright-line, mechanical test - a sole shareholder is always caught.
2. **EI Act s. 5(2)(i) / 5(3):** employment where the employer and employee do **not deal at arm's length** is not insurable, unless the Minister is satisfied (under 5(3)(b)) that a substantially similar contract would have been made between arm's-length parties. Related-person employment (spouse, child of the controlling shareholder) falls here and is a facts-and-circumstances test.

Statute: https://laws-lois.justice.gc.ca/eng/acts/E-5.6/section-5.html
CRA guidance on insurable employment / CPP-EI rulings: https://www.canada.ca/en/revenue-agency/services/tax/canada-pension-plan-cpp-employment-insurance-ei-rulings.html

Practical consequences: no EI premiums withheld and no employer EI premium, but also **no EI regular benefits** for the owner. Self-employed/controlling owners may opt into **EI special benefits** (maternity, parental, sickness, compassionate care) through a separate voluntary agreement with the Canada Employment Insurance Commission - a distinct regime with its own 12-month waiting rules. https://www.canada.ca/en/services/benefits/ei/ei-self-employed-workers.html

If insurability is genuinely uncertain (e.g. a spouse at 30% ownership), request a **CPP/EI ruling** rather than guessing - deducting EI that turns out not to be insurable produces refund/adjustment work; failing to deduct EI that *was* insurable produces assessments plus penalties. https://www.canada.ca/en/revenue-agency/services/tax/canada-pension-plan-cpp-employment-insurance-ei-rulings/cpp-ei-explained.html

### 2.5 Remittance frequency and deadlines
Frequency is driven by the **average monthly withholding amount (AMWA)** of the second preceding calendar year.

| Remitter type | AMWA (approx. thresholds - verify) | Due date |
|---|---|---|
| Quarterly (new/small employers with perfect compliance) | under $3,000 | 15th of the month following the end of each quarter |
| Regular | under $25,000 | **15th of the month following** the month of payment |
| Accelerated threshold 1 | $25,000 - $99,999.99 | Twice monthly (25th of same month / 10th of following month) |
| Accelerated threshold 2 | $100,000+ | Up to 4× monthly, within 3 working days of each pay period end |

https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/remitting-source-deductions/how-when-remit-due-dates.html

Most owner-managed corporations are regular or quarterly remitters. **A December salary/bonus recorded as paid triggers a January remittance deadline** - this is the most common owner-manager trap when a year-end journal entry is used to clear a shareholder loan.

**Failure-to-remit penalty (s. 227(9)):** 3% if 1-3 days late, 5% if 4-5 days, 7% if 6-7 days, 10% if more than 7 days late or not remitted; 20% for a second occurrence in the same calendar year made knowingly or through gross negligence. Interest compounds daily. https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/remitting-source-deductions/how-when-remit-make-payment.html

### 2.6 T4 filing
- **Deadline: the last day of February following the calendar year** to which the return relates. If it falls on a Saturday, Sunday, or CRA-recognized public holiday, the next business day applies. Both *filing with CRA* and *distributing slips to employees* are due on that date. https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/file-information-returns-slip-summaries/when-to-file.html
- **Electronic filing is mandatory for more than 5 slips** of a given type; a $250 penalty applies for paper-filing over the threshold. https://www.canada.ca/en/revenue-agency/services/e-services/filing-information-returns-electronically-t4-t5-other-types-returns-overview.html
- **Late-filing penalty:** each slip is an information return. Base penalty is the greater of $100 and the per-day chart below (max 100 days):

| Slips filed late | Per day | Maximum |
|---|---|---|
| 1-50 | $10 | $1,000 |
| 51-500 | $15 | $1,500 |
| 501-2,500 | $25 | $2,500 |
| 2,501-10,000 | $50 | $5,000 |
| 10,001+ | $75 | $7,500 |

A **relieving administrative policy** reduces this for small filers (e.g. a flat $100 for 1-5 slips) - same source page. For a one-person corporation filing a single late T4, expect the $100 flat penalty, not the daily chart.

- Employer's guide: https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4120.html

### 2.7 Why salary still matters beyond cash flow
- **RRSP room.** Salary is earned income; RRSP contribution room for the following year is 18% of prior-year earned income up to the annual dollar limit, less pension adjustment. **Dividends generate zero RRSP room.** https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/where-you-find-your-rrsp-prpp-deduction-limit.html
- **CPP.** Salary builds CPP retirement/disability/survivor entitlement. The owner bears **both** halves (employee + employer), so it functions economically as a ~11.9%+ cost on earnings up to the YMPE - real, but it buys an indexed lifetime annuity.
- **Reduces corporate taxable income**, which matters for staying under the small business limit, avoiding the passive-income SBD grind, and (critically) for a suspected PSB - see §8.
- Salary supports personal borrowing capacity (lenders read T4s more easily than T5s) and childcare-expense deductibility (which requires earned income).

---

## 3. DIVIDEND ROUTE

### 3.1 Mechanics
- **No corporate deduction.** A dividend is a distribution of after-tax retained earnings. The corporation must actually have retained earnings/legal capacity to declare it under its governing corporate statute; declaring a dividend that renders the corporation insolvent exposes directors to liability.
- **Resolution of the directors required.** A dividend is declared by the directors, recorded in the minute book, specifying the class of shares, the amount, and the declaration/payment dates. Dividends are paid *pro rata by share class* - you cannot pay one holder of a class more than another. Discretionary-dividend planning requires separate share classes, which is a legal/structuring question, not a bookkeeping one.
- **No withholding** for a Canadian-resident shareholder. (Non-resident shareholders: Part XIII withholding, 25% subject to treaty - out of scope here.)
- **T5 slip.** Due **on or before the last day of February** following the calendar year in which the dividend was paid; same electronic-filing threshold (more than 5 slips) and same late-filing penalty structure as T4. https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/completing-slips-summaries/financial-slips-summaries/return-investment-income-t5/t5-information-return.html
  - T5 Guide (T4015): https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4015.html
  - Small-amount administrative relief: CRA does not require a T5 where the total investment income paid to a recipient in the year is under $50 - but a T5 is still best practice for owner-manager dividends of any size.

### 3.2 Eligible vs non-eligible dividends
| | Non-eligible (ordinary) | Eligible |
|---|---|---|
| Paid out of | Income taxed at the **small business rate** (SBD income) and investment income | Income taxed at the **general corporate rate** - tracked in the **GRIP** |
| Gross-up | 15% | 38% |
| Federal dividend tax credit | 9.0301% of the grossed-up amount (= 9/13 of the gross-up) | 15.0198% of the grossed-up amount (= 6/11 of the gross-up) |
| Designation | Default | Must be **designated in writing** to the shareholder at or before the time of payment (s. 89(14)) |

- Gross-up and DTC mechanics: https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-40425-federal-dividend-tax-credit.html
- **GRIP** (general rate income pool) is the running balance of a CCPC's income that was taxed at the general rate; a CCPC can only designate eligible dividends up to its GRIP. Over-designation triggers **Part III.1 excessive eligible dividend designation tax (20%, or 30% if made knowingly)**. https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-89.html - GRIP definition in s. 89(1); Part III.1 in s. 185.1-185.2.
- Practical consequence for a small owner-managed CCPC earning only SBD-rate active income: **almost all its dividends are non-eligible.** Do not designate eligible dividends without a computed GRIP balance.

### 3.3 What a dividend does *not* do
No RRSP room. No CPP contributions or entitlement. No EI. No support for the childcare expense deduction. Dividends are not earned income for any of these purposes. A shareholder paid exclusively by dividend for a career accrues **no CPP** - a real, often-underweighted retirement consequence.

### 3.4 Capital dividends (brief)
A CCPC with a positive **capital dividend account (CDA)** - the non-taxable half of capital gains, life-insurance proceeds in excess of ACB, etc. - can elect under s. 83(2) (Form T2054, filed on or before the earlier of the day the dividend becomes payable and the day any part is paid) to pay a **tax-free** capital dividend. Over-election triggers Part III tax at 60% (electable relief available). https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t2054.html

---

## 4. SHAREHOLDER LOANS - ITA 15(2) AND 80.4

### 4.1 The shareholder loan account - direction matters
The shareholder loan account is a balance-sheet account tracking the running net position between corporation and shareholder. Its **direction** determines everything:

| Direction | Balance sheet | Meaning | Tax treatment of a cash movement |
|---|---|---|---|
| Shareholder **owes** the corporation (debit balance / receivable) | Asset | The corporation advanced money to the shareholder, or paid personal expenses on their behalf | **Danger zone** - s. 15(2) income inclusion and s. 80.4(2) interest benefit |
| Corporation **owes** the shareholder (credit balance / payable) | Liability | The shareholder put money in, or paid corporate expenses personally, or accrued unpaid salary/dividend | **Safe** - repayment is a tax-free return of the shareholder's own after-tax money |

Every personal expense the corporation pays on the shareholder's behalf pushes the account toward the debit (danger) side. Every genuine business expense the shareholder pays personally, and every capital contribution, pushes it toward the credit (safe) side. A well-kept shareholder loan account is the single most protective bookkeeping habit in an owner-managed corporation.

Also note: a large shareholder receivable is a **non-active-business asset**, which can taint the corporation's status as a **qualified small business corporation share** and jeopardize the lifetime capital gains exemption on an eventual sale.

### 4.2 The s. 15(2) income inclusion
**Rule:** where a shareholder (or a person connected with a shareholder) receives a loan from, or becomes indebted to, the corporation, the amount is **included in the shareholder's income for the year the loan was made**. https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-15.html

**The one-year escape - s. 15(2.6):** s. 15(2) does **not** apply if the loan is repaid **within one year after the end of the taxation year of the lender in which the loan was made**, *and* it is established that the repayment was **not part of a series of loans or other transactions and repayments**.

Worked timing (calendar-year corporation): a loan taken any time in Year 1 must be repaid by **December 31 of Year 2**. That is up to 24 months, and as little as 12, depending on when in Year 1 it was taken.

**The series anti-avoidance rule is the real teeth.** Repaying on December 30 and re-borrowing the same amount on January 5 is the classic revolving door and CRA will treat it as no repayment at all. The repayment must be genuine and durable.

**Other exceptions (s. 15(2.2)-(2.6)):**
- Loans to non-residents in certain cases / between corporations resident in Canada where the borrower is a corporation resident in Canada (15(2.2), 15(2.3) - loans made in the ordinary course of the lender's **money-lending business** with bona fide repayment arrangements).
- **Employee loans (s. 15(2.4))** - where the borrower is an employee (but not a specified employee holding 10%+ in some cases) and bona fide repayment arrangements were made at the time, for: (i) a dwelling for the employee's habitation, (ii) shares of the employer/related corporation acquired from treasury, (iii) a motor vehicle used in employment duties. The critical qualifier: the loan must be received **because of the employment**, not because of the shareholding (s. 15(2.4)(e)) - CRA tests this by asking whether a comparable arm's-length employee would have received the same loan.
- Employee ownership trust transitional rules (15(2.51)).

**Consequences when 15(2) bites:** the full loan is income in the year the loan was made - often a *prior* year now reassessed, with interest running from the original balance-due date. When the loan is later repaid, s. 20(1)(j) gives an offsetting deduction in the year of repayment - but the timing mismatch (income in a high year, deduction in a low year) can leave permanent tax cost, and interest on the reassessment is not recoverable.

**Forgiveness:** if the corporation forgives the loan, s. 15(1.2) includes the forgiven amount in the shareholder's income in the year of forgiveness.

CRA folio (authoritative and worth reading in full): **Income Tax Folio S3-F1-C1, Shareholder Loans and Debts** - https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax/income-tax-folios-index/series-3-property-investments-savings-plans/folio-1-shares-shareholders-security-transactions/income-tax-folio-s3-f1-c1-shareholder-loans-debts.html

### 4.3 The s. 80.4(2) deemed interest benefit - a *second, independent* layer
Even where s. 15(2) does **not** apply (loan repaid in time, or an exception applies), a taxable benefit arises under **s. 80.4(2)** equal to:

> interest on the outstanding balance computed at the **prescribed rate** for the period in the year it was outstanding
> **minus** interest actually paid on the loan **no later than 30 days after the end of the year**.

https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-80.4.html

Points that catch people:
- The 30-day rule is absolute. Interest accrued but not *paid* within 30 days after December 31 does not count.
- The benefit applies even if the loan was fully repaid mid-year - the outstanding-period interest still had to be paid.
- The rate **floats**: for shareholder/employee loans the prescribed rate is re-set each quarter and the calculation uses the rate in effect for each period. (This differs from spousal prescribed-rate loans, which lock in the rate at inception.)
- The benefit is reported as employment/shareholder income (T4 box 14/other, or T4A) - it is not automatic; someone has to compute and report it.
- If the borrowed money was used for an income-earning purpose, s. 20(1)(c)/80.5 lets the shareholder deduct the deemed interest as interest expense - but only then.
- Benefit continues even if the borrower ceases to be a shareholder.

**Prescribed rate** (updated quarterly, rate used to calculate taxable benefits for employees and shareholders from interest-free and low-interest loans): https://www.canada.ca/en/revenue-agency/services/tax/prescribed-interest-rates.html - this rate was **3%** through 2026 Q1-Q3 (verify the specific quarter). Note it is a *different, lower* number than the overdue-tax rate (prescribed rate + 4 percentage points).

**Practical rule:** to fully neutralize a shareholder debit balance, the corporation should charge interest at least at the prescribed rate and the shareholder must actually pay it within 30 days of year-end (the corporation then has interest income). Otherwise compute and report the benefit.

---

## 5. SHAREHOLDER BENEFITS - ITA 15(1)

**Rule:** where a corporation confers a benefit on a shareholder, the value of the benefit is included in the shareholder's income (s. 15(1)). https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-15.html

This is the catch-all that captures value transfers that are neither salary, nor dividend, nor loan:
- Personal expenses paid by the corporation (groceries, personal travel, home renovations, personal legal fees, a family member's tuition).
- Personal use of corporate property (a vehicle, a condo, a boat) without adequate consideration.
- Corporate assets sold to the shareholder below fair market value, or the shareholder's assets bought by the corporation above FMV.
- Corporate services or staff time used personally.

### 5.1 The double-tax problem
This is the core reason s. 15(1) is punishing:
- The amount **is income to the shareholder** (fully taxable, no dividend gross-up/DTC - no integration relief), **and**
- The corporation gets **no deduction** for it, because the outlay was not made to earn income (s. 18(1)(a)) and s. 15(1) does not create a deduction.

The same dollar is therefore taxed in the corporation *and* in the shareholder's hands, with no credit. Effective combined rates can exceed 70%. Contrast: a properly-declared dividend is taxed only once economically (corporate tax, then personal tax with gross-up/DTC); a properly-paid salary is deducted at the corporate level entirely.

A shareholder benefit is also **not** an excluded amount for TOSI purposes when conferred on a related family member - see §7.

### 5.2 How CRA finds these on audit
Recurring audit patterns worth knowing:
1. **Bank-deposit / net-worth analysis** - comparing lifestyle and personal deposits against reported income, then attributing the gap to the corporation.
2. **General ledger scan of expense accounts** - meals & entertainment, travel, auto, professional fees, office, repairs & maintenance against a personally-owned property.
3. **Credit card statements** - one card used for both business and personal charges, with the whole statement expensed.
4. **The shareholder loan account itself** - a growing debit balance is a flashing signal that draws are exceeding declared compensation.
5. **Reconciliation of T4/T5 slips against cash withdrawn** - if $120,000 left the corporation and $40,000 of slips were issued, the auditor asks what the other $80,000 was.
6. **Auto benefit / standby charge** - corporate-owned vehicle with no logbook; CRA will assess a full standby charge plus operating benefit.
7. **Real property and personal-use assets** on the corporate balance sheet.

CRA characterization choice matters to the taxpayer: an auditor may assess the same withdrawal as a **s. 15(1) benefit** (worst: no deduction, no gross-up/DTC) or as a **s. 15(2) loan inclusion**, or accept a retroactive dividend/salary. Which one applies turns heavily on the contemporaneous records - see §9.

CRA guide on benefits and allowances (concepts transfer to shareholder benefits): https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4130.html

---

## 6. SALARY VS DIVIDEND - THE DECISION FRAMEWORK

There is **no universal answer.** Canada's integration system is designed so that, in theory, income earned in a corporation and paid out as a dividend bears roughly the same total tax as salary. In practice, integration is imperfect and varies by province and by income type, so the answer turns on the specific numbers.

Do not memorize a conclusion. Walk the factors.

### 6.1 Factors that actually decide it
| Factor | Pushes toward SALARY | Pushes toward DIVIDEND |
|---|---|---|
| **CPP** | Shareholder wants CPP entitlement; values indexed lifetime benefits; is young enough to accumulate | Shareholder already has max CPP years, is near/over 65, prefers to self-invest the ~12% double contribution |
| **RRSP room** | Wants to build RRSP contribution room (18% of earned income) and defer | Has ample registered room already, or prefers corporate retained earnings as the savings vehicle |
| **Small business limit** | Corporate active income exceeds the $500,000 business limit; salary drives income back under it, or manages the passive-income SBD grind | Corporate income is well under the limit and the SBD rate is very low - leaving income inside defers tax |
| **Deferral value** | Owner needs all the cash personally anyway - no deferral available | Owner does **not** need all the cash; leaving it taxed at the ~9-12% SBD rate and deferring personal tax is genuinely valuable |
| **Personal marginal rate** | Low personal marginal rate year (start-up, sabbatical, parental leave) - cheap to realize salary income | High personal marginal rate year; dividend may pay slightly less on a fully-integrated basis, or can be deferred to a lower year |
| **Cash-flow / compliance load** | Owner already runs payroll for staff | No payroll account exists; dividend avoids RP registration, monthly remittances, and T4 machinery |
| **Provincial rates** | Provinces where salary integrates favourably | Provinces with a dividend advantage on non-eligible dividends |
| **Family income splitting** | Reasonable salary for real work performed by a family member is deductible and defensible | Dividends to family are **heavily restricted by TOSI** - see §7 |
| **PSB risk** | **Decisive** - if PSB status is possible, salary is nearly always the answer (see §8) | - |
| **Other** | Childcare expense deduction requires earned income; mortgage underwriting favours T4s; EI special benefits opt-in requires... (self-employment route) | Avoids CPP cost entirely; simpler for a passive/holding corporation |

### 6.2 The standard framework to apply
1. **Determine how much the shareholder actually needs personally** this year. Anything beyond that is a deferral question, not a compensation question.
2. **Check for PSB risk first (§8).** If present, it overrides everything: pay salary.
3. **Check TOSI (§7)** for any amount contemplated for a family member.
4. **Compute the corporate rate that will apply** to the last dollar of income (SBD rate vs general rate vs ground-down SBD from passive income), because that determines the dividend's grossed-up cost.
5. **Compute the personal marginal rate** on the next dollar of salary vs the next dollar of non-eligible dividend, in the relevant province.
6. **Price CPP explicitly** as both a cost (~2× employee rate up to YMPE) and a benefit (indexed annuity) - this is a preference call, not a tax calculation.
7. **Value RRSP room** at the shareholder's expected future marginal rate.
8. **Blend.** The common practical answer is a **mix**: enough salary to maximize RRSP room and/or hit the YMPE for CPP, with the remainder as dividends. But enough salary is defined by the numbers, not by a rule of thumb.
9. **Document.** Salary requires a payroll register and remittances contemporaneously; dividends require resolutions of the directors.

Reference - corporation types and rates: https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/corporations/type-corporation.html

---

## 7. TOSI - TAX ON SPLIT INCOME (s. 120.4)

**Effect when it applies:** the amount is taxed in the recipient's hands at the **top federal marginal rate** (plus provincial equivalent), from the first dollar, with only the dividend tax credit, disability tax credit, and foreign tax credit available against it. Personal credits and lower brackets are unavailable. This eliminates the benefit of splitting income with a low-income family member.

- Statute: https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-120.4.html
- CRA line reference: https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-40424-federal-tax-on-split-income.html
- CRA guidance hub on the split income rules for adults: https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/federal-government-budgets/income-sprinkling.html
- Form T1206: https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t1206.html

**What is caught (split income):** taxable dividends from private corporation shares, **shareholder benefits under s. 15(1)**, income from debt obligations of private corporations, income/gains allocated through partnerships and trusts, and certain capital gains - where the amount is derived from a **related business** in respect of the individual.

**What is NOT caught:** **salary and wages are not split income.** TOSI does not apply to reasonable employment income. This is why a defensible salary (for actual work performed, at a market rate) remains available where a dividend to the same family member would be TOSI'd. The constraint on salary is s. 67 reasonableness, not TOSI.

### 7.1 Main exceptions (excluded amounts)
| Exception | Age | Core test |
|---|---|---|
| **Excluded business** | 18+ | The individual was **actively engaged on a regular, continuous and substantial basis** in the business in the year, or in **any five prior taxation years**. A **bright-line deeming rule**: an average of **20 hours per week** during the portion of the year the business operates meets the test automatically. Fewer hours can still qualify on the facts, but you lose the safe harbour. |
| **Excluded shares** | **25+** | The individual owns shares giving **≥10% of votes AND ≥10% of fair market value** of all issued shares; **less than 90%** of the corporation's business income is from the **provision of services**; the corporation is **not a professional corporation** (s. 248(1) - accountant, dentist, lawyer, medical doctor, veterinarian, chiropractor); and substantially all of the corporation's income is not derived from another related business. |
| **Reasonable return** | 25+ | The amount is a reasonable return having regard to the individual's **labour and capital contributions, risks assumed, and amounts previously paid** - a facts test. For **18-24 year olds**, only a narrower safe harbour capital return applies (prescribed rate × arm's-length capital contributed). |
| **Age 65 spousal exception** | Any (recipient) | If the **spouse who is the principal contributor** to the business is **65 or older**, amounts received by the other spouse are excluded to the extent they would have been excluded had the older spouse received them. Aligns TOSI with pension splitting. |
| **Inherited property** | Varies | Continuity rule where property was acquired as a consequence of death; the deceased's status can carry through. |
| **Non-related business** | Any | Income from a business no related person is engaged in / owns a significant interest in. |
| **Capital gains** | Various | Gains on qualified farm/fishing property and QSBC shares are excluded; and gains of individuals 17+ can qualify. |

Excluded shares guidance (CRA): https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/federal-government-budgets/income-sprinkling/guidance-split-income-rules-adults/excluded-shares.html
Excluded business guidance (CRA): https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/federal-government-budgets/income-sprinkling/guidance-split-income-rules-adults.html

### 7.2 Practical implications for an owner-managed service corporation
The **excluded shares** exception is unavailable to most one-person consulting/professional corporations because ≥90% of their income is from the provision of services (and professional corporations are excluded outright). That means dividends to a non-working spouse are usually caught by TOSI unless the spouse meets the **excluded business** (20 hrs/week) test, is receiving a genuinely reasonable return on capital they contributed, or the age-65 exception applies. The default assumption for a service corporation should be that **TOSI applies to family dividends**, and the exception must be affirmatively established and documented.

---

## 8. PERSONAL SERVICES BUSINESS (PSB) - THE CRITICAL RISK

A PSB is defined in **s. 125(7)** of the ITA: a business of providing services where an individual who performs the services on behalf of the corporation (the **incorporated employee**) - or a person related to that individual - owns, directly or indirectly, **10% or more of the issued shares of any class** of the corporation or a related corporation, and the incorporated employee **would reasonably be regarded as an officer or employee of the person to whom the services are provided** but for the existence of the corporation.

- Statute: https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-125.html
- CRA landing page: https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/corporations/corporation-income-tax-return/tax-implications-personal-services-business.html
- CRA obligations page (the operative one): https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/corporations/corporation-income-tax-return/tax-implications-personal-services-business/obligations-psb.html

### 8.1 The four conditions (all must be present)
1. The corporation provides **services**.
2. The individual performing them (or a related person) owns **≥10%** of any class of shares.
3. The individual would be regarded as an **officer or employee** of the client but for the corporation.
4. The corporation does **not** employ **more than five full-time employees** throughout the year, **and** the amount is not received from an associated corporation.

Condition 4 is the practical escape hatch nobody can use: a one-person consultancy will never have six full-time employees.

### 8.2 The tests CRA applies to condition 3 (the employee/contractor analysis)
The same common-law tests used for employee-vs-independent-contractor determinations, applied as if the corporation did not exist:

| Test | Points toward EMPLOYEE (PSB risk) | Points toward INDEPENDENT CONTRACTOR |
|---|---|---|
| **Control** | Client sets hours, location, methods, priorities; worker reports to a client manager; needs client approval for time off | Worker controls how/when/where the work is done; delivers outcomes against a statement of work |
| **Ownership of tools** | Client supplies laptop, software, phone, desk, systems access | Worker supplies own equipment and licences and bears their cost |
| **Chance of profit / risk of loss** | Fixed hourly or annual rate; paid regardless of outcome; no ability to increase profit through efficiency; no bad-debt or liability exposure | Fixed-price or milestone contracts; can profit by working efficiently; bears re-work, warranty, liability, and collection risk; carries own insurance |
| **Integration / whole relationship** | Worker is embedded in the client's org chart, has a client email address and business cards, attends internal staff meetings, is indistinguishable from staff; one client only, long-term, exclusive | Multiple clients; own brand, website, marketing; can subcontract or send a substitute; no exclusivity |
| **Subcontracting / substitution** | Services must be performed personally | Right to hire helpers or send a replacement |
| **Intent** | Contract silent or contradicted by conduct | Written contract stating independent-contractor intent, **consistent with actual conduct** |

CRA's employee-vs-self-employed guide (RC4110) is the operative reference: https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4110.html

Blunt heuristic: **one client, client's premises, client's tools, fixed hourly rate, no substitution right, multi-year exclusive engagement** ≈ a PSB in CRA's eyes. CRA's PSB pilot programs found that roughly a third of corporations reviewed were PSBs, and the large majority of those had wrongly claimed the SBD and had not paid the 5% additional tax - this is an active enforcement area moving from education to assessment.

### 8.3 Consequences - punitive by design
1. **No small business deduction.** PSB income is not eligible for the SBD; report on **line 520 of Schedule 7** and do not claim the SBD on line 430.
2. **No general rate reduction.** Report on **line 432** of the T2. The full federal rate of **28%** (after the 10% federal abatement) applies.
3. **Additional 5% federal PSB tax** on top of that, reported on **line 555** of the T2. Federal effective rate: **33%**, plus the full provincial *general* rate.
4. **Deductions restricted (s. 18(1)(p))** to essentially only:
   - salary and wages the corporation pays to the incorporated employee;
   - the cost of any benefit or allowance provided to the incorporated employee;
   - certain expenses associated with **selling property or negotiating contracts** that would be deductible if the individual were a commissioned employee (s. 8(1)(f)-type expenses);
   - **legal expenses incurred to collect amounts owing** to the corporation.
   Everything else is denied: rent, home office, software, professional development, advertising, travel, meals, insurance, **capital cost allowance on equipment**, accounting fees. https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-18.html
5. **Accrued salary is not deductible** by a PSB - only salary actually paid. No year-end accrual/180-day deferral available.
6. **Retroactive reassessment risk.** Determination is made per taxation year, and CRA can reassess prior years - back tax, arrears interest at the prescribed rate + 4%, and potentially gross negligence penalties. All normal payroll, T2, and GST/HST obligations continue to apply.

Illustrative severity: a PSB combined corporate rate lands in the mid-40% range (28% federal + provincial general rate + 5% PSB tax) against a small-business rate typically in the 9-12% range - before the denial of deductions, and before any personal tax on distribution. Dividending PSB income out afterwards produces a total burden well above the top personal rate; **this is the design intent.**

### 8.4 Reducing PSB risk
- **Pay everything out as salary.** Salary to the incorporated employee is one of the few permitted deductions, so it strips PSB income to near nil and puts the income where it would have been anyway (taxed as employment income). This is the single most effective mitigation and the default recommendation whenever PSB status is plausible. Note the accrual restriction - it must actually be paid.
- **Diversify clients.** Multiple concurrent clients is the strongest single fact against employee characterization.
- **Restructure the working relationship** toward genuine contractor indicia: own tools, own premises where possible, deliverable/milestone pricing, right of substitution, own liability insurance, own business presence.
- **Write and honour a contract** that states independent-contractor intent, defines deliverables rather than hours, and permits subcontracting - and then **behave consistently with it**. A contract contradicted by conduct is worse than no contract.
- **Request a CPP/EI ruling** or, for higher-stakes situations, an advance income tax ruling, where the characterization is genuinely uncertain.
- **Document contemporaneously**: invoices showing deliverables, evidence of business development, proof of other clients pursued, tool purchases, insurance policies.

---

## 9. DECISION CHECKLIST - CHARACTERIZING DRAWS AFTER THE YEAR HAS ENDED

Use where a shareholder withdrew money during a year that has now ended and nothing was formally declared. Work in this order.

**Step 1 - Reconstruct the facts.**
- [ ] Total cash that left the corporation to or for the shareholder in the fiscal year (transfers, cash, cheques, corporate card personal charges, personal bills paid by the corporation).
- [ ] The corporation's **fiscal year-end date** (this drives every deadline below).
- [ ] The **opening shareholder loan balance** and its direction (credit = corporation owed the shareholder; debit = shareholder owed the corporation).
- [ ] Whether a payroll (RP) account exists and whether any source deductions were remitted during the year.
- [ ] Whether any resolutions of the directors declaring dividends exist in the minute book, and their dates.
- [ ] Whether the corporation has retained earnings and, if eligible dividends are contemplated, a computed GRIP.
- [ ] Whether the corporation may be a **PSB** (§8) - check before anything else, because it changes the answer.
- [ ] Whether TOSI could apply to any recipient other than the principal owner (§7).

**Step 2 - Strip out what is not compensation at all.**
- [ ] **Reimbursements** of genuine business expenses the shareholder paid personally, with receipts and a business purpose. Not income. Deduct the expense corporately.
- [ ] **Repayments of a pre-existing credit balance** in the shareholder loan account. Not income. Tax-free up to the credit balance.
- [ ] Compute the residual amount that still needs characterizing.

**Step 3 - Test the retroactive salary option.**
- [ ] Was the amount actually paid or recorded as paid in the year, with source deductions remitted on time? If yes, it is salary; file the T4.
- [ ] If **no remittances were made**, retroactive salary is expensive but sometimes still correct: the corporation must remit the employee and employer CPP and income tax, plus **failure-to-remit penalties (3-10%)** and daily compound interest, plus a **late T4 penalty** (usually $100 flat for a single slip). The salary deduction is available in the year, and RRSP room and CPP credits are generated.
- [ ] **Bonus accrual is limited** - an accrued bonus is only deductible if paid within 180 days of year-end (s. 78(4)). Past that window, the deduction moves to the year of payment.
- [ ] Retroactive salary is often the **preferred answer where PSB status is a live risk**, because salary is one of the few PSB-deductible items.

**Step 4 - Test the retroactive dividend option.**
- [ ] Does the corporation have sufficient retained earnings and the legal capacity to declare the dividend under its corporate statute?
- [ ] Directors can pass a resolution now, but **the dividend is a *current*-year event unless it was validly declared in the prior year.** CRA will scrutinize a resolution dated retroactively - backdating a minute book is misrepresentation, not planning. The defensible position is usually to declare the dividend as of a date when the funds were actually drawn *if a contemporaneous intention can be shown*, or to declare it currently and treat the prior-year balance as a shareholder loan (Step 5).
- [ ] If a dividend is settled on: file the **T5 by the last day of February** following the calendar year of payment; late filing attracts the information-return penalty.
- [ ] No corporate deduction; no CPP; no RRSP room; **no source deduction remittance to catch up**, which is why dividends are often used to clean up untracked draws.
- [ ] Check TOSI for any non-principal recipient (§7).

**Step 5 - Otherwise: it is a shareholder loan. Run the clock.**
- [ ] Post the residual to the shareholder loan account as a **debit balance** (shareholder owes the corporation).
- [ ] Compute the s. 15(2.6) deadline: **the end of the taxation year following the year in which the loan was made.** For a December 31 year-end corporation and a Year-1 draw, that is **December 31 of Year 2.**
- [ ] Is that deadline still in the future? Then repay in full - with genuine, sustained funds, not a revolving-door repayment - or convert the balance to salary/dividend before it passes.
- [ ] Has the deadline already passed? Then **s. 15(2) includes the full amount in the shareholder's income in the year the loan was made.** That prior-year personal return must be amended (or will be reassessed), with arrears interest. A s. 20(1)(j) deduction arises later on actual repayment, but the timing and interest cost is real.
- [ ] Check whether an exception applies (money-lending business; qualifying employee loan for a home, treasury shares, or an employment-use vehicle with bona fide repayment arrangements made at the time and granted because of employment, not shareholding).
- [ ] **Separately compute the s. 80.4(2) deemed interest benefit** for every year any debit balance was outstanding: prescribed rate × balance × days outstanding, less interest actually paid within 30 days after each year-end. Report as a taxable benefit. This applies **even if the loan was repaid on time** and even if a 15(2) exception applied.

**Step 6 - Screen for s. 15(1) shareholder benefits separately.**
- [ ] Any personal expense the corporation paid that was **not** recorded to the shareholder loan account and **not** reimbursed is exposed as a s. 15(1) benefit: fully taxable to the shareholder, **no corporate deduction**, no gross-up/DTC relief. Reclassify it to the shareholder loan account (or to salary/dividend) *before* it is assessed as a benefit.
- [ ] Personal use of corporate vehicles/property: compute standby charge and operating benefit, or charge fair rent.
- [ ] Assets moved between shareholder and corporation at non-FMV prices.

**Step 7 - Fix the system, not just the year.**
- [ ] Open the RP account if any salary is contemplated going forward.
- [ ] Set a monthly draw as either scheduled payroll or documented shareholder-loan advances against a known credit balance.
- [ ] Maintain the shareholder loan ledger monthly, not annually.
- [ ] Calendar the 15(2.6) one-year deadline, the source-deduction remittance dates, the 180-day bonus date, and the last-day-of-February slip deadline.
- [ ] Get resolutions of the directors signed at the time dividends are declared.
- [ ] If a **voluntary disclosure** is warranted for unreported benefits or unremitted source deductions, consider the VDP before CRA contact: https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/voluntary-disclosures-program.html

**Ordering principle:** reimbursements and loan-credit repayments first (free), then salary (deductible but costly to catch up), then dividend (no deduction, cheap to catch up), then shareholder loan (deferral with a hard deadline), and never leave anything to fall into s. 15(1) by default.

---

## 10. KEY DEADLINES AT A GLANCE

| Item | Deadline |
|---|---|
| Source deduction remittance (regular remitter) | 15th of the month following the month of payment |
| Source deduction remittance (quarterly remitter) | 15th of the month following quarter-end |
| Interest on a shareholder loan, to avoid the s. 80.4(2) benefit | Paid within **30 days after the end of the calendar year** |
| Accrued bonus, to preserve the corporate deduction (s. 78(4)) | Paid within **180 days** of the corporation's year-end |
| **T4 slips - filed with CRA and distributed to employees** | **Last day of February** following the calendar year (next business day if a weekend/holiday) |
| **T5 slips - filed with CRA and distributed** | **Last day of February** following the calendar year |
| Repayment of a shareholder loan to avoid s. 15(2) (s. 15(2.6)) | **One year after the end of the corporation's taxation year in which the loan was made** |
| Capital dividend election (T2054) | On or before the earlier of the day the dividend becomes payable and the day any part is paid |
| Electronic filing threshold | More than 5 information returns of a type must be filed electronically ($250 penalty otherwise) |

---

## 11. VERIFY-BEFORE-USE LIST

These change and must be re-checked for the relevant year before relying on any number:
- CPP contribution rate, YMPE, YAMPE, CPP2 rate - https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html
- Prescribed interest rate for employee/shareholder loan benefits (quarterly) - https://www.canada.ca/en/revenue-agency/services/tax/prescribed-interest-rates.html
- RRSP annual dollar limit - https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html
- Federal and provincial corporate rates, small business limit, passive income grind - provincial lane
- Remitter-type AMWA thresholds - https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/remitting-source-deductions/how-when-remit-due-dates.html
- Dividend gross-up and DTC percentages (federal and provincial)

**Unverified in this document (flagged honestly):** the exact URL for the CRA employment by a corporation / non-insurable employment CPP-EI Explained page was not confirmed in this pass - the EI Act s. 5 statutory link and the CPP/EI rulings landing page were confirmed and should be used as the primary citations for the >40% voting-control rule. AMWA remitter thresholds and the 3%/5%/7%/10% failure-to-remit penalty tiers are stated from the CRA remitting pages but the specific page content was not re-fetched in this pass; confirm before quoting to a taxpayer. Federal/provincial rate percentages used illustratively in §8.3 are not year-pinned.

*This is a reference for an agent assisting with tax analysis. It is not tax advice, and characterizing prior-year draws - especially where s. 15(1), s. 15(2), or PSB status is in play - should be confirmed with a Canadian tax professional before filing.*
