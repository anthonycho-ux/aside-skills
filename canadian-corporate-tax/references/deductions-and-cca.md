# Canadian Corporate Tax - Deductions & Capital Cost Allowance

> Snapshot: figures below are as-of values verified for the 2026 filing year, tied to the source links in the text. Before any figure reaches a deliverable, fetch the linked source and read the current-year row. Rates and thresholds change every year; a previous-quarter snapshot is expected to be wrong for quarterly figures.

Scope: what a Canadian corporation may deduct in computing income from a business or
property, and how capital assets are written off for tax. Federal (ITA) rules; provincial
income tax generally piggybacks on the federal computation of income. Written generically
for the corporation - no taxpayer-specific facts.

Last verified: 2026-07. Rate/threshold figures are year-sensitive - re-verify the
Department of Finance annual automobile limits announcement and CRA T4012 (T2 Corporation
Income Tax Guide) each year.

Primary sources used throughout:
- ITA consolidated text: https://laws-lois.justice.gc.ca/eng/acts/I-3.3/
- T4012 T2 Corporation Income Tax Guide: https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4012.html
- CRA CCA hub: https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/sole-proprietorships-partnerships/report-business-income-expenses/claiming-capital-cost-allowance.html

---

## 1. The general deductibility test

Canadian tax law does not have a positive you may deduct business expenses rule of
general application. Section 9 starts from profit (a common-law/GAAP-informed concept),
and section 18 then *prohibits* specific deductions. The analysis is therefore always:
is this an outlay in computing profit, and is it caught by a prohibition?

**Three gates every expense must pass.**

| Gate | Provision | Test |
|---|---|---|
| Income-earning purpose | ITA 18(1)(a) | No deduction except to the extent that it was made or incurred by the taxpayer for the purpose of gaining or producing income from the business or property |
| Not personal | ITA 18(1)(h) | No deduction for personal or living expenses of the taxpayer other than reasonable travel expenses incurred while away from home in the course of the business |
| Reasonable in amount | ITA 67 | No deduction except to the extent that the outlay or expense was reasonable in the circumstances |

- ITA 18: https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-18.html
- ITA 67: https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-67.html
- Personal or living expenses definition: ITA 248(1) - https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-248.html

Operating points:

- **Purpose, not result.** 18(1)(a) tests the taxpayer's *purpose* at the time the expense
  was incurred, not whether income actually resulted. A failed marketing campaign is still
  deductible; a genuinely personal expense that happens to generate goodwill is not.
- **To the extent that** is the apportionment hook. An expense with a mixed purpose is
  not all-or-nothing - the business portion is deductible and the personal portion is not
  (see §7).
- **18(1)(b)** separately bars deduction of an outlay, loss or replacement of capital, a
  payment on account of capital or an allowance in respect of depreciation, obsolescence or
  depletion except as expressly permitted - this is the statutory reason capital outlays
  are recovered only through CCA under 20(1)(a) and Regulation 1100.
- **Section 67 reasonableness** is applied most aggressively where the payee is
  non-arm's-length (management fees, salary to related persons, rent paid to a shareholder,
  home-office rent charged to the corporation). A genuine business purpose does not save an
  inflated amount; CRA reduces the amount to a reasonable level rather than denying entirely.
- **18(1)(e)** denies reserves/contingent liabilities except where expressly allowed -
  accrued but unascertained amounts are not deductible.
- **78(4)** denies a deduction for salary/wages unpaid within 180 days of year-end (deferred
  to the year actually paid). **78(1)** deals with unpaid amounts owing to non-arm's-length
  persons for 2+ years.
- Also relevant to the is it a business at all question: a corporation with no reasonable
  expectation of profit in a given activity can have expenses denied on the basis there is no
  source of income (Stewart v. Canada, 2002 SCC 46). CRA's position is set out in the
  income/loss determination guidance in T4002 and T4012.

Other named prohibitions worth knowing (all in ITA 18(1)): (c) exempt income, (f) fines
paid under a statute - see also ITA 67.6 which denies most fines and penalties
(https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-67.6.html), (l) recreational
facilities and club dues (see §5), (m)-(v) various.

---

## 2. Current expense vs capital expenditure

**Why it matters.** A current expense is deducted 100% in the year incurred. A capital
expenditure is denied by 18(1)(b) and recovered only over years through CCA (ITA 20(1)(a);
Income Tax Regulations Part XI and Schedule II), or, if it is not depreciable property, added
to adjusted cost base and recovered only on disposition. Misclassification is one of the two
or three most common corporate audit adjustments.

CRA's plain-language framing: https://www.canada.ca/en/revenue-agency/services/tax/businesses/small-businesses-self-employed-income/business-income-tax-reporting/business-expenses.html#current

**Tests used, in rough order of weight:**

| Test | Points to CAPITAL | Points to CURRENT |
|---|---|---|
| Enduring benefit | Creates an asset/advantage lasting beyond one year | Benefit consumed in the period |
| Betterment vs restoration | Improves the property beyond its original condition, or changes its character/capacity | Restores it to its prior operating condition |
| Recurring vs one-time | Non-recurring, substantial | Recurring, routine, foreseeable |
| Relation to the whole | Replaces a separate asset in its entirety | Repairs/replaces a part of a larger asset |
| Value/purpose | Materially increases the property's value or useful life | Maintains existing value/life |
| Value relative to the asset | Large relative to the asset's value | Small relative to the asset's value |
| Purpose at acquisition | Repairs made to put a newly acquired asset into usable condition (capitalized into cost) | Repairs to an asset already in use |

Practical corollaries:

- **Repair vs improvement.** Replacing a worn roof covering with equivalent material is
  generally current; replacing the roof with a materially better/longer-lived structure, or
  as part of a larger renovation, is capital.
- **Software.** Systems software goes to Class 50 (with the hardware). Application software
  is Class 12 at 100% (subject to the half-year rule, unless an incentive suspends it).
  SaaS/cloud subscriptions are ordinarily a current expense - no property is acquired.
- **Internally developed / self-constructed assets.** Direct costs and reasonably allocable
  overhead capitalize into the asset's cost; ITA 21 permits an election to capitalize interest
  and other financing costs on borrowed money used to acquire depreciable property
  (https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-21.html).
- **Financing costs** (legal, accounting, brokerage, filing fees on borrowing) are generally
  deductible over five years under ITA 20(1)(e), not immediately - a classic misclassification.
- **Incorporation costs.** ITA 20(1)(b) permits a deduction of up to the first $3,000 of
  incorporation expenses; the excess goes to Class 14.1.
- **Leasehold improvements** are Class 13, amortized straight-line over the lease term plus
  the first renewal option (see §3).
- **Prepaid expenses** are deductible in the period the benefit relates to (ITA 18(9)), not
  when paid - insurance premiums and prepaid rent are the common traps.

Common misclassifications seen in practice: capitalizing routine maintenance (understates
current deduction), expensing an entire building/equipment purchase, expensing leasehold
improvements, expensing loan setup costs in year one, expensing tools/equipment above a
trivial threshold, treating a major software implementation as consulting expense.

---

## 3. CCA fundamentals

**Mechanics.** Depreciable property is grouped into *classes* prescribed by Schedule II of
the Income Tax Regulations. Each class is a **pool** carrying an *undepreciated capital cost*
(UCC). CCA is claimed on the pool balance at prescribed rates, almost always on a
**declining balance** basis. CCA is **permissive, not mandatory** - a corporation may claim
any amount from nil to the maximum, and unclaimed CCA simply stays in the pool (useful when
the corporation is in a loss position or wants to preserve small-business-rate room).

- ITA 20(1)(a): https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-20.html
- Regulation 1100 (rates) and Schedule II (classes): https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._945/
- CRA class list: https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/sole-proprietorships-partnerships/report-business-income-expenses/claiming-capital-cost-allowance/classes-depreciable-property.html
- Reported on **Schedule 8** of the T2 return.

**Annual pool computation (per class):**

```
Opening UCC
+ additions (capital cost of property acquired and available for use)
- dispositions (LESSER of proceeds of disposition and original capital cost)
= UCC before adjustment
- half-year adjustment (50% of net additions), if applicable
= base for CCA
x prescribed rate  = CCA claimed (max)
Closing UCC = UCC before adjustment - CCA claimed
```

**Available-for-use rule (ITA 13(26)-(28)).** No CCA may be claimed until the property is
available for use - generally the earlier of when it is first used for its intended purpose
and the second taxation year after acquisition (rolling start rule). Buildings have their
own tests (substantially all complete, or first use).
https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-13.html

**Half-year rule (Reg. 1100(2)).** In the year property becomes available for use, CCA is
computed on only 50% of net additions to the class. It does not apply to Class 12 items
listed in Reg. 1100(2)(a), Class 14, Class 15, or where an accelerated incentive suspends it
(see §4). Class 10.1 has its own half-year rule *on disposition* (see below).

**Short taxation year.** CCA is prorated by days/365 (Reg. 1100(3)).

### Common classes

| Class | Rate | Method | Typical property |
|---|---|---|---|
| 1 | 4% | Declining | Buildings acquired after 1987. **+2% additional allowance** (6% total) for a non-residential building used ≥90% for manufacturing or processing; **+6%** (10% total) for other non-residential buildings - each requires the building be in a *separate class* (Reg. 1101(5b.1)) and an election letter filed with the return. Separate 10% rate applies to eligible new purpose-built rental housing (construction started after Apr 15 2024, before 2031; available for use before 2036). |
| 6 | 10% | Declining | Frame, log, stucco-on-frame, galvanized-iron or corrugated-metal buildings meeting Schedule II conditions (no footings below ground, or acquired before 1979); also fences, greenhouses, oil/water storage tanks. |
| 8 | 20% | Declining | The residual class - furniture, fixtures, machinery, equipment, tools costing ≥$500, outdoor advertising signs, photocopiers. Anything not specifically listed elsewhere and with a useful life >1 year lands here. |
| 10 | 30% | Declining | Motor vehicles and passenger vehicles **at or under** the prescribed cost ceiling; general-purpose vans and trucks; also certain data-processing equipment acquired pre-2005. |
| 10.1 | 30% | Declining | Passenger vehicles costing **more than** the ceiling ($38,000 pre-tax for vehicles acquired on/after Jan 1 2025). **Separate class per vehicle.** No recapture, no terminal loss. Half-year rule applies on acquisition, and a half-year rule on sale allows 50% of a full year's CCA in the disposition year if owned at the end of the prior year. |
| 12 | 100% | Declining (effectively full write-off) | Tools/instruments/kitchen utensils costing <$500, medical/dental instruments <$500, linen, uniforms, moulds, dies, computer *application* software, videocassettes, rented, certain leasing property. Half-year rule applies to some items (notably application software), not to others per Reg. 1100(2)(a). |
| 13 | n/a | **Straight-line** | Leasehold improvements. Amortized over the lesser of (a) the lease term plus the first renewal period (max 40 years) and (b) 5 years minimum period - computed per Schedule III. Half-year rule applies. |
| 14.1 | 5% | Declining | Goodwill and other intangibles with indefinite life (replaced the pre-2017 eligible capital property regime): customer lists, franchise/licence/quota of unlimited duration, incorporation costs over $3,000, milk/egg quota. Note Class 14 (straight-line over legal life) is the separate class for *limited-life* intangibles - patents, franchises, concessions and licences with a fixed term. |
| 50 | 55% | Declining | General-purpose electronic data processing equipment (computers, servers, network hardware) and systems software, acquired after Mar 18 2007. See §4 - Class 50 is currently eligible for 100% immediate expensing when it qualifies as (R)AIIP acquired after Apr 15 2024 and available for use before 2027. |
| 53 | 50% | Declining | Manufacturing or processing machinery and equipment acquired 2016-2025. Eligible for **100% first-year deduction** under the current full-expensing measure. Property acquired after 2025 that would have been Class 53 goes to Class 43 but retains the incentive treatment. |

Adjacent classes worth remembering: 43 (30%, M&P equipment), 43.1 (30%) / 43.2 (50%) clean
energy equipment, 44 (25%, patents), 46 (30%, data network infrastructure), 54/55/56
(zero-emission vehicles and equipment - Class 54 capital cost ceiling is **$61,000** pre-tax
for 2025), 17 (8%, roads/parking lots), 3 (5%, pre-1988 buildings).

### Dispositions, recapture and terminal loss

- **Proceeds deducted from the pool** = lesser of actual proceeds and original capital cost.
  Any excess of proceeds over capital cost is a **capital gain** (50% inclusion), not recapture.
- **Recapture (ITA 13(1)).** If, at year-end, the pool balance is **negative**, that negative
  amount is included in income in full as recapture of CCA previously claimed. The pool then
  resets to nil.
- **Terminal loss (ITA 20(16)).** If, at year-end, the pool has a **positive balance but no
  property remains in the class**, the balance is deducted in full as a terminal loss. Both
  conditions must be met - a positive balance with property still in the class is simply
  carried forward.
- **No recapture or terminal loss for Class 10.1** - this is the specific reason 10.1 exists
  as a per-vehicle separate class.
- **Separate class elections** (Reg. 1101) can be used to isolate an asset so a terminal loss
  can be realized on its disposition rather than being buried in a pooled balance - commonly
  done for buildings and for Class 8 assets expected to be disposed of at a loss.
- **Change in use / non-arm's-length acquisitions.** ITA 13(7) deems capital cost at fair
  market value on a change of use and caps cost on certain non-arm's-length transfers.
- **Replacement property rules** (ITA 13(4), 44) can defer recapture and capital gain where
  the property was involuntarily disposed of or was a former business property and a
  replacement is acquired within the statutory window.
- Reference: https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-13.html

---

## 4. Accelerated investment incentive and immediate expensing - status for 2025

**Status is settled law, not proposal.** The measures below were tabled in Bill C-15
(*Budget 2025 Implementation Act, No. 1*), passed third reading Feb 26 2026 (substantive
enactment for accounting purposes) and received **Royal Assent on March 26, 2026**.
- Royal Assent record: https://www.parl.ca/DocumentViewer/en/45-1/bill/C-15/royal-assent
- Finance news release: https://www.canada.ca/en/department-finance/news/2026/03/legislation-passes-to-implement-budget-2025-canada-strong.html

**Timeline that actually governs a 2025 tax year:**

1. **Original AII (2018-2023).** Property acquired after Nov 20 2018 and available for use
   before 2024: half-year rule suspended, plus enhanced first-year allowance (1.5× the net
   addition, i.e. effectively 3× the normal first-year deduction). Phase-out began for
   property available for use after 2023 (2024-2027: enhanced allowance reduced to 2× the
   normal first-year deduction; nil after 2027).
   https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/sole-proprietorships-partnerships/report-business-income-expenses/claiming-capital-cost-allowance/accelerated-investment-incentive.html
   (canonical URL: https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/sole-proprietorships-partnerships/report-business-income-expenses/claiming-capital-cost-allowance/accelerated-investment-incentive.html)

2. **CCPC $1.5M immediate expensing (2021-2023) - EXPIRED.** The temporary measure allowing
   an eligible person or partnership to fully expense up to $1.5M per year of designated
   immediate expensing property applied to property acquired after Apr 18 2021 (CCPCs) that
   became **available for use before Jan 1, 2024**. It excluded Classes 1-6, 14.1, 17, 47, 49
   and 51. The $1.5M limit was shared among associated CCPCs, prorated for short years, with
   no carryforward. **This regime is not available for a 2025 tax year.** Do not claim it.
   https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4002/t4002-6.html

3. **Reaccelerated Investment Incentive (RII) - the live regime for 2025.** Announced in the
   2024 Fall Economic Statement, confirmed by Budget 2025, enacted by Bill C-15. For
   **reaccelerated investment incentive property (RIIP)** - property acquired on or after
   **January 1, 2025** and available for use **before 2034**:
   - the **half-year rule is suspended**;
   - property available for use **before 2030** gets an **enhanced first-year CCA**
     (generally 1.5× the net addition, i.e. ~3× the normal first-year deduction);
   - the enhancement phases out for property available for use after 2029 and before 2034;
   - property available for use after 2033 reverts to normal CCA.

4. **100% first-year (immediate) expensing available for a 2025 tax year:**

   | Property | Condition | Sunset |
   |---|---|---|
   | Class 53 (M&P machinery and equipment); Class 43 successor property acquired after 2025 | Acquired on/after Jan 1 2025, available for use before 2030 | Phased out 2030-2033 |
   | Classes 43.1 / 43.2 (clean energy generation and conservation equipment) | Acquired on/after Jan 1 2025, available for use before 2030 | Phased out 2030-2033 |
   | Classes 54, 55, 56 (zero-emission vehicles and equipment) | Acquired on/after Jan 1 2025, available for use before 2030 (subject to the Class 54 $61,000 cost ceiling) | Phased out 2030-2033 |
   | **Classes 44, 46, 50** (patents; data network infrastructure; computers and systems software) - productivity-enhancing assets | Acquired **after Apr 15 2024**, available for use **before 2027** | Ends 2027 |
   | Class 1 manufacturing or processing **buildings** (≥90% of floor space used for M&P) | Acquired on/after **Nov 4, 2025**, first used for M&P before 2030 | Phased out 2030-2033 |

   Sources: EY, *Canada's 2025 budget implementation bill no. 1 receives Royal Assent*
   (https://taxnews.ey.com/news/2026-0752-canadas-2025-budget-implementation-bill-no-1-receives-royal-assent);
   PwC Tax Insights on Bill C-15
   (https://www.pwc.com/ca/en/services/tax/publications/tax-insights/bill-c-15-implements-changes-2025.html).

**Practical rule of thumb for a 2025 year-end.** A corporation buying a computer, server or
systems software in 2025 writes it off 100% in the year it becomes available for use
(Class 50 productivity-enhancing measure). A corporation buying ordinary Class 8 furniture or
equipment in 2025 does **not** get 100% - it gets the RII enhancement (no half-year rule, plus
enhanced first-year allowance). The distinction between AII/RII enhanced and 100%
immediate expensing is the single most common source of error in 2025 CCA schedules.

**Caveat.** These rules were legislated late relative to the 2025 filing season; CRA
administered them through the 2026 filing season, and tax software behaviour varied. Confirm
the specific class treatment against the current T4012 and Schedule 8 instructions before
filing.

---

## 5. Restricted and partial deductions

### Meals and entertainment - ITA 67.1
https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-67.1.html

The default: amounts paid for **food, beverages or entertainment** are deemed to be **50%**
of the lesser of (a) the actual amount paid and (b) a reasonable amount in the circumstances.
Entertainment includes tickets, private boxes, cruises, and the cost of admission or
entrance fees. The 50% cut also applies to the GST/HST on the meal (the ITC is
correspondingly restricted - see the GST/HST reference).

Also caught: meals and entertainment embedded in a convention/conference fee. Where the fee
does not separately state the food component, ITA 67.1(3) deems **$50 per day** to be a food
and entertainment amount subject to the 50% limit.

**Exceptions where 100% is deductible (ITA 67.1(2)):**

| Exception | Substance |
|---|---|
| 67.1(2)(a) | Food/beverages/entertainment is the corporation's ordinary business (restaurants, caterers, hotels, airlines) - i.e. supplied for compensation in the ordinary course |
| 67.1(2)(b) | Amount relates to a fund-raising event the primary purpose of which is to benefit a registered charity |
| 67.1(2)(c) | Amount is billed to a client and specifically identified in writing to that client (the 50% limit then applies to the client, not the corporation) |
| 67.1(2)(d) | Amount is included in an employee's income as a taxable benefit (e.g. a meal allowance reported on the T4), or would be but for the remote/special work site exclusion in ITA 6(6) |
| 67.1(2)(e) | Amount is incurred for food/beverages/entertainment generally available to **all employees** at a particular place of business - the staff event exception |
| 67.1(2)(f) | The event is one of **six or fewer special events** held in a calendar year at which food/beverages/entertainment is generally available to all individuals employed at a particular place of business and consumed by them |

Note also **67.1(1.1)**: meals for long-haul truck drivers during eligible travel periods are
deductible at 80%. And ITA 67.1(4)(a) confirms that a recreation, sport or leisure facility
expense is entertainment, but 67.1(1) does **not** rescue an amount already denied outright by
18(1)(l).

**Sequencing matters:** 18(1)(l) denial applies *first*. If the amount is denied because it is
a golf club or yacht expense, there is no 50% to argue about - it is 0%.

### Recreational facilities and club dues - ITA 18(1)(l)
https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-18.html
CRA interpretation (archived but still the operative administrative position): IT-148R3,
*Recreational Properties and Club Dues* -
https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/it148r3/archived-recreational-properties-club-dues.html

No deduction for:
- **(i)** outlays or expenses for the use or maintenance of a **yacht, camp, lodge, or golf
  course or facility**, unless incurred in the ordinary course of a business of providing that
  property for hire or reward; and
- **(ii)** **membership dues or fees in any club** the main purpose of which is to provide
  dining, recreational or sporting facilities.

Practical detail from IT-148R3:
- Facility in respect of a golf course extends to *all* amenities of the golf club -
  restaurant, dining room, lounge, banquet hall, conference room, health club, pool, curling
  rink, tennis courts. Green fees and golf memberships are fully denied.
- Food and beverages consumed at a golf club **in conjunction with** a round of golf or other
  recreational activity are fully denied.
- Food and beverages at a golf club dining facility **not** in conjunction with golf/recreation
  and with a genuine business purpose escape 18(1)(l) - they then fall under 67.1 at 50%.
- 18(1)(l) applies even where some business meeting occurs, if the main activity is recreation.
- **Reg. 1102(1)(f)** denies **CCA** on property whose expenses are denied by 18(1)(l) - so a
  corporate yacht generates neither expense deductions nor CCA. Reg. 1102(1)(c) denies CCA on
  property not acquired to earn income.
- Related interest expense on money borrowed to buy such property is likewise denied.

Business-purpose fitness/gym memberships for shareholders sit squarely in 18(1)(l)(ii)
territory where the club's main purpose is recreational.

### Passenger vehicles

Two definitions drive everything: **motor vehicle** vs **passenger vehicle** in ITA 248(1).
A passenger vehicle is generally an automobile seating the driver plus up to eight passengers,
designed primarily to carry people - which sweeps in most SUVs and many extended-cab pickups.
Specific exclusions exist for vehicles used ≥90% (or, for some pickups, >50%) in the business
of transporting goods, equipment or passengers.
https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/sole-proprietorships-partnerships/business-expenses/motor-vehicle-expenses/deductible-expenses.html

**2025 limits** (Department of Finance annual announcement, Dec 2024 - the figures change most
years; always re-verify):
https://www.canada.ca/en/department-finance/news/2024/12/government-announces-the-2025-automobile-deduction-limits-and-expense-benefit-rates-for-businesses.html

| Item | 2025 limit |
|---|---|
| Class 10.1 capital cost ceiling (ITA 13(7)(g), Reg. 7307(1)) | **$38,000** before GST/HST/PST, for vehicles acquired on/after Jan 1 2025 |
| Class 54 zero-emission passenger vehicle ceiling | **$61,000** before tax |
| Deductible monthly lease cost (ITA 67.3, Reg. 7307(3)) | **$1,100** per month before tax, for leases entered into on/after Jan 1 2025 (subject to the further proration formula in 67.3) |
| Deductible interest on money borrowed to buy a passenger vehicle (ITA 67.2, Reg. 7307(2)) | **$350** per month |
| Tax-free per-km allowance to an employee (Reg. 7306) | **$0.72** first 5,000 km; **$0.66** thereafter (+$0.04/km in the territories) |
| Taxable-benefit operating cost rate (ITA 6(1)(k)) | **$0.34**/km personal ($0.31 for automobile salespersons/leasing) |

**Class 10.1 mechanics.** Cost is capped at the ceiling regardless of the actual price; each
vehicle is its own class; no recapture and no terminal loss on disposition; the half-year rule
on sale permits 50% of a full year's CCA in the disposition year if the vehicle was owned at
the end of the previous year. A passenger vehicle at or below the ceiling goes to Class 10 (a
pooled class, with normal recapture and terminal loss).

**Lease limit (ITA 67.3)** applies a two-part formula that caps the deduction both by the
monthly ceiling and by reference to the manufacturer's list price relative to the capital cost
ceiling - a high-list-price leased vehicle is restricted twice.
https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-67.3.html

**Standby charge basics (ITA 6(1)(e), 6(2)).** Where a corporation makes an automobile
available to an employee (including a shareholder-employee), the employee has a taxable
benefit comprising a **standby charge** plus an **operating cost benefit**:
- Owned vehicle: standby charge = **2% of original cost × months available**.
- Leased vehicle: standby charge = **2/3 of the lease cost** (excluding insurance) for the
  months available.
- A **reduced standby charge** is available where business use exceeds 50% of total kilometres
  and personal kilometres are ≤1,667/month (20,004/year) - reduced proportionately.
- Operating cost benefit: **$0.34/km** of personal driving for 2025, or, where business use
  exceeds 50% and the employee elects in writing by Dec 31, **50% of the standby charge**.
- Employee reimbursements to the corporation reduce the benefit dollar for dollar.
- https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/benefits-allowances/automobile.html
- **Where the vehicle is made available to a person in their capacity as *shareholder* rather
  than employee, ITA 15(1)/15(5) applies instead**, and the benefit is generally computed on
  the same standby-charge basis but is **not deductible to the corporation**, unlike employee
  remuneration.

The corporation's own operating costs (fuel, insurance, repairs, licence) on a
corporately-owned vehicle are deductible in full, with the personal use captured through the
employee/shareholder benefit rather than by denying the corporation's deduction - but CCA is
still restricted by the Class 10.1 ceiling.

### Home office

Three distinct fact patterns, frequently conflated:

| Situation | Governing rule | Treatment |
|---|---|---|
| **Sole proprietor / partner** working from home | ITA 18(12) | Work space deductible only if the space is (a) the **principal place of business**, or (b) used **exclusively** to earn business income **and** used on a regular and continuous basis for meeting clients/customers/patients. Deduction cannot create or increase a business loss; excess carries forward indefinitely against future income from that business. https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-18.html |
| **Employee** (including a shareholder-employee) | ITA 8(1)(i)(ii)/8(13) | Requires a signed **T2200** from the employer; deduction limited to a proportionate share of specified costs (utilities, maintenance, rent). **An employee cannot deduct mortgage interest, property tax, insurance, or CCA** (commissioned employees may deduct property tax and insurance). The temporary flat-rate method ended after 2022. https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-22900-other-employment-expenses/work-space-home-expenses.html |
| **Corporation** operating from a shareholder's home | ITA 18(1)(a) + 67 | **ITA 18(12) does not apply to a corporation.** The corporation may deduct rent paid to the shareholder for the work space, or reimburse specific business costs. Two constraints bite: (1) the amount must be **reasonable** under ITA 67 - CRA's own audit manual notes that if the corporation already maintains offices elsewhere, home-office rent paid to the shareholder may be disallowed under s.67; (2) the shareholder must **report the rent as property income** and may deduct a proportionate share of expenses against it, and claiming CCA on the home risks losing part of the principal residence exemption on that portion. |

CRA Income Tax Audit Manual ch. 24 (shareholder benefits, including home-office-rent
examples): https://www.canada.ca/en/revenue-agency/services/tax/technical-information/income-tax-audit-manual-domestic-compliance-programs-branch-dcpb-24.html

The cleanest structure for a corporation using a shareholder's home is a written, arm's-length-
reasonable rental or licence agreement supported by a defensible square-footage/time allocation
and a corresponding rental income report by the shareholder. An informal the corp pays a bit of
the mortgage arrangement is the classic 15(1) shareholder benefit.

---

## 6. Expenses that look deductible but usually are not

Every item below fails one of the three gates in §1, and when the corporation pays it anyway
the amount is typically both **denied to the corporation** (18(1)(a) / 18(1)(h)) **and taxed to
the shareholder** (ITA 15(1)) - a double hit with no offsetting deduction.

| Item | Why not deductible |
|---|---|
| **Personal auto insurance / home insurance** on a personally-owned asset | Personal or living expense, 18(1)(h). No income-earning purpose to the corporation. |
| **Life insurance premiums on the shareholder's life**, where the corporation is not required to hold the policy as collateral for a loan | 18(1)(a); narrow exception in ITA 20(1)(e.2) for premiums on a policy assigned as collateral to a restricted financial institution for a business loan. Corporate-owned life insurance proceeds do credit the capital dividend account, but that is not a deduction. |
| **Fitness memberships, gym equipment, personal training** for a shareholder | 18(1)(h) personal, and gym/club dues also caught by 18(1)(l)(ii) where the club's main purpose is recreational. Reg. 1102(1)(f) then denies CCA on any equipment. |
| **Personal clothing**, including business suits | 18(1)(h). Deductible only where it is genuinely non-conventional and unsuitable for ordinary wear - uniforms, safety gear, protective equipment. |
| **Commuting** between home and a regular place of business | Personal, per long-settled case law; travel *between* business locations, or from a home office that is the principal place of business to a client site, is deductible. |
| **Grocery, household, vacation, home renovation costs** paid by the corporation | 18(1)(h) + 15(1) shareholder benefit. |
| **Personal portion of mixed-use purchases** (phone, internet, vehicle, computer) | Denied to the extent not for income-earning purpose - see §7. |
| **Fines and penalties** (traffic tickets, regulatory fines) | ITA 67.6 denies most fines and penalties imposed under a law. https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-67.6.html |
| **Donations** | Not deductible as a business expense; claimed instead as a deduction from taxable income under ITA 110.1 with limits. |
| **Income taxes; most reserves; unpaid remuneration >180 days** | 18(1)(t) for interest/penalties on tax; 18(1)(e); 78(4). |

**How CRA recharacterizes corporate payment of a shareholder's personal expense.**
ITA 15(1) (https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-15.html) requires the value
of a benefit conferred by a corporation on a shareholder to be included in the shareholder's
income. The audit sequence (Income Tax Audit Manual 24.10) is:

1. Was a benefit conferred? (Value passed to the shareholder without adequate consideration.)
2. Does an exception in 15(1)(a)-(d) apply, or is the amount deemed a dividend under s.84?
3. **Capacity test:** was the amount received *qua shareholder* or *qua employee*?
   - **Qua shareholder** → ITA 15(1) income inclusion for the individual, taxed as ordinary
     income (no dividend tax credit, no gross-up), **and** the corporation is denied the
     deduction under 18(1)(a). This is the punitive outcome - full double taxation.
   - **Qua employee** → ITA 6(1)(a) taxable benefit to the individual, and the corporation
     **may deduct** the amount if reasonable (s.67), because it is effectively remuneration.
   - CRA's stated position: if the corporation keeps charging a shareholder-employee's personal
     costs to expense accounts *after being told it is improper*, that conduct indicates the
     benefit was received qua shareholder → 15(1).
4. Value the benefit - generally fair market value of the good/service, or the corporation's
   cost, or a prescribed measure (e.g. 15(5) standby charge for automobiles, ITA 80.4(2)
   imputed interest for low-interest shareholder loans).

**The shareholder loan account fix.** Where a personal expense is paid by the corporation but
**debited to the shareholder loan (due-from-shareholder) account** at the time and repaid within
the statutory window, there is generally no 15(1) benefit - the corporation has made a loan, not
conferred a benefit. Two conditions matter: the debit must be contemporaneous (not a
year-end reclassification after an audit letter arrives), and the loan must be repaid within one
year after the end of the corporation's taxation year in which it arose, or ITA 15(2) includes
the full principal in the shareholder's income. ITA 80.4(2) additionally imputes a taxable
interest benefit at the prescribed rate on any outstanding balance.
https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-15.html

**Corporate-owned personal-use property** (condo, cottage, boat, recreational vehicle) is the
worst structure: the shareholder is assessed an annual benefit measured by fair market rent (or
a rate-of-return-on-cost approach) for the availability of the property, the corporation is
denied the operating expenses under 18(1)(a)/18(1)(l), and CCA is denied by Reg. 1102(1)(c) or
1102(1)(f).

---

## 7. Mixed personal/business assets and expenses

The statutory hook is the phrase **to the extent that** in 18(1)(a): apportionment is required,
not optional, and an unapportioned claim is vulnerable in full.

**Apportionment bases that CRA accepts:**

| Expense type | Accepted allocation basis |
|---|---|
| Vehicle | **Business kilometres ÷ total kilometres** driven in the year. This is the only basis CRA accepts; a percentage estimate without a distance record is not defensible. |
| Home work space | Square footage of the work space ÷ total finished area of the home; further prorated by hours of use ÷ 168 if the space is also used personally |
| Cell phone / internet | Business-use minutes/data ÷ total, or a documented reasonable estimate supported by a representative sample period; the basic monthly service charge is generally treated as partly personal |
| Computer / equipment | Business-use time ÷ total use; where business use is incidental, no claim |
| Travel with a personal component | Days on business ÷ total days for shared costs; costs wholly attributable to the personal extension (extra hotel nights, a spouse's airfare) are 100% denied |

**Documentation standard needed to defend a proportion.**

- A **contemporaneous log** is the gold standard. For vehicles CRA accepts a **full logbook**
  or the **simplified logbook method**: keep a full logbook for one complete 12-month base
  year, then a representative three-month sample period in subsequent years, and extrapolate -
  provided the sample-period business-use percentage is within **10 percentage points** of the
  same period in the base year, and the annual usage is reasonably consistent with the base year.
  https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/sole-proprietorships-partnerships/business-expenses/motor-vehicle-expenses/motor-vehicle-records.html
- Each vehicle log entry needs: **date, destination, purpose, and kilometres driven**, plus
  odometer readings at the start and end of the year.
- For a home work space: a floor plan or measurement record, plus the underlying utility,
  insurance, property tax and mortgage-interest statements.
- For shared assets: a written policy, a use log or a defensible sample, and consistency
  year over year. A percentage that moves without explanation invites reassessment.
- **The burden of proof is on the taxpayer.** In a tax dispute the Minister's assumptions are
  presumed correct and the corporation must demolish them with evidence. An honest estimate
  with no record is routinely reduced to nil or to CRA's own figure.

**Structuring choice.** For a vehicle used substantially personally, it is usually cleaner for
the *shareholder* to own the vehicle personally and for the *corporation* to pay a tax-free
per-kilometre allowance at the Reg. 7306 rates ($0.72 / $0.66 for 2025) for documented business
kilometres - fully deductible to the corporation, non-taxable to the individual, no standby
charge, no Class 10.1 ceiling. Corporate ownership makes sense where business use is high
(>~80-90%).

---

## 8. Documentation requirements

**Statutory basis.** ITA 230(1) requires every person carrying on business to keep **books and
records** at their place of business or residence in Canada, in such form and containing such
information as will enable the taxes payable to be determined.
https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-230.html
CRA guidance hub: https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/keeping-records.html
Requirements detail: https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/sole-proprietorships-partnerships/business-records.html

**What adequate means.**
- A permanent, orderly set of accounts supported by **source documents** - not a spreadsheet
  reconstructed after the fact.
- Records must be in English or French, and must be **kept in Canada** (or made available in
  Canada) unless CRA gives written permission to keep them elsewhere.
- Electronic records must be kept in an **electronically readable format** for the full
  retention period, even if paper copies exist; the underlying system, not just the printouts,
  must be retrievable.
- Scanned images are acceptable if they are accurate, complete, legible and reproducible
  (see CRA IC05-1R1, *Electronic Record Keeping* -
  https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/ic05-1.html).

**Receipt vs bank statement.** A bank or credit card statement proves that money left the
account. It does **not** prove what was purchased, from whom, whether GST/HST was charged, or
that the purpose was business. CRA's consistent position, backed by Tax Court decisions, is that
a statement alone is **not** sufficient support for an expense claim or an input tax credit. The
supporting document should show: **supplier name and address, date, description of the goods or
services, amount, and the GST/HST charged with the supplier's registration number** (ITC
documentary requirements are prescribed in the Input Tax Credit Information (GST/HST)
Regulations - see the GST/HST reference in this pack). Keep the invoice/receipt *and* the proof
of payment.

For a mixed-use or high-risk expense, the defensible file also includes a note of the **business
purpose** and, for meals and entertainment, **who was present and what was discussed**.

**Retention - the six-year rule.**
https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/keeping-records/where-keep-your-records-long-request-permission-destroy-them-early.html

| Record | Retention |
|---|---|
| General books, records and supporting documents | **6 years from the end of the last taxation year to which they relate** |
| Return filed **late** | 6 years from the **date of filing** |
| Records relating to long-term acquisitions/dispositions of property, the share register, and other historical information affecting a sale, liquidation or wind-up | **Indefinitely** (in practice: life of the asset + 6 years after disposition, for CCA/ACB support) |
| Objection or appeal outstanding | Latest of: resolution of the objection/appeal, expiry of the further appeal period, and the end of the 6-year period |
| Dissolved corporation | 2 years after the date of dissolution |
| Where CRA gives written notice requiring longer retention | As directed |

Early destruction requires CRA permission - **Form T137, Request for Destruction of Records**
(https://www.canada.ca/en/revenue-agency/services/forms-publications/forms/t137.html). Destroying
records early without permission is an offence under ITA 230.

**Consequences of inadequate records.** Deductions and ITCs are denied for lack of support;
CRA may make an arbitrary or net-worth assessment; gross negligence penalties under ITA 163(2)
(50% of the understated tax) become available where the omission is more than carelessness; and
in a shareholder-benefit context, poor records make the qua shareholder characterization (with
its double taxation) far more likely to stick.

---

## 9. Decision table - the corporation paid for X

Legend: **D** = deductible; **P** = partly deductible / apportioned; **SB** = shareholder benefit
(denied to the corporation under 18(1)(a), income-inclusion to the individual under 15(1), unless
properly routed as employment income or debited to the shareholder loan account); **CCA** =
capitalize and depreciate.

| Item paid by the corporation | Result | Governing rule / note |
|---|---|---|
| Office rent, utilities, business insurance | **D** | 18(1)(a) |
| Salaries and wages to arm's-length employees | **D** | Must be paid within 180 days of year-end - 78(4) |
| Salary to a shareholder-employee | **D** if reasonable | ITA 67; requires payroll withholding and a T4 |
| Business meals with a client | **P - 50%** | 67.1(1) |
| Staff holiday party / all-employee catered lunch | **D - 100%**, up to 6 such events/year | 67.1(2)(e),(f) |
| Meals billed through to a client and identified in writing | **D - 100%** to the corporation | 67.1(2)(c) |
| Conference registration including unspecified meals | **P** - $50/day deemed meal component at 50% | 67.1(3) |
| Golf club membership; green fees | **Nil - 0%** | 18(1)(l)(ii) / (i) |
| Meal at a golf club dining room, after a round of golf | **Nil - 0%** | 18(1)(l)(i), IT-148R3 ¶4 |
| Meal at a golf club dining room, genuine business meeting, no golf | **P - 50%** | Escapes 18(1)(l); falls to 67.1 |
| Corporate yacht, lodge, hunting camp | **Nil**, and **no CCA** | 18(1)(l)(i); Reg. 1102(1)(f) |
| Gym membership / home gym equipment for the shareholder | **SB** (and 18(1)(l) if a recreational club) | 18(1)(h) |
| Business suits, ordinary clothing | **SB** | 18(1)(h); uniforms and PPE are **D** |
| Uniforms, safety boots, PPE | **D** | 18(1)(a) |
| Commuting from home to the corporation's office | **SB / nil** | Personal |
| Travel from a home principal place of business to a client site | **D** | Business travel |
| Business trip with 3 personal vacation days appended | **P** | Apportion; personal-day costs 100% denied |
| Spouse's airfare on a business trip (no bona fide business role) | **SB** | 18(1)(a), 15(1) |
| Cell phone used ~70% for business | **P - 70%** | Apportion; retain usage support |
| Home internet, shareholder's residence | **P** | Apportion; document basis |
| Rent paid to the shareholder for home office space | **D if reasonable** | ITA 67; shareholder reports rental income; risk of denial if the corporation has other offices |
| Mortgage principal on the shareholder's home | **SB** | Capital and personal |
| Personal home renovation | **SB** | 15(1) |
| Laptop, server, systems software (2025 purchase) | **CCA Class 50 - 100% first year** | Productivity-enhancing asset measure (acquired after Apr 15 2024, available for use before 2027) |
| Application software | **CCA Class 12 - 100%**, half-year rule applies | Schedule II Class 12 |
| SaaS subscription | **D** | No property acquired |
| Office furniture, shop equipment ≥$500 | **CCA Class 8 - 20%** | RII: half-year rule suspended + enhanced first-year allowance for 2025 additions |
| Hand tools <$500 | **CCA Class 12 - 100%** | Schedule II Class 12 |
| Manufacturing machinery (2025 purchase) | **CCA Class 53 - 100% first year** | Bill C-15 full expensing, available for use before 2030 |
| Commercial building | **CCA Class 1 - 4%**, +2%/+6% additional allowance with a separate-class election | Reg. 1101(5b.1) |
| Leasehold improvements | **CCA Class 13 - straight-line** over lease term + first renewal | Schedule III |
| Goodwill on a business acquisition | **CCA Class 14.1 - 5%** | Post-2016 regime |
| Patent with a fixed legal term | **CCA Class 14 - straight-line over the term** (or Class 44 at 25%, elective; Class 44 currently eligible for 100% expensing) | Schedule II |
| Passenger vehicle costing $70,000 | **CCA Class 10.1**, cost capped at **$38,000**; separate class; no recapture/terminal loss | ITA 13(7)(g), Reg. 7307(1) |
| Pickup truck used ≥90% to transport goods/equipment | **CCA Class 10 - 30%**, no cost cap | Motor vehicle not passenger vehicle |
| Zero-emission passenger vehicle | **CCA Class 54**, cost capped at **$61,000**; 100% first-year for 2025 acquisitions | Bill C-15 |
| Passenger vehicle lease | **P** - capped at **$1,100/month** pre-tax (2025 leases), plus the 67.3 list-price proration | ITA 67.3, Reg. 7307(3) |
| Interest on a loan to buy a passenger vehicle | **P** - capped at **$350/month** | ITA 67.2, Reg. 7307(2) |
| Fuel, repairs, insurance on a corporate vehicle also driven personally | **D to the corporation**; personal use taxed to the individual as a standby charge + operating benefit | ITA 6(1)(e),(k); 15(5) if qua shareholder |
| Per-km allowance paid to a shareholder-employee for business use of a personal vehicle | **D**; non-taxable to the individual at $0.72/$0.66 for 2025 | Reg. 7306; requires a kilometre log |
| Personal auto or home insurance on the shareholder's own property | **SB** | 18(1)(h) |
| Life insurance on the shareholder, corporation is beneficiary, not loan collateral | **Nil** | 18(1)(a); narrow 20(1)(e.2) collateral exception |
| Parking ticket, speeding ticket | **Nil** | ITA 67.6 |
| Interest and penalties on income tax | **Nil** | 18(1)(t) |
| Charitable donation | Not a business expense; **deduction from taxable income** under 110.1 | 18(1)(a) |
| Legal/accounting fees on a share or asset purchase | **Capital** - added to cost, or Class 14.1 | 18(1)(b) |
| Loan arrangement fees, legal fees on financing | **P** - deductible over **5 years** | ITA 20(1)(e) |
| Incorporation costs | First **$3,000** deductible; excess to **Class 14.1** | ITA 20(1)(b) |
| Groceries, family vacation, personal credit card balance | **SB** | 15(1) - unless contemporaneously debited to the shareholder loan account and repaid within the 15(2) window |

---

## 10. Year-end checklist for the deductions/CCA lane

1. Reconcile every expense account to source documents; flag any account supported only by
   bank/credit card statements.
2. Scan repairs & maintenance and small-tools accounts for items that should be capitalized;
   scan fixed asset additions for items that are actually current expenses.
3. Classify 2025 additions correctly between **100% immediate expensing** (Classes 44, 46, 50,
   53, 43.1/43.2, 54-56, qualifying M&P buildings) and **RII enhanced first-year allowance**
   (everything else) - do not apply the expired 2021-2023 $1.5M CCPC regime.
4. Confirm each addition is **available for use** in the year claimed.
5. Recompute each pool for dispositions; check for negative balances (recapture) and empty
   classes with positive balances (terminal loss).
6. Verify passenger vehicles against the current-year ceiling and split Class 10 vs 10.1.
7. Apply the 50% cut to meals and entertainment; separate out fully-denied 18(1)(l) items and
   fully-deductible 67.1(2) staff events.
8. Review the shareholder loan account for personal expenses run through the corporation;
   determine capacity (employee vs shareholder) and correct before filing, not after assessment.
9. Confirm accrued remuneration will be paid within 180 days of year-end.
10. Confirm apportionment support exists for every mixed-use claim (vehicle log, floor plan,
    usage sample).

---

## Cross-references within this skill pack

- Federal corporate tax core (rates, small business deduction, active vs passive income,
  T2 filing) - see the federal core reference.
- Owner compensation (salary vs dividend, shareholder loans in depth, CPP, T4/T5) - see the
  owner compensation reference.
- Alberta provincial corporate tax (AT1, Alberta rates) - see the Alberta reference.
- GST/HST input tax credits, including the 50% ITC restriction mirroring ITA 67.1 and the
  documentary requirements for ITCs - see the GST/HST and compliance reference.
