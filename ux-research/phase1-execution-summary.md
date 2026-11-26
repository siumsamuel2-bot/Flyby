# Phase 1 Execution Summary — Concept Validation (June 2026)

**Filing-set role**: brief record of the completed Phase 1 concept-validation study, included in the IRB package so reviewers see the study's lineage and what was already validated.
**Status**: RECONSTRUCTED — assembled strictly from surviving documented facts; **no participant data was reconstructed**. Raw Phase-1 data (recordings, notes, per-participant sheets) was lost in the workspace reset and is NOT claimed as recovered.

> **Provenance note (2026-11-26):** Rebuilt in [FIR-266](/FIR/issues/FIR-266) per [README.md](./README.md). Facts below come from `docs/user-testing-plan.md` (Phase 1 section), `docs/phase-1-recruitment-kit.md` (design of the study), `docs/ux-status-report.md` / `docs/UX_CEO_REPORT_2026-07-13.md` (July status records), and the FIR-174 plan. Anything not documented is marked unknown.

---

## Study facts (documented)

| Field | Value | Source |
|---|---|---|
| Phase | 1 — Concept validation | user-testing-plan §Testing Phases |
| When | June 2026 (materials dated Jun 5, 2026) | phase-1-recruitment-kit header |
| Participants | 8 first-time mothers, 0-6 months postpartum | user-testing-plan |
| Method | Remote moderated sessions on wireframe prototypes | user-testing-plan |
| Instrument design | Screening survey (10 Q), Instagram/forum/practice outreach, scheduling + reminder templates | phase-1-recruitment-kit |
| Incentive used | $75 Amazon gift card (consent + copy) | consent-form-template, phase-1-recruitment-kit |
| Interview design | Semi-structured, 17-question discovery guide (45 min), moderator notes template, post-interview checklist | research/interview-guide.md (FIR-81) |
| Quota plan | 50% 0-8 wks / 50% 8-24 wks; 50% BF; 50% C-section; 25% prior MH history; ≥4 states | phase-1-recruitment-kit |
| Outcome | "All escalation UX patterns validated for anxiety sensitivity. Research materials transferred to `research/`. Findings incorporated into wireframe iterations." | user-testing-plan §Phase 1 Outcome |

## What Phase 1 established (per surviving records)

1. **Anxiety-sensitive escalation patterns validated** — the core UX risk de-risked at concept level; patterns carried into the escalation design spec (`design/escalation-flows/anxiety-sensitive-escalation-spec.md`) and FIR-9's implementation QA.
2. **Discovery corpus created** — interview guide, screener, synthesis + findings templates now in `research/`, reused and adapted for the pilot.
3. **Wireframe iteration input** — Phase-1 findings fed the wireframe iterations that became the implemented flows (`docs/wireframes-*.md`, FIR-6/FIR-14 lineage).

## Gaps and unknowns (do not paper over)

- **Raw data lost**: per-participant sheets, recordings, and the Phase-1 findings report did not survive the workspace resets; only the summary statements above are documented. The Phase-1 summary should therefore be cited at the level of "validated / informed" — never with statistics.
- **Incentive discrepancy noted historically**: docs circulated $50/$75/$100 across artifacts until the CEO set **$75/session** on 2026-11-12 (FIR-174 comment record). Resolved; do not re-litigate in filings.
- Phase-1 was 0-**6 months** window with 8 participants; the pilot is 0-**12 weeks** with 30 — eligibility language differs across surviving docs (see consent-forms/01 filing note).

## Relevance to the pilot filing

- Demonstrates iterative research practice and an existing consent/safety posture (crisis resources, MHFA-trained moderation) prior to the pilot
- Justifies the escalation-scenario methodology (STAI-6, tone variants) already validated at concept level
- Documents the lineage: Phase 1 (concept, wireframes) → design system + escalation spec (FIR-8/FIR-85-89) → implementation (FIR-126/FIR-228/FIR-236) → **this pilot**

---

**Document Owner**: UX Designer
**Last Updated**: 2026-11-26 (v1.0, reconstructed in FIR-266)
**Related**: [`docs/user-testing-plan.md`](/docs/user-testing-plan.md), [`docs/phase-1-recruitment-kit.md`](/docs/phase-1-recruitment-kit.md), [`research/interview-guide.md`](/research/interview-guide.md), [`design/escalation-flows/anxiety-sensitive-escalation-spec.md`](/design/escalation-flows/anxiety-sensitive-escalation-spec.md)
