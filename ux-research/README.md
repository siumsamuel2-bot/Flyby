# ux-research/ — IRB Package & Research Operations Corpus

**Study**: Firstweeks 30-Mother Postpartum App Usability & Experience Pilot (FIR-174)
**Owner**: UX Designer (study coordinator) · **IRB of record**: WCG — determination pending ([FIR-69](/FIR/issues/FIR-69))
**Version**: 1.2 (2026-11-26 — recovered + reconciled; see provenance note)

> **Provenance note (2026-11-26, final):** The `ux-research/` corpus was lost from the project repo in a workspace reset before any git commit. Recovery in [FIR-266](/FIR/issues/FIR-266) proceeded on two complementary tracks, merged here:
>
> 1. **Recovered originals (October 2026)** — the verbatim October corpus survived in the UX-designer agent workspace. The still-accurate June Phase 1 discovery guide (`interview-guide-moms.md`) is retained at top level; **all other October originals are preserved verbatim in [`archive/original-corpus-oct2026/`](./archive/README.md)** (they describe the superseded Phase 1-2 concept-validation design).
> 2. **Rebuilt filing set + instruments (current study)** — the filing documents (`irb-protocol.md`, `submission-checklist.md`, `consent-forms/`) and the study instruments (`crisis-resource-sheet.md`, `screening-script.md`, `safety-protocol-card.md`, `recruitment-materials.md`, `interview-guide-clinicians.md`, `interview-guide-mothers.md`, `card-sort-setup.md`, `interview-synthesis-framework.md`, `phase1-execution-summary.md`) were assembled 2026-11-26 to the current FIR-174 design (30-mother pilot, waitlist channel, async safety SLAs), grounded in the FIR-174 Execution Plan v3, the surviving corpus (`docs/consent-form-template.md`, `docs/phase-1-recruitment-kit.md`, `docs/user-testing-plan.md`, `research/*`), and the restored `ux-testing/` v1.5/v2.1 set (commit fbf8a80). Each rebuilt file carries its own provenance note; reconstructed drafts are marked as such and require IRB review before field use.
>
> **Consent copy is frozen pending IRB** — surviving canonical forms were not edited; rebuilt consent files 1-2 are references to the canonical sources, not rewrites. Where a recovered original conflicts with the current filing set, the current filing set governs for filing purposes (it describes the study actually being run); the originals govern as the historical record.

---

## What this directory is

The **filing set and research-operations package** for the FIR-174 user-testing study. It is distinct from:

- `ux-testing/` — the **waitlist-channel** participant-facing corpus (screener instrument, recruitment emails, DocuSign/scheduling kit, session ops). Canonical for that channel; this package references it rather than duplicating it.
- `IRB-SUBMISSION-COORDINATION.md` + `marketing/institutional/irb-strategy-memo.md` — the **CMO's separate WCG filing** for the de-identified outcome-data licensing exemption (45 CFR 46.104(d)(4), secondary use of de-identified app data). That filing does **not** cover interactive usability sessions. See reconciliation below.

## Package index

| # | File | Role | Origin |
|---|------|------|--------|
| 1 | [irb-protocol.md](./irb-protocol.md) | Study protocol — the core filing document (30-mother pilot, clinician walkthroughs, Maze blocks, longitudinal layer) | Rebuilt 2026-11-26 |
| 2 | [consent-forms/](./consent-forms/) | Consent set (5 instruments): 2 canonical references + 3 reconstructed drafts | Rebuilt 2026-11-26 |
| 3 | [submission-checklist.md](./submission-checklist.md) | IRB submission checklist — filing-set assembly (upload order) + waitlist-channel amendment | Rebuilt 2026-11-26 |
| 4 | [crisis-resource-sheet.md](./crisis-resource-sheet.md) | Participant-facing crisis/support resource sheet (given to every participant; matches the screener §4.1 crisis block verbatim) | Rebuilt 2026-11-26 |
| 5 | [screening-script.md](./screening-script.md) | **Live** (human-administered) screening & confirmation-call script — verbal PHQ-2/GAD-2, item-9 protocol, 5-min confirmation call (both channels) | Rebuilt 2026-11-26 |
| 6 | [safety-protocol-card.md](./safety-protocol-card.md) | Printable moderator safety card — immediate safety protocol, resources, session checklist (consistent with `ux-testing/session-operations-guide.md` v2.1 §4-5) | Rebuilt 2026-11-26 |
| 7 | [recruitment-materials.md](./recruitment-materials.md) | Practice-channel (Channel A) recruitment package + cross-channel index; waitlist-channel copy is canonical in `ux-testing/waitlist-recruitment-materials.md` | Rebuilt 2026-11-26 |
| 8 | [interview-guide-mothers.md](./interview-guide-mothers.md) | 60-min moderated usability session guide — mothers (flows 1-3 moderated, STAI-6 escalation probes, verbal re-consent) | Rebuilt 2026-11-26 |
| 9 | [interview-guide-clinicians.md](./interview-guide-clinicians.md) | 45-min clinician dashboard walkthrough guide (task-based, synthetic cases; questions from `docs/user-testing-plan.md` Appendix C) | Rebuilt 2026-11-26 |
| 10 | [interview-guide-moms.md](./interview-guide-moms.md) | 60-min semi-structured guide — mothers (recovered Phase 1 discovery instrument, June 2026; historical) | Recovered original |
| 11 | [card-sort-setup.md](./card-sort-setup.md) | Card sort for daily check-in question relevance (feeds dynamic-questions tuning; runs as Maze block) | Rebuilt 2026-11-26 |
| 12 | [interview-synthesis-framework.md](./interview-synthesis-framework.md) | Pilot synthesis apparatus — note templates, codebook, affinity process, two-wave cadence, safety-event lens | Rebuilt 2026-11-26 |
| 13 | [phase1-execution-summary.md](./phase1-execution-summary.md) | Phase 1 (June 2026, 8 mothers) record — facts-only reconstruction from surviving docs; no participant data claimed recovered | Rebuilt 2026-11-26 |
| — | [archive/original-corpus-oct2026/](./archive/README.md) | Verbatim October 2026 originals — superseded filing docs, all superseded instruments, and Phase 1-2 research-ops planning artifacts | Recovered |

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
**Last Updated**: 2026-11-26 (v1.2 — final merged state: recovered originals archived, filing set + instruments rebuilt to current study design, FIR-266)
**Related**: [FIR-174](/FIR/issues/FIR-174) (Execution Plan v3.3), [FIR-69](/FIR/issues/FIR-69), `ux-testing/` (waitlist channel), `research/` (July discovery corpus), [FIR-266](/FIR/issues/FIR-266) (recovery record)
