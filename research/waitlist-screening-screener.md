# Waitlist Screening Screener (Consent-First Variant)

**FIR-174** | UX Designer | November 2026
**Status:** Ready — use only when the FIR-174 trigger condition fires ([FIR-249](/FIR/issues/FIR-249) live + [FIR-69](/FIR/issues/FIR-69) cleared)
**Related:** `research/waitlist-recruitment-kit.md` (emails + consent form), `research/recruitment-screener.md` (practice-channel original), `docs/session-operations-guide.md`

---

## Purpose

Screens waitlist members who respond to the recruitment emails (E1-E3 in the kit). Derived from the practice-channel screener (`research/recruitment-screener.md`), restructured for the waitlist channel: research consent comes **before** any health question, disqualification paths are warm, and mental-health answers are handled as support moments, not gate criteria.

---

## Flow Order (strict)

```
Email (E1-E3)
  └─> Consent web flow (kit, Screens 1-6)  ← nothing collected yet except anonymous page analytics
        ├─ Decline ──> "Thanks, no hard feelings" page. No data stored. Back to waitlist.
        └─ Consent (decision 1 = yes)
              └─> Screener (W1-W15)  ← health data collected from here on
                    ├─ Qualify ──> scheduling (E4)
                    ├─ Over-recruit ──> hold queue (E7)
                    └─ Not eligible ──> warm disqualify (E6), data deleted ≤30 days
```

**Rule:** no screener question renders before the consent decision is recorded. If consent is declined, the screener never loads. Page-level analytics (page_viewed, consent_granted, consent_declined, screener_started, screener_completed) are event names only — no answers, no PII.

---

## Screener Questions

Presented one per screen, always with: progress indicator, "You can skip this question" (W9-W10 exempt — see routing), and the support footer. Estimated total time: 3-4 minutes. Autosave per screen so a feeding interruption doesn't lose progress.

### W1. Is this your first baby?
- [ ] Yes — my first
- [ ] No — I have an older child **→ route: not eligible (E6)**

### W2. How many weeks ago was your baby born?
- [ ] 0-2 weeks
- [ ] 3-4 weeks
- [ ] 5-6 weeks
- [ ] 7-8 weeks
- [ ] 9-12 weeks
- [ ] More than 12 weeks **→ route: not eligible (E6)**
- [ ] Prefer not to say **→ route: not eligible (E6), phrased gently — we can't confirm the window**

*Target window: 0-12 weeks (per [FIR-174](/FIR/issues/FIR-174) scope). Over-recruit 7-12 weeks as buffer for wave timing — sessions may be 2-3 weeks out.*

### W3. What kind of birth did you have?
- [ ] Vaginal (unassisted)
- [ ] Vaginal (assisted — forceps or vacuum)
- [ ] Planned C-section
- [ ] Unplanned C-section
- [ ] Prefer not to say *(counts for quota as "unspecified")*

### W4. How are you feeding your baby these days? (Select all that apply)
- [ ] Nursing / chestfeeding
- [ ] Pumping
- [ ] Formula
- [ ] A mix
- [ ] Something else / prefer not to say

### W5. What's your age?
- [ ] Under 22
- [ ] 22-30
- [ ] 31-35
- [ ] 36-40
- [ ] Over 40

### W6. What state do you live in?
- Open text (state only; never ask city/address)

### W7. Which describes where you live?
- [ ] City / urban
- [ ] Suburban
- [ ] Rural / small town
- [ ] Prefer not to say

### W8. What insurance covers your postpartum care?
- [ ] Private / through work
- [ ] Medicaid / state plan
- [ ] Military (Tricare)
- [ ] None / paying myself
- [ ] Not sure

### W9. Before or during your pregnancy, were you ever diagnosed with anxiety, depression, or another mental health condition?
- [ ] Yes
- [ ] No
- [ ] Prefer not to say

**Routing: none.** This never disqualifies. History of anxiety/depression is a *recruitment target* (1-2 participants, per stratification) because the app must work well for these mothers — their perspective on escalation UX is the most valuable we collect.

**Safety handling (below the answer, contextual, calm):**
> Thank you for sharing that. Whatever your answer, you're welcome here — this study includes mothers with and without mental health history, on purpose.
> If anything about your recovery is weighing on you right now: 988 (call or text 988) · Postpartum Support International 1-800-944-4773 · or your own provider. These are for everyone, anytime.

### W10. In the past 2 weeks, have you had thoughts of harming yourself or your baby?
- [ ] No
- [ ] Yes
- [ ] Prefer not to answer

**Routing:** any answer except "No" routes to **care-first exit** — but this is *not* a cold disqualification. The page transitions to a full-screen support panel:

> Thank you for telling us. That took courage, and we take it seriously.
> **Right now, these are good people to talk to — they talk to new mothers about exactly this, every day:**
> - **988 Suicide & Crisis Lifeline** — call or text **988** (24/7, free, confidential)
> - **Postpartum Support International** — **1-800-944-4773** (volunteers, many of them mothers who've been there)
> - **Crisis Text Line** — text **HOME** to **741741**
> - If you can, tell your OB-GYN or doctor at your next visit — or sooner if it feels urgent.
>
> **About the study:** we're researchers, not clinicians, so we can't include you in sessions right now — but that's about our scope, not about you. Your waitlist spot, your early access, and your place in the Firstweeks community are all unchanged.
>
> You can come back to the screener whenever you like — nothing you've told us here will be kept.

**Data handling:** no "Yes" answer is stored with the screener record. The response triggers the support panel and marks the record for deletion without transcription. A "Prefer not to answer" response simply ends the screener with the warm E6 email (no reason stated). Moderators are never given individual answers; the session-ops distress protocol covers in-session disclosure instead.

*Wording rationale: asking directly does not plant ideas (well-established in perinatal screening practice — the EPDS asks this verbatim); not asking is the negligent option for a product whose escalation flow touches maternal mental health.*

### W11. Who's at home with you?
- [ ] Partner
- [ ] Another family member
- [ ] Mostly solo
- [ ] It varies

### W12. How often are you on your phone?
- [ ] Constantly (it's a newborn, after all)
- [ ] Several times a day
- [ ] A few times a week

### W13. If selected, your session would be a 45-60 minute video call. Are you comfortable joining a video call and sharing your screen?
- [ ] Yes
- [ ] I'd need accommodations *(notes field: e.g., audio-only, screen-reader user — do not disqualify; route to accessibility cohort)*
- [ ] No **→ route: not eligible for Phase 2 remote format (E6), offered future in-person studies**

### W14. Do you have any visual or motor accessibility needs we should plan for? (Optional)
- Open text, optional

*Feeds the accessibility quota (2 vision, 2 motor participants per `docs/user-testing-plan.md`). Accommodations offered: screen-reader session, keyboard-only, audio-only, extra breaks.*

### W15. Anything else you'd like us to know? (Optional)
- Open text, optional

*Free text is treated as research data under the consent already given; screened for distress signals during review per session-ops severity classification, and answered by a human if it reads like a person reaching out.*

---

## Qualification & Quota Logic

**Hard disqualifiers:** W1 = not first baby · W2 = >12 weeks or prefer-not-to-say · W13 = cannot join any remote format.

**Everything else qualifies.** Stratification happens at selection time, not at the screener:

| Quota dimension | Target (12 sessions) | Source question |
|---|---|---|
| Delivery: vaginal / planned C / unplanned C | 6 / 4 / 2 | W3 |
| Feeding: nursing / pumping / formula / mix | spread across all | W4 |
| Mental health history: yes | 1-2 | W9 |
| Solo parenting | 2+ | W11 |
| Rural | 1+ | W7 |
| Medicaid / uninsured | 2+ | W8 |
| Geography | ≥3 states, ≥2 time zones | W6 |
| Accessibility cohort | 2 vision / 2 motor (may span waves) | W14 |

**Selection rule:** fill quotas in the order above from the qualified pool; leftovers enter the hold queue (E7) for cancellations or the next wave. If a quota can't be filled from a wave, keep the wave's scheduling and backfill from hold — never delay a wave to chase a quota.

---

## Data Handling

- Collected **only** after consent decision 1 is recorded, with timestamp + consent version ID.
- Immediately assigned a **P-id**; the email→P-id join key is held by the research lead only (per kit).
- Stored in the research store, never in product analytics or the acquisition stack.
- W10 "Yes" responses: support panel shown, record deleted without transcription.
- Non-qualified records: deleted ≤30 days after the E6 email.
- Withdrawal: everything deleted ≤5 business days (E8 confirms).

---

## Build Notes

- **Form surface:** first choice is the existing quiz/waitlist infrastructure ([FIR-249](/FIR/issues/FIR-249)) with a `/study` route family, reusing its one-question-per-screen pattern, autosave, and analytics-event conventions. A third-party form tool (Typeform et al.) is the fallback only if the consent flow needs to ship before FIR-249's form primitives support branching — routing logic (W10 panel, skip-logic) must work either way.
- **Events:** `study_consent_viewed`, `study_consent_granted`, `study_consent_declined`, `study_screener_started`, `study_screener_completed`, `study_screener_support_shown` (W10), `study_screener_disqualified` — names + counts only.
- **Q10/W10 lesson carried over:** safety-trigger answers are never persisted as content or analytics (same rule as the public quiz).
- **Localization:** English only for pilot; copy is written to translate cleanly (no idioms in W1-W15).
- **Testing before launch:** full run-through with the consent flow + one support-panel path (W10) and one accommodation path (W13/W14), plus screen-reader pass (WCAG 2.1 AA per the plan's accessibility checklist).

---

**Document Owner:** UX Designer
**Last Updated:** November 2026
**Related:** `research/waitlist-recruitment-kit.md`, `research/recruitment-screener.md`, `docs/consent-form-template.md`, `docs/session-operations-guide.md`
