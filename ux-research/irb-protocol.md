# IRB Protocol — Firstweeks Postpartum App Usability & Experience Study

**Study Title**: Firstweeks Postpartum App Usability & Experience Study — 30-Mother Pilot and Clinician Dashboard Walkthroughs
**Principal Investigator (study coordinator)**: UX Designer, Firstweeks Health · research@firstweeks.app
**Clinical advisor**: [Named on engagement] · **IRB of record**: WCG (engagement pending [FIR-69](/FIR/issues/FIR-69))
**Version**: 1.0 (2026-11-26) · **Status**: Filing draft — assembled in [FIR-266](/FIR/issues/FIR-266); final categorization is the IRB's call

> **Provenance note (2026-11-26):** Rebuilt in FIR-266 per the provenance note in [README.md](./README.md). Content is grounded in the FIR-174 Execution Plan v3 (Sections 2-5), the restored `ux-testing/` v1.5/v2.1 corpus, `docs/consent-form-template.md`, `docs/user-testing-plan.md`, and `research/anxiety-sensitivity-validation-protocol.md`.

---

## 1. Background and Purpose

Firstweeks is a postpartum recovery support app for first-time mothers (daily check-ins, escalation when a concerning pattern persists, warm referrals to screened providers, clinician dashboard). Phase 1 concept validation (8 mothers, June 2026) validated escalation UX patterns for anxiety sensitivity. This study validates the **implemented product** — onboarding, daily check-ins, escalation, provider directory, clinician dashboard, and crisis reachability (3 AM Mode) — with the target population before launch.

**Research questions**
1. Can first-time mothers 0-12 weeks postpartum complete onboarding, daily check-in, and escalation flows without confusion, false alarm, or increased anxiety?
2. Does the escalation pattern (5+ days of combined sleep disruption and sadness) read as supportive rather than alarming, across tone variants?
3. Do clinicians correctly triage flagged escalations and act within the dashboard in under 60 seconds for a warm referral?
4. Are crisis resources reachable under distress (one-handed, dark-adapted, 3 AM context)?

## 2. Design Overview

| Component | N | Format | Duration |
|---|---|---|---|
| Moderated usability sessions (mothers) | 30 | Remote video/phone, think-aloud, semi-structured | 60 min |
| Clinician dashboard walkthroughs | 3 | Remote video, task-based | 45 min |
| Unmoderated blocks (Maze) | ≤60 panel members from the same recruited cohort | Self-serve task flows (provider directory, clinician dashboard tasks, 3 AM Mode) + card sort | 10-15 min |
| Longitudinal layer | 30 | Daily check-in data in staging app during study week + exit interview | 1-2 weeks |

Sessions cover flows 1-3 (onboarding, daily check-in, escalation) moderated — anxiety-sensitive population, human present; flows 4-6 run unmoderated via Maze. Escalation-scenario testing follows `research/anxiety-sensitivity-validation-protocol.md` (STAI-6 pre/post per escalation scenario; optional crisis scenario; >20% panic response at any layer = redesign before pilot).

**Timeline**: T+0 = IRB determination in hand (both channels). Sessions begin within ~3 days of T+0; full study completes in ~6 weeks; two moderated waves of 15 with weekly synthesis between (per Execution Plan §5).

## 3. Population

**Inclusion**: first-time mothers; baby 0-12 weeks postpartum; age 18-45; smartphone owner; conversational English (Spanish translation pending quota need).
**Exclusion**: none based on mental health status, delivery type, or feeding method — these are **quota and routing dimensions, never disqualifiers** (elevated PHQ-2/GAD-2 never excludes; item-9 disclosure routes to care-first support, not rejection).
**Vulnerability mitigation**: population is recently postpartum (fatigue, hormonal shifts, elevated baseline anxiety). All scripts use plain, non-clinical language; "pass" is always an acceptable answer; baby may attend and sessions may pause/split for feeding or soothing.

**Quotas / diversity floors** (30 enrolled): C-section ≥8, assisted delivery ≥3, formula/combo feeding ≥10, current MH treatment ≥5, non-white ≥12, household income <$50k ≥4, rural ≥4, single/limited support ≥5. Balancing within 50% at 0-6 weeks vs 7-12 weeks.

## 4. Recruitment

- **Channel A — provider-mediated (practice)**: partner OB-GYN practices share the study flyer; screening via `research/recruitment-screener.md` + live screening call (this package). Participant IDs `FW-MOM-###`.
- **Channel B — public waitlist (primary per CEO decision 2026-11-12)**: consent-first invitation to waitlist members; self-serve screener `ux-testing/waitlist-screening-screener.md` v1.5 with async safety protocol §4; **5-minute human confirmation call before scheduling** (script: this package, `screening-script.md`). Participant IDs `FW-WL-###`. Batches of 150, cap 600, hard close at 36 scheduled; diversity top-up invites per `ux-testing/waitlist-recruitment-materials.md` §1-2.
- **Clinicians**: 3 OB-GYNs from pilot practices via practice coordinator; incentive = free platform access during pilot.

All recruitment is gated: **no invitation, consent, or session before the IRB determination covers both channels** (waitlist-channel amendment checklist: `ux-testing/waitlist-recruitment-materials.md` §3).

## 5. Procedures

1. **Screening** (5 min self-serve screener, then live confirmation call for both channels): eligibility, delivery recency, feeding, PHQ-2/GAD-2, PHQ-9 item 9 when triggered — exact scripts in `screening-script.md` (live) and `ux-testing/waitlist-screening-screener.md` (async). Safety routing per §7.
2. **Consent**: DocuSign envelope before scheduling — master consent (`docs/consent-form-template.md`) + channel-specific document 2 (waitlist addendum for Channel B). Verbal re-consent at session start before recording begins, with decline-recording fallback (unrecorded, notes only, compensation unchanged) — `ux-testing/session-operations-guide.md` §1.1. Unmoderated participants complete e-consent as the first Maze block.
3. **Session** (60 min): welcome + verbal re-consent (5) → warm-up (5) → task scenarios with think-aloud (30-40) → debrief (5-10) → close: gift card confirmation + crisis resource card share (2). Escalation scenarios use the 4 tone variants + moderation probes; STAI-6 administered pre/post.
4. **Unmoderated**: Maze 10-block programming spec; card sort for check-in question relevance (`card-sort-setup.md`); e-consent first; resources block persistent in footer.
5. **Data collected**: session recordings (only if consented; encrypted drive, 3-year retention), moderator notes, task metrics (success, time, errors), SUS + SEQ per task, STAI-6 change scores, in-app analytics events in staging (no PHI in analytics).

## 6. Risks and Mitigations

| Risk | Likelihood | Mitigation |
|---|---|---|
| Emotional distress from mental-health or recovery questions | Medium | Non-clinical language; skip/stop always available; distress protocol (§7); crisis resources shared at close of every session; moderator MHFA-trained |
| Escalation stimuli misread as clinical alarm | Medium | Tone variants pre-validated in Phase 1; "this is not a diagnosis" framing; STAI-6 monitoring with redesign threshold |
| Privacy/confidentiality breach | Low | Encrypted storage, participant IDs, research store separated from marketing CRM, no PHI in analytics, access limited to research team |
| Self-harm disclosure during screener or session | Low-Medium | Routing + SLAs (§7); mandated-reporter language in consent; clinical backup on-call per session day |
| Loss disclosure (bereavement) in waitlist channel | Low | Bereavement path: immediate suppression + one compassionate human-sent message, never automated (`ux-testing/waitlist-recruitment-materials.md` §5) |

**Benefits**: no direct clinical benefit promised. Participants receive $75 (paid regardless of completion), early app access, and the contribution of shaping postpartum tools. Societal benefit: safer postpartum digital health design.

## 7. Safety Protocol (summary — full detail in referenced instruments)

**Async (self-serve screener, no human present)** — `ux-testing/waitlist-screening-screener.md` §4:
- Crisis block renders automatically and unconditionally whenever PHQ-2/GAD-2 ≥ 3 (regardless of Q11a answer), on any item-9 response > 0, and on any free-text distress; also in every close screen.
- Elevated PHQ-2/GAD-2 (item-9 = 0): PI notified ≤ 1 hour; human reads responses ≤ 24 hours; human-sent safety follow-up email ≤ 24 hours of read (never automated); participant remains eligible.
- Item-9 > 0 or free-text self-harm disclosure: **phone call first, never email alone** — PI notified ≤ 15 min (SMS+email); call attempt ≤ 1 hour (8am-9pm local); study status paused (never auto-rejected); if imminent risk: 911 assessment, clinical backup ≤ 15 min, PI ≤ 1 hour, IRB report ≤ 24 hours.

**Live (sessions and confirmation calls)** — `safety-protocol-card.md` + `ux-testing/session-operations-guide.md` §4-5:
- Distress protocol: STOP → ASSESS → SUPPORT → ESCALATE. Do not leave participant alone; stay on call until stable; document; follow-up with resources ≤ 24 hours.
- Severity tiers: **P0** crisis (imminent risk — stop session, 911 criteria, clinical backup ≤ 15 min, PI ≤ 1 hour, IRB report ≤ 24 h) · **P1** acute distress (same-day follow-up, PI informed, safety log) · **P2** discomfort (debrief + check-in, resources re-shared, session memo).
- Study-coordinator contact within 1 hour for any session incident; safety event log row for every flagged event.

## 8. Confidentiality and Data Handling

- De-identified participant IDs (`FW-WL-###` / `FW-MOM-###`); recordings named `FIR174_P[ID]_[date]`, encrypted drive, access = researcher + PI only.
- Research data stored separately from waitlist/marketing CRM (schema-level separation); no marketing tags on any research surface; screener responses never enter product analytics.
- Retention: raw research data 3 years post-study, then securely destroyed (matches consent form).
- HIPAA: study collects PHI-adjacent content (postpartum mental-health screens) only for safety routing and research record; consent discloses this; no PHI shared with third parties; recordings used for transcripts only.

## 9. Voluntary Participation and Withdrawal

Participation voluntary; skip any question, pause/stop any session, withdraw any time without penalty and with compensation intact ($75 paid even on withdrawal). Waitlist/marketing status never affected by research participation decisions (separate opt-outs). Participants may withdraw data within 30 days post-session (info sheet §2.0). Withdrawal removes future data from the pipeline; completed aggregate analyses are not retroactively edited (consent §De-Identified Data Use).

## 10. Regulatory Determination Sought

This study involves direct interaction with human participants (interviews, usability tasks, standardized screening instruments). Anticipated posture: **minimal-risk social/behavioral research**; if the IRB agrees the interaction is limited to interviews, surveys, and observation without intervention beyond minimal risk, exemption under **45 CFR 46.104(d)(2)** may apply; given the mental-health screening content and recruited postpartum population, the study team will accept **expedited review** if the IRB prefers. We are not filing under 46.104(d)(4) — that category applies to the separate de-identified-data licensing determination (CMO-owned, see README reconciliation). Final categorization is the IRB's determination.

**Instruments filed with this protocol**: see [submission-checklist.md](./submission-checklist.md).

---

**Document Owner**: UX Designer
**Last Updated**: 2026-11-26 (v1.0, reconstructed in FIR-266)
**Related**: `consent-forms/`, `screening-script.md`, `safety-protocol-card.md`, `submission-checklist.md`, `ux-testing/*`, `research/anxiety-sensitivity-validation-protocol.md`
