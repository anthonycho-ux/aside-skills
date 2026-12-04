---
name: google-forms
description: Fill and submit Google Forms deterministically — direct HTTP POST recipe that bypasses browser autofill, plus the read-back rule for browser fills. Use whenever a task lands on a docs.google.com/forms URL.
---

# Google Forms — fill & submit

## Autofill hazard (learned 2026-11-24, cost: one wrong-email submission)

Browser-driven form fills can silently pick up profile autofill or typo the
instructed value. A fill is not done when the keystrokes land — it is done when a
snapshot read-back shows every field value matching the brief exactly, verified
BEFORE submit. Briefs for form tasks must demand the read-back; sessions must not
submit from memory of what they typed.

## The deterministic lane: direct POST (preferred for anonymous public forms)

No browser, no autofill, fully verifiable:

1. GET the viewform HTML, `html.unescape` it.
2. Extract `FB_PUBLIC_LOAD_DATA_ = [...]` JSON. Each question is
   `[qid, title, desc, type, [[entryId, [[options]], ...]]]` — short text is
   type 1, checkboxes type 4. The entry param name is `entry.<entryId>`.
3. Forms that "collect email addresses" take the email as param `emailAddress`
   (NOT an entry.* field). There is no sign-in requirement unless the form
   restricts to the org.
4. POST to the same URL with `/viewform` replaced by `/formResponse`:
   - every `entry.<id>` field (checkbox value = the exact option string),
   - `emailAddress` if collected,
   - `fvv=1`, `pageHistory=0`, `fbzx=<token>` — fbzx is a long integer in the
     viewform HTML (search `fbzx` or a 18-22 digit number).
5. Verify the response HTML: "Thank you for your response" present AND zero
   occurrences of "This question is required". The confirmation page links back
   to viewform — seeing the string `viewform` in the response is normal, not a
   failure.

## Facts

- Anonymous submissions cannot be retracted or edited — a wrong submission is
  permanent; resubmit correctly and report the stray.
- Confirmation screens show no event details beyond the form title — do not
  expect date/location confirmation there.
