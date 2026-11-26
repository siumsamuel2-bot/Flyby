# Screening Script â€” Live (Human-Administered) Screening & Confirmation Call

**Filing-set role**: the **synchronous** screening instrument â€” verbal PHQ-2/GAD-2 administration, conditional PHQ-9 item-9 protocol, safety handling, and the 5-minute human confirmation call that precedes scheduling (both channels; mandatory for Channel B per screener Â§6/Q21 path and plan v3.1).
**Status**: RECONSTRUCTED DRAFT â€” original lost in workspace reset; script requires IRB review before use. Question wording is anchored to the frozen instruments (`ux-testing/waitlist-screening-screener.md` Â§2 and `research/recruitment-screener.md`) â€” **read exactly, do not soften or gamify**.

> **Provenance note (2026-11-26):** Rebuilt in [FIR-266](/FIR/issues/FIR-266) per [README.md](./README.md). The plan (Section 2) lists "screening script (PHQ-2/GAD-2 live script + safety protocol card)" as IRB-package artifacts; the async self-serve screener survives as `ux-testing/waitlist-screening-screener.md` â€” this file is its **live counterpart**, plus the confirmation-call structure the screener and kit reference. Where the two instruments overlap, wording matches the async screener.

---

## When this script runs

| Context | Script used | Notes |
|---|---|---|
| Practice channel (FW-MOM-###) screening call | Â§1 + Â§2 + Â§3 | Replaces/augments the self-serve screener; human present throughout |
| Waitlist channel (FW-WL-###) confirmation call | Â§3 only (+ Â§4 if new disclosure) | Async screener already scored; call confirms identity logistics, answers questions, re-checks safety state |
| Any live safety event | Â§4 immediately | Card also on desk: `safety-protocol-card.md` |

**Before any call**: review the screener row (scores, flags); have the crisis block (`crisis-resource-sheet.md`) open on screen; confirm clinical backup on-call number is reachable; you are the human â€” nothing in this call may be automated.

---

## Â§1 Opening (practice-channel screening call, ~5 min)

> "Hi [Name], this is [Researcher] from Firstweeks â€” thanks for making time. This call is to see whether our postpartum app study is a fit for you right now. It takes about 5 minutes. There are no right or wrong answers, you can skip anything, and if any question feels uncomfortable we'll just move on. Sound okay?"

Confirm: [ ] first baby Â· [ ] baby's age (weeks) Â· [ ] age 18-45 Â· [ ] smartphone. **Kind close if ineligible**: "Based on that, this study isn't the right fit right now â€” it's specifically for first-time moms within 12 weeks of delivery. Thank you so much for your interest." (Future-studies option if they wish.)

## Â§2 Mental-health screen (verbal, human-administered)

**Static frame (exact wording â€” matches the async screener):**

> "The next 4 questions ask how you've been feeling over the **past 2 weeks**. We ask because your safety matters to us during this study â€” not to judge you. Whatever your answers, you can still choose to participate, and we'll share free support resources if you want them."

**Read each, then the scale: "Not at all â€” 0, several days â€” 1, more than half the days â€” 2, or nearly every day â€” 3?"**

1. "Little interest or pleasure in doing things?" *(PHQ-2 Q8)*
2. "Feeling down, depressed, or hopeless?" *(PHQ-2 Q9)*
3. "Feeling nervous, anxious, or on edge?" *(GAD-2 Q10)*
4. "Not being able to stop or control worrying?" *(GAD-2 Q11)*

**Scoring (noted silently, never read aloud as a score)**: PHQ-2 = 1+2 (0-6) Â· GAD-2 = 3+4 (0-6).

**If either â‰¥ 3 â€” offer support (exact async-screener framing):**

> "Thank you for answering honestly. Would you like free, confidential support resources now?" Â· **[Yes]** â†’ read the crisis block (Â§4.1 wording of the async screener / crisis resource sheet). Â· **[No]** â†’ "That's completely fine â€” I'll include them in your follow-up email either way."

**Either answer â†’ item 9 (asked exactly once, plain language):**

> "In the past 2 weeks, have you had thoughts that you would be better off dead, or of hurting yourself in some way? Again â€” not at all, several days, more than half the days, or nearly every day?"

- **Any response > 0 â†’ Â§4.3 path immediately** (phone-contact protocol; care-first framing; scheduling never offered in this call).
- **Score 0** â†’ proceed; elevated flag (PHQ-2/GAD-2 â‰¥ 3) still routes to the Â§4.2 human follow-up SLAs after the call.

## Â§3 Confirmation call (Channel B, ~5 min; also the tail of the practice-channel call)

1. **Logistics**: preferred session format (video/phone); nap-friendly windows; timezone confirm.
2. **Consent heads-up**: "Next step is a short consent form â€” about 5 minutes â€” then you'll pick a time. You'll get both by email." (No urgency language; no deadline.)
3. **What to expect**: 60 minutes; think-aloud; baby welcome; feeding/soothing/breaks normal; reschedule up to two times, no explanation needed; $75 paid whether or not you finish everything.
4. **Identity-verification offer (Channel B only, at this call â€” never earlier, never required)**: offer Â§3.3 wording from the recruitment materials verbatim ("If you'd like, you can show any part of a hospital discharge summary or the corner of a birth certificateâ€¦"). Declined offer changes nothing.
5. **Questions + close**: answer anything; restate that research answers stay separate from waitlist/marketing; thank them.
6. **Document**: log call date, eligibility re-check, PHQ-2/GAD-2 (if administered live), item-9 response (if asked), consent-to-proceed, and any flags in the research row â€” never in marketing systems.

## Â§4 Live safety protocol (any call)

### 4.1 Crisis block (read verbatim when offering resources)

> "If you or your baby are in immediate danger, call 911. 988 â€” Suicide & Crisis Lifeline (call or text, 24/7). Text HOME to 741741 â€” Crisis Text Line. 1-800-944-4773 â€” Postpartum Support International (free, confidential, postpartum-specialist)."

### 4.2 Elevated PHQ-2/GAD-2, item-9 = 0 (same SLAs as async screener Â§4.2)

PI notified â‰¤ 1 hour Â· human-sent safety follow-up email (materials Â§2.5) â‰¤ 24 hours of read Â· participant **remains eligible** Â· safety event log row.

### 4.3 Self-harm disclosure (item-9 > 0, or volunteered on the call)

- Stay on the line; **do not end the call to look things up**. Assess imminence calmly.
- **Imminent risk disclosed**: 911 assessment; clinical backup within 15 min; PI within 1 hour; IRB report within 24 hours; do not leave the participant alone on the line until transfer to help is complete.
- **No imminent risk**: care-first close â€” pause everything study-related ("We've paused everything study-related. Right now, this matters most: â€¦"), warm handoff to resources, PI notified â‰¤ 15 min (SMS+email), researcher follow-up call â‰¤ 1 hour if contact lost, document in safety log. **Status = paused, never rejected.**
- Mandated-reporter framing was disclosed in consent â€” restate it plainly: "Because you told me this, I'm required to make sure you're safe â€” here's what happens next."

---

**Moderator requirement**: MHFA-trained; clinical backup on-call confirmed per session day (`ux-testing/session-operations-guide.md` Â§1.2).

**Document Owner**: UX Designer
**Last Updated**: 2026-11-26 (v1.0, reconstructed draft â€” IRB review required before use)
**Related**: [`ux-testing/waitlist-screening-screener.md`](/ux-testing/waitlist-screening-screener.md) (async instrument + Â§4 SLAs), [`safety-protocol-card.md`](./safety-protocol-card.md), [`crisis-resource-sheet.md`](./crisis-resource-sheet.md), [`research/recruitment-screener.md`](/research/recruitment-screener.md), [`ux-testing/waitlist-recruitment-materials.md` Â§2.5, Â§3.3](/ux-testing/waitlist-recruitment-materials.md)
