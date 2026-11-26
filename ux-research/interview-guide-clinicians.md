# Interview Guide — Clinicians (45-Minute Dashboard Walkthrough)

**Filing-set role**: moderator guide for the 3 clinician dashboard walkthroughs (45 min, remote, task-based).
**Status**: RECONSTRUCTED DRAFT — original lost in workspace reset; requires IRB review before use. Anchored to surviving instruments: interview questions from `docs/user-testing-plan.md` (Appendix C), Phase-2 clinician tasks + success metrics (same doc), dashboard design spec `design/clinician/wireframes.md` v2 (FIR-96) + `design/clinician/component-specs.md`.

> **Provenance note (2026-11-26):** Rebuilt in [FIR-266](/FIR/issues/FIR-266) per [README.md](./README.md). Persona: Dr. Sarah Okonkwo (design persona). All cases are synthetic — no real patient data.

---

## Session shape (45 min)

| Segment | Duration | Content |
|---|---|---|
| Welcome + consent re-confirm | 3 | Consent Form 3; recording choice; COI disclosure ("we built this tool") |
| Context interview | 10 | §1 questions |
| Task walkthrough | 22 | §2 tasks (synthetic cases) |
| Concerns & workflow fit | 7 | §3 |
| Close | 3 | Free-access details, thanks |

## §1 Context (from user-testing-plan Appendix C — verbatim where quoted)

1. "Tell me about your current postpartum follow-up process."
2. "What's the hardest part about identifying patients who need extra support?"
3. "How do you currently decide when to refer to mental health specialists?"
4. "How do you want to be notified about high-priority patients?" (probe: alert fatigue, 8pm-10pm chart-review window)

## §2 Tasks (synthetic cases; success metrics from user-testing-plan Phase 2)

| # | Task | Success metric |
|---|------|----------------|
| 1 | Log in, view dashboard | <30 sec |
| 2 | Identify highest-priority patient in the risk-sorted queue | 100% accuracy |
| 3 | Review a flagged escalation (5+ days sleep disruption + sadness pattern) with full patient context (delivery, feeding, weeks PP, MH history, trend) | Can state why the flag fired and judge it appropriate/not |
| 4 | Send a warm referral | <60 sec |
| 5 | Send a secure message to the patient | <45 sec |
| 6 | Mark patient as reviewed | <10 sec |
| 7 | Tune alert thresholds / configure digest batching | Finds both settings unaided |

Probes: "What information do you need at a glance to triage?" · "What would make you trust or distrust this flag?" · "What would a false alarm cost you?" · "How does this fit your workflow — what would you do differently?"

## §3 Concerns & workflow fit (Appendix C, verbatim)

- "What are your concerns about patient-facing escalation features?"
- "What's your ideal referral workflow?"
- "Would you use this in your practice? What would it take?"

Watch for: alert-fatigue reactions, trust in automated flags, liability framing, integration with EHR/billing reality.

## §4 Close

Platform access during pilot + co-authorship offer on outcomes paper; thanks. Notes into the same synthesis framework (`interview-synthesis-framework.md`, clinician section).

## Notes

- Sessions run on synthetic data only (HIPAA) — confirm staging dataset has no real PHI before the call
- Recordings (if consented) encrypted, 3-year retention, de-identified as "Clinician 1 of 3" in findings
- Design context: risk-tiered queue, 2-week rolling timeline, alert review surface, threshold config, digest — `design/clinician/wireframes.md`

---

**Document Owner**: UX Designer
**Last Updated**: 2026-11-26 (v1.0, reconstructed draft — IRB review required before use)
**Related**: [`docs/user-testing-plan.md` Appendix C + Phase 2](/docs/user-testing-plan.md), [`design/clinician/wireframes.md`](/design/clinician/wireframes.md), [`design/clinician/component-specs.md`](/design/clinician/component-specs.md), [`consent-forms/03-clinician-walkthrough-consent.md`](./consent-forms/03-clinician-walkthrough-consent.md)
