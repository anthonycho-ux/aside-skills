---
name: canadian-corporate-tax
description: Canadian corporate income tax expertise for preparing or reviewing a T2 corporate return, provincial corporate returns including the Alberta AT1, GST/HST returns, shareholder/owner compensation decisions, CCA and deductibility questions, and CRA late-filing penalties or compliance deadlines. Use whenever work touches a Canadian corporation's taxes, books, or CRA filings.
---

## Currency: snapshot plus verify-at-use

The reference files are snapshots, verified for tax year 2025 and 2026 payroll and filing rules. They are inputs, not truth. The truth is the linked source page, always.

Method, in order:

1. Every figure in the references is an as-of value tied to a source URL. Treat the snapshot as a prior, never as the answer.
2. Before any rate, threshold, or deadline reaches a deliverable (a computed figure, a filed amount, advice to the owner), fetch the linked canada.ca or laws-lois page and read the row for the current year. If the fetched value differs from the snapshot, the fetched value wins and the snapshot is out of date.
3. Quarterly figures (prescribed interest rates) and annual figures (CPP ceilings, indexed amounts) are re-announced on CRA schedules; a snapshot from a previous quarter is expected to be wrong for those.
4. Every answer built from this skill states its verification date inline, for example: figures verified against CRA sources on 2026-12-04. Never present an unverified figure as current.
5. Legislative changes (federal or Alberta budget measures) can change law ahead of any page update. When a budget or fall economic statement has landed since the last verification, treat affected figures as unverified until confirmed against CRA or the statute text.

Crown copyright notice: this skill distills and cites public CRA guidance and federal statute text. Content verified 2026-12-04.


# Canadian Corporate Tax

## Goal

A Canadian corporation's tax filings are prepared or reviewed completely and accurately: every return in the stack identified, every number tied to source documents, every judgment call written down, and nothing filed before an independent pass re-derives the figures.

## Intent

This skill carries operating knowledge for preparing, reviewing, or advising on a Canadian corporation's tax filings. Invoke it whenever work touches a Canadian corporation's taxes, books, or CRA filings, including T2 preparation, provincial returns, GST/HST, owner compensation decisions, CCA, deductibility questions, and compliance deadlines. Do not invoke it for personal T1 work, non-corporate businesses, or US filings; those follow different rules. Every rate, threshold, and dollar limit in the references is year-sensitive, so re-verify against the cited canada.ca or alberta.ca source before relying on it for a filing.

## Procedure

1. **Load the reference for the domain in play.** Use the reference map below and load only the file that matches the task, never all of them.
2. **Establish the full filing stack before starting work.** A corporation rarely owes just one return:
   1. **Federal T2**, filed by every corporation every year, even when dormant or at a loss.
   2. **Provincial corporate return**, collected by CRA through the T2 in most provinces. Alberta and Quebec administer their own; an Alberta corporation with taxable income generally owes an AT1 to Alberta TRA in addition to the T2.
   3. **GST/HST return**, if registered, on its assigned frequency. A corporation with a December 31 year-end filing annually owes return and payment three months after year-end, not the individual's June 15 date.
   4. **Information slips**: T4 for salary, T5 for dividends, both due the last day of February following the calendar year.
   5. **Shareholder's personal T1**, because corporate compensation decisions determine what the shareholder must report; the two returns cannot be prepared independently.
3. **Build the books from source.** Reconcile every bank and credit card statement to the cent against the statement's own summary totals; chain closing balances to the next period's opening. Never accept a working paper that roughly matches.
4. **Separate the four money types.** Business revenue, business expenses, owner transfers, and transfers between the entity's own accounts. Owner transfers and inter-account transfers are not income or expense, and misclassifying them corrupts every downstream number.
5. **Screen for personal spending.** Business cards routinely carry personal charges. Flag rather than guess; the business-vs-personal call belongs to the owner, and the tax treatment of a wrong call is a shareholder benefit.
6. **Map to GIFI.** Build the balance sheet (Schedule 100) and income statement (Schedule 125) from the classified books.
7. **Reconcile accounting to taxable income** on Schedule 1: add back non-deductible items, deduct CCA and tax-only deductions.
8. **Compute CCA** on Schedule 8, respecting class, half-year rule, available-for-use, and any current incentive regime.
9. **Resolve owner compensation before finalizing**, because salary is deductible and dividends are not; the choice changes taxable income. Apply the draw characterization order and the personal services business screen from the decision rules.
10. **Apply the small business deduction**, checking both grinds and any associated-corporation sharing.
11. **Prepare the provincial return** from the same figures.
12. **Run an independent review** by a pass that did not produce the numbers, against source documents.

## Reference map

| File | Load it for |
|---|---|
| `references/federal-corporate-tax.md` | T2 structure and schedules, CCPC status, small business deduction and its grinds, federal rates, active vs investment income, RDTOH, integration theory, filing/payment deadlines, losses |
| `references/deductions-and-cca.md` | Whether an expense is deductible, capital vs current, all CCA classes and UCC mechanics, immediate expensing status, restricted deductions, the corp paid for X decision table |
| `references/owner-compensation.md` | Salary vs dividend vs shareholder loan, T4/T5 slips and deadlines, shareholder benefits, TOSI, personal services business risk, characterizing draws after a year has ended |
| `references/alberta-at1.md` | Alberta's separately administered corporate tax, AT1 filing requirement and exemption criteria, Alberta rates and deadlines |
| `references/gst-hst-and-compliance.md` | GST/HST registration, filing frequencies, ITCs, quick method, the full compliance calendar, every penalty formula, records retention, voluntary disclosure |

## Decision rules

Apply these before finalizing any figure.

**Did the corporation pay a personal expense?** If the corporation paid for something personal, it is not deductible and is a taxable shareholder benefit unless the shareholder reimburses the corporation or it is recorded against a shareholder loan credit balance. Working from home does not convert personal property into business property; the test is business use, not location. Consult the decision table in `references/deductions-and-cca.md`.

**How should draws be characterized?** Work in this order: reimbursement of genuine business expenses, then repayment of a shareholder loan credit balance, then salary, then dividend, then a shareholder loan balance. Each later option costs more or carries more risk. Once a year has closed, retroactive salary requires catching up source deductions with penalties and interest, and dividends require a T5 that may already be late. See `references/owner-compensation.md`.

**Is it a personal services business?** Screen every incorporated consultant with few clients. If the shareholder would be an employee of the client but for the corporation, owns at least 10% of shares, and the corporation has five or fewer full-time employees, PSB treatment is a live risk: no small business deduction, an extra 5% federal tax on top of the general rate, and deductions restricted to essentially salary paid to the incorporated employee. Paying salary is both the ordinary mitigation and the deduction that survives PSB status.

**Is a filing late?** Compute exposure before alarming anyone: most penalties are a percentage of tax owing, so a nil or refund return usually carries no late-filing penalty, while interest runs from the balance-due date regardless. Check whether the Voluntary Disclosures Program applies before filing, since it must be voluntary; filing first forecloses it.

## Verification

Run every never-miss check before any filing:

- Every bank and card statement reconciled to the cent, with balances chained across periods.
- Owner transfers characterized and documented, with slips filed or their lateness quantified.
- Personal charges on business accounts removed from expenses.
- Provincial return identified and filed (Alberta/Quebec file separately).
- GST/HST returns for the period filed, and ITCs claimed only on business purchases with adequate documentation.
- Instalment obligations checked for the following year.
- Source documents retained six years from the end of the tax year they relate to; when a return is filed late, count six years from the filing date.

The pass that produced a number never certifies it. A return is ready to file only when totals tie to source documents to the cent, an independent pass has re-derived them, and every judgment call, deductibility, characterization, classification, is written down with its reasoning, so the position can be defended years later when nobody remembers why.

## Failure recovery

- **Books do not tie to the cent.** Do not file. Chase the difference back to the source statement before proceeding.
- **A reference is silent on a figure.** Re-verify against the cited canada.ca or alberta.ca source; if the source has moved or the figure is ambiguous, report the gap and do not guess.
- **The owner calls a personal charge business.** Write down the shareholder benefit consequence and let the owner decide; never silently reclassify.
- **The filing is already late.** Compute the penalty and interest exposure first, then check whether the Voluntary Disclosures Program still applies before filing anything.
- **A rate or threshold is stale.** Stop and re-verify against the cited source; never file on an unverified year-sensitive figure.

## Notes

- The reference files carry the mechanics: CCA classes, penalty formulas, the compliance calendar, and every rate table. Load them per task, never all at once.
- This skill covers Canadian corporate tax only; personal T1, US, and non-corporate work are out of scope.
