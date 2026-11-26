# ux-research/ — IRB Package & Research Operations Corpus

**Study**: Firstweeks 30-Mother Postpartum App Usability & Experience Pilot (FIR-174)
**Owner**: UX Designer (study coordinator) · **IRB of record**: WCG — determination pending ([FIR-69](/FIR/issues/FIR-69))
**Version**: 1.1 (2026-11-26 — recovered + reconciled; see provenance note)

> **Provenance note (2026-11-26, updated in FIR-266):** The `ux-research/` corpus was lost from the project repo in a workspace reset before any git commit. During recovery in [FIR-266](/FIR/issues/FIR-266) the **verbatim October 2026 originals were found intact in the surviving UX-designer agent-workspace copy** and restored; the filing documents (`irb-protocol.md`, `submission-checklist.md`, `consent-forms/`) were then **rebuilt to the current FIR-174 study design** (30-mother pilot, waitlist channel, async safety SLAs) because the October originals describe the superseded Phase 1-2 concept-validation design. Grounding for rebuilt content: the FIR-174 Execution Plan v3 (Sections 2-5), the surviving corpus (`docs/consent-form-template.md`, `docs/phase-1-recruitment-kit.md`, `docs/user-testing-plan.md`, `research/*`), and the restored `ux-testing/` v1.5/v2.1 set (commit fbf8a80), which encodes the decided safety protocols and participant-facing copy. The full October originals are preserved verbatim in [`archive/original-corpus-oct2026/`](./archive/README.md). **If a conflict with a lost original is ever found, the original governs** — except that the filing set must describe the study actually being run (current protocol governs filing). **Consent copy is frozen pending IRB** — surviving canonical forms were not edited; reconstructed drafts are marked as such and require IRB review before field use.

---

## What this directory is

The **filing set and research-operations package** for the FIR-174 user-testing study. It is distinct from:

- `ux-testing/` — the **waitlist-channel** participant-facing corpus (screener instrument, recruitment emails, DocuSign/scheduling kit, session ops). Canonical for that channel; this package references it rather than duplicating it.
- `IRB-SUBMISSION-COORDINATION.md` + `marketing/institutional/irb-strategy-memo.md` — the **CMO's separate WCG filing** for the de-identified outcome-data licensing exemption (45 CFR 46.104(d)(4), secondary use of de-identified app data). That filing does **not** cover interactive usability sessions. See reconciliation below.

## Package index

| # | File | Role |
|---|------|------|
| 1 | [irb-protocol.md](./irb-protocol.md) | Study protocol — the core filing document (rebuilt to current study design) |
| 2 | [consent-forms/](./consent-forms/) | Consent set (5 forms): 2 canonical references + 3 reconstructed drafts |
| 3 | [submission-checklist.md](./submission-checklist.md) | IRB submission checklist — filing-set assembly + waitlist-channel amendment (rebuilt) |
| 4 | [crisis-resource-sheet.md](./crisis-resource-sheet.md) | Participant-facing crisis/support resource sheet (given to every participant) — recovered original |
| 5 | [screening-script.md](./screening-script.md) | **Live** (human-administered) screening script — PHQ-2/GAD-2 verbal administration + item-9 protocol — recovered original (June practice-channel 15-min script; the Channel-B 5-min confirmation call uses the eligibility + safety subset, async questions come from `ux-testing/waitlist-screening-screener.md`) |
| 6 | [safety-protocol-card.md](./safety-protocol-card.md) | Printable internal moderator safety card (immediate safety protocol, 988/PSI routing, PI ≤1 h, IRB report ≤24 h) — recovered original; session-day tiers per `ux-testing/session-operations-guide.md` §4-5 |
| 7 | [recruitment-materials.md](./recruitment-materials.md) | Practice-channel recruitment package (flyers, outreach, tracking sheets) — recovered original; waitlist-channel copy is canonical in `ux-testing/waitlist-recruitment-materials.md` |
| 8 | [interview-guide-moms.md](./interview-guide-moms.md) | 60-min semi-structured session guide — mothers (recovered Phase 1 instrument; the moderated session flow is governed by `ux-testing/session-operations-guide.md` §3 and protocol §5) |
| 9 | [interview-guide-clinicians.md](./interview-guide-clinicians.md) | 45-min clinician guide (recovered Phase 1 instrument; dashboard-walkthrough task scenarios in `docs/user-testing-plan.md`, Appendix C) |
| 10 | [card-sort-setup.md](./card-sort-setup.md) | Card sort for daily check-in question relevance (feeds dynamic-questions tuning) — recovered original |
| 11 | [interview-synthesis-framework.md](./interview-synthesis-framework.md) | Note templates, codebook, affinity process for the pilot — recovered original |
| 12 | [phase1-execution-summary.md](./phase1-execution-summary.md) | Phase 1 (June 2026, 8 mothers) record — recovered original (framing predates execution; findings are folded into `research/anxiety-sensitivity-validation-protocol.md` and the escalation tone variants) |

Plus [`archive/original-corpus-oct2026/`](./archive/README.md): the verbatim October originals superseded by the rebuilt filing documents (old protocol, 6-form consent set, old checklists, and research-ops planning artifacts: personas, research plan, competitive audit, diary study, escalation preference test, card-sort questions, CEO update template).

## Reconciliation with the CMO's WCG filing

| | FIR-174 user-testing study (this package) | De-identified data licensing (CMO filing) |
|---|---|---|
| Question asked of IRB | May we run interactive usability research with postpartum mothers and clinicians? | Is secondary research on de-identified app outcome data exempt? |
| Involvement | Direct interaction with human participants | None — de-identified data only |
| Governing docs | This directory + `ux-testing/` instruments | `marketing/institutional/irb-strategy-memo.md`, HIPAA summary, BAA template, data dictionary |
| Regulatory frame | Minimal-risk social/behavioral research; anticipated exemption 45 CFR 46.104(d)(2) (interviews/surveys) or expedited — final categorization is the IRB's call | Exempt determination 45 CFR 46.104(d)(4) |
| Status | **Pending** — file after/with [FIR-69](/FIR/issues/FIR-69); waitlist channel requires the amendment checklist in `ux-testing/waitlist-recruitment-materials.md` §3 | Memo says "submitted Sep 30, determination expected Oct 21–Nov 10" — **discrepancy**: [FIR-69](/FIR/issues/FIR-69) (authoritative, 2026-11-26) shows the determination **not yet in hand** (budget approved 2026-11-21, CMO engaging WCG). Flagged to CMO/CEO in FIR-266 |

**Flag for CMO/CEO**: `IRB-SUBMISSION-COORDINATION.md` §4 marks the WCG submission as "✅ Submitted — Sep 30" while FIR-69 and the FIR-174 record treat the determination as still pending. One of the two is stale; the determination letter itself is the only authoritative artifact. Until it is in hand, the activation gate for FIR-174 stays closed.

## Reading order for a reviewer

1. This README → 2. `irb-protocol.md` → 3. `consent-forms/` → 4. `submission-checklist.md` → 5. instruments (`ux-testing/waitlist-screening-screener.md`, `research/recruitment-screener.md`, `screening-script.md`) → 6. safety package (`safety-protocol-card.md`, `crisis-resource-sheet.md`, `ux-testing/session-operations-guide.md` §4-5, `ux-testing/waitlist-screening-screener.md` §4).

---

**Document Owner**: UX Designer
**Last Updated**: 2026-11-26 (v1.1 — originals recovered + filing set reconciled in FIR-266)
**Related**: [FIR-174](/FIR/issues/FIR-174) (Execution Plan v3.3), [FIR-69](/FIR/issues/FIR-69), `ux-testing/` (waitlist channel), `research/` (July discovery corpus), [FIR-266](/FIR/issues/FIR-266) (recovery record)
