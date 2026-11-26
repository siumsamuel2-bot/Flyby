# Interview Guide — Moderated Usability Sessions (Mothers)

**Study**: Firstweeks Postpartum App Usability & Experience Study — 30-Mother Pilot ([FIR-174](/FIR/issues/FIR-174))
**Filing-set role**: session instrument for moderated mother sessions (flows 1-3: onboarding, daily check-in, escalation)
**Version**: 1.0 (2026-11-26) · **Status**: Filing draft — assembled in [FIR-266](/FIR/issues/FIR-266); IRB review required before field use
**Duration**: 60 min · **Format**: Remote video (Zoom) or phone · **Incentive**: $75 gift card, paid regardless of completion
**Related**: [irb-protocol.md](./irb-protocol.md) §5, `ux-testing/session-operations-guide.md` v2.1 (§1.1 re-consent script, §3 agenda, §4-5 safety), `ux-prototypes/escalation-test-stimuli.md` (tone variants + moderation probes), `ux-testing/waitlist-screening-screener.md` (upstream screening), `safety-protocol-card.md`

> **Provenance note (2026-11-26):** Rebuilt in [FIR-266](/FIR/issues/FIR-266) per [README.md](./README.md). The recovered October 2026 mother guide (`interview-guide-moms.md`) is the June Phase 1 **discovery** instrument and is retained for the historical record; this guide reflects the current usability-session design (flows 1-3 moderated, STAI-6 escalation probes, verbal re-consent with decline-recording fallback). Content is grounded in `ux-testing/session-operations-guide.md` v2.1 §1.1/§3 and `docs/user-testing-plan.md` task tables.

---

## 1. Before the session (moderator checklist)

- [ ] Consent envelope signed (DocuSign: master consent + channel addendum); verbal re-consent will be re-read at session start
- [ ] Staging environment seeded for the participant's recovery profile (delivery type, feeding method, weeks postpartum from screener)
- [ ] `ux-prototypes/escalation-test-stimuli.md` tone-variant set loaded (A/B rotation order pre-assigned)
- [ ] STAI-6 response sheet ready (pre/post per escalation scenario)
- [ ] Safety protocol card printed and visible; clinical backup on-call confirmed; crisis resource sheet ready to share on screen
- [ ] Recording choice honored: recording ON only after explicit verbal consent; decline → unrecorded, notes only, compensation unchanged (§1.1 fallback)

## 2. Session agenda (60 min)

| Segment | Time | What happens |
|---|---|---|
| Welcome + verbal re-consent | 5 min | Read `ux-testing/session-operations-guide.md` §1.1 script aloud **before recording starts**; confirm recording choice; "you can stop anytime, skip any question; pass is a full answer" |
| Warm-up | 5 min | Open questions: baby's age, how the first weeks have gone, what "a good day" looks like right now. No app content yet. |
| Block A — Onboarding (think-aloud) | 10-12 min | Delivery details, feeding method, mental-health baseline. Watch for: sensitive-question sequencing, opt-out discoverability, time-to-complete (<5 min target), emotional load at the PHQ-2/GAD-2 baseline step |
| Block B — Daily check-in (think-aloud) | 10-12 min | Complete today's check-in from the participant's recovery profile. Watch for: question relevance ("does this feel like YOUR recovery?"), burden (<2 min), wording confusion, false-alarm perception |
| Block C — Escalation (stimulated) | 15-18 min | Present the 5+ days sleep-disruption + sadness scenario across 2-3 tone variants (pre-assigned rotation). **STAI-6 before the first scenario and after each.** Moderation probes from `ux-prototypes/escalation-test-stimuli.md`. Watch for: "is this an alarm or support?", action comprehension, panic indicators |
| Debrief | 5-8 min | SUS; SEQ per block; "what would you change first?"; anything we should never show a new mother? |
| Close | 2 min | Gift-card confirmation; share crisis resource sheet on screen + chat ([crisis-resource-sheet.md](./crisis-resource-sheet.md)); remind of the 30-day data-withdrawal window; thank you |

## 3. Probes (use sparingly, non-leading)

- "What are you thinking right now?" · "What did you expect would happen?" · "How would you feel if you received this at 3 AM?"
- Escalation-specific (from `ux-prototypes/escalation-test-stimuli.md` moderation probes): "What does this screen ask of you? What happens if you do nothing? Who sees this?"
- Never say: "Is this good?", "Don't you think…?", or clinical terms (diagnosis, score, risk level) unless the participant raises them.

## 4. Safety during the session

- Distress protocol: **STOP → ASSESS → SUPPORT → ESCALATE** — full detail `ux-testing/session-operations-guide.md` §4-5 and [safety-protocol-card.md](./safety-protocol-card.md)
- If any disclosure occurs: stay on the line, provide resources immediately, do not leave the participant alone; severity tier P0/P1/P2 determines follow-up SLAs (P0: stop session, 911 criteria, clinical backup ≤15 min, PI ≤1 h, IRB report ≤24 h)
- Escalation-scenario redesign threshold: >20% panic response at any layer = redesign before pilot (`research/anxiety-sensitivity-validation-protocol.md`)
- Baby may attend; sessions may pause/split for feeding or soothing — reschedule rather than compress

## 5. Note-capture

Use one note row per task in the `ux-testing/session-operations-guide.md` §6 template (Session ID, Participant ID `FW-WL-###`/`FW-MOM-###`, flow tested, key finding, critical issues, re-consent, recording choice). No PHI in notes beyond what consent covers; no screen-capture of the participant unless recording consented.

---

**Document Owner**: UX Designer
**Last Updated**: 2026-11-26 (v1.0, assembled in FIR-266)
**Related**: [irb-protocol.md](./irb-protocol.md), [submission-checklist.md](./submission-checklist.md), `ux-testing/session-operations-guide.md`, `ux-prototypes/escalation-test-stimuli.md`, `interview-guide-clinicians.md` (sibling instrument)
