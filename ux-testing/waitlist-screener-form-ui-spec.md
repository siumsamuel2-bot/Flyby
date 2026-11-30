# Waitlist Screener — Participant-Facing Form UI Spec

**Version**: 1.0 (2026-11-30)
**Owner**: UX Designer
**Status**: Build-ready for CTO (apps/web form on `POST /public/screening/submissions`)
**Canonical instrument**: `ux-testing/waitlist-screening-screener.md` v1.5 (§7 close screens, §8 branching, §9 data handling)
**Related**: `ux-testing/waitlist-recruitment-materials.md` v1.5 (§2.3 close-screen email variants, §2.5 safety follow-up), `ux-testing/batch1-scheduling-docusign-kit.md`

---

## 1. Purpose

The endpoint evaluates logic; the **form UI owns participant-facing copy**. Never render server strings like `disqualifyReason` verbatim — map them to the v1.5 §7 close screens and the recruitment-materials §2.3 variants. This spec is the mapping contract.

Design posture (from the instrument): mobile-first, one-handed, autosaving; mental-health history **never reads as rejection**; every submitter sees crisis resources before leaving; no marketing tags anywhere (§9.5).

## 2. Request contract (what the UI sends)

```json
POST /public/screening/submissions
{
  "consented": true,                 // only after Q0.1 checkbox is checked
  "consentVersion": "v1.5-2026-11",  // pin to the instrument version shown
  "source": "wl-batch-1",            // batch link parameter — the ONLY attribution (§9.5)
  "answers": {
    "q01": true,
    "q1": "yes|no|prefer_not_to_say",
    "q2": 0-52 | "not_sure",
    "q2b": "YYYY-MM-DD" | "not_sure",
    "q5": 18-45,
    "q6": "iphone|android|other|none",
    "q8","q9","q10","q11": 0-3,
    "q11a": "no|yes_passive|yes_active",   // shown only when elevated
    "q11b": 0|1|2|3,                        // shown only when elevated
    "q12".."q14": optional profile,
    "q15": "free text, cap 1000 chars",
    "q16","q17","q18": optional demographics,
    "q19","q20","q21": logistics,
    "q22": { "firstName", "email" (prefilled from link param), "phone"? },
    "q22b": "yes|no"
  }
}
```

- Email field is prefilled from the invitation link parameter; still editable (re-invitation resubmits allowed, latest wins).
- Free text (q15): hard cap 1000 chars with visible counter; never block submit on length.
- If the user answers Q2 with "not sure", the UI sends `"q2": "not_sure"` **and still submits** — see gate G2 in §6.

## 3. Response contract (what the UI receives)

```json
{
  "success": true,
  "data": {
    "fwId": "FW-WL-013",
    "consented": true,
    "eligible": boolean,          // = auto-schedulable now (NOT "wanted as participant")
    "disqualified": boolean,
    "holdQueue": boolean,         // always false today; quota brake is ops-side (kit §scheduling)
    "manualReview": boolean,
    "safetyFlag": boolean,
    "phq2": 0-6 | absent, "gad2": 0-6 | absent, "q11b": 0-3 | absent,
    "q2bMismatch": boolean,
    "q22b": boolean | absent,
    "disqualifyReason": "dev-facing string | absent",
    "safetyPanel": { "shown": true, "message": "...", "resources": { crisisLine, crisisTextLine, psi, emergency } },
    "escalation": { "sameDayCall": true, "piNotified": true, "humanReviewDueAt": "..." }
  }
}
```

Error: HTTP 400 `CONSENT_REQUIRED` — render the consent-gate blocker screen (§5 S0), never a crash or generic error.

**Key semantic (QA-verified 2026-11-29/30):** `eligible=false` can mean three very different things. The UI must select the close screen from the **composite state**, never from `eligible` alone.

## 4. Close-screen selection logic (normative)

Evaluate in order; first match wins:

| # | Condition (composite) | Close screen | Copy source |
|---|----------------------|--------------|-------------|
| C1 | `escalation?.sameDayCall === true` (i.e. `q11b > 0`) | **Care-first close** — study paused, never "rejected" | v1.5 §7 line "Care-first close", verbatim |
| C2 | `safetyFlag === true && !disqualified` (elevated PHQ-2/GAD-2 ≥3, `q11b`=0/absent; `manualReview=true`, `eligible=false`) | **Eligible-elevated close** — eligible content + full crisis block + support line. **No scheduling link shown** (auto-scheduling suppressed until human read, §4.2) | v1.5 §7 "Eligible + elevated safety flag", verbatim |
| C3 | `manualReview === true && !disqualified` (Q1 `prefer_not_to_say`, `q2bMismatch=true`, or Q2 `"not_sure"` once G2 lands) | **Manual-review hold** — "we need to double-check one thing; you're still in the running" + waitlist affirmed + crisis block. **Never** rejection copy | recruitment materials §2.3 hold variant |
| C4 | `disqualified === true` otherwise | **Ineligible close** — logic-picked line keyed by `disqualifyReason` (table §5), waitlist status affirmed, future-studies per `q22b` | recruitment materials §2.3 variants |
| C5 | `eligible === true` (none of the above) | **Eligible close** — "$75, paid whether or not you finish everything", consent email + scheduling link as next steps, FW-WL ref in confirmation email | v1.5 §7 "Eligible", verbatim |

**Every close screen (C1-C5) renders the full crisis block footer** — exact copy from v1.5 §4.1 (911 · 988 · HOME→741741 · PSI 1-800-944-4773). Render `safetyPanel.resources` from the payload when present; fall back to the §4.1 hardcoded block if absent. No submitter leaves without seeing it at least once (§4.1).

### disqualifyReason → participant line mapping (C4)

| Server string | Participant line (recruitment §2.3 variant) |
|---|---|
| `This study is for first-time parents.` | not-first-baby variant |
| `We can't confirm you're within the 0-12 week postpartum window.` / `Invalid or out-of-range answer for Q2.` (q2>12) | aged-out variant + waitlist affirmation |
| `Not eligible for the remote video session format.` | format variant |
| `Age outside eligible range (18-45).` | age variant |
| `Invalid answer for Q1/Q6/Q11b.` | treat as **manual-review hold** (C3), never show validation jargon |
| `Care-first exit — support resources shown.` | already handled by C1; never reaches C4 |

**Tone rules for C3/C4**: acknowledge + affirm waitlist membership + one-line reason + future-studies state per `q22b`. Never imply the mother did something wrong; never mention scores, thresholds, or "failed".

## 5. Screen flow (S0→S5) and in-form safety display

- **S0 Consent gate (Q0.1)**: research consent-to-contact checkbox before any health question renders (§8). Unchecked = submit blocked with inline helper text; also blocks on 400 `CONSENT_REQUIRED`.
- **S1 Eligibility**: Q1, Q2 (+ "not sure" option), Q2b date picker (+ "not sure"), Q5, Q6. Inline, non-judgmental validation ("just so we schedule the right kind of session").
- **S2 Safety screen**: Q8-Q11. When PHQ2≥3 or GAD2≥3 → reveal Q11a + Q11b **and render the crisis block immediately** (§4.1: no extra tap). Same trigger on any free-text distress in q15 (client-side keyword pass: suicide, self-harm, hurt myself, not be here — display-only, never blocks submit, never scored).
- **S3 Profile**: Q12-Q15 (q15 cap 1000).
- **S4 Demographics**: Q16-Q18, all optional, "prefer not to say" everywhere; Q18 ZIP stored truncated to 3 digits post-validation (server-side).
- **S5 Logistics**: Q19-Q22, Q22b with the exact "You can say no — it changes nothing else" framing.
- **Submit**: single tap, idempotent-feeling (disable button, spinner); on 500 `FW_ID_CONFLICT` show gentle retry (the server retries 5× internally; this is the rare residue).
- **Autosave** answers client-side; a lost connection resumes, never restarts.

## 6. Known backend gates that block this UI at Batch-1

| Gate | State at spec time (2026-11-30 00:0x UTC) | Blocks |
|------|-------------------------------------------|--------|
| G1: Elevated+`q11b=0` must surface as C2, not C4 | **OK in current work-tree code** — `safetyFlag=true`, not disqualified; UI maps to C2 | — |
| G2: Q2 `"not_sure"` must route to manual review | **NOT fixed in work tree** — `asNumber("not_sure")`→null→`disqualified 'Invalid or out-of-range answer for Q2.'` (auto-reject), contradicting v1.5 §8 and the FIR-268 close claim. Until fixed, the UI must still submit "not_sure" and then C4 would wrongly fire — **do not ship the form until G2 lands** | Batch-1 |
| G3: Code persistence | `apps/api/src/routes/public.ts` + `screening.test.ts` are **untracked** in the company work tree; schema modified. Commit to the persistent work tree or remote branch | all |
| G4: PI critical-SLA mechanism | **Resolved 2026-11-30** — option (b) CEO-approved ([FIR-270](/FIR/issues/FIR-270)): admin `safetyFlag` queue is the monitoring loop, no notification job; canonical wording = screener [v1.6 §4.2/§4.3](/FIR/issues/FIR-174). No UI change required — G4 was never a form-UI gate | — (recorded) |

## 7. Acceptance checklist (UX sign-off before Batch-1)

1. Each C1-C5 state produced by the 16-case integration suite renders its mapped screen with verbatim §7 copy.
2. Crisis block present on all five close screens and inside S2 when triggered.
3. Q2 "not sure" path ends on C3 (requires G2).
4. Q2b mismatch path ends on C3; Q1 prefer-not-to-say ends on C3.
5. Elevated close (C2) shows no scheduling link and no "you're not eligible" wording.
6. No marketing pixels/UTM capture on any screen (§9.5); `source` = batch link param only.
7. One-handed reachability: all primary actions in bottom thumb zone; crisis block fully visible without scroll on the S2 trigger state.
8. q22b "no" → future-studies line omitted from C3/C4 copy; nothing else changes.

---

**Last Updated**: 2026-11-30 (v1.0)
**Related**: `ux-testing/waitlist-screening-screener.md` v1.6, `ux-testing/waitlist-recruitment-materials.md` v1.5, `ux-testing/batch1-scheduling-docusign-kit.md`
