# IRB Submission Checklist — FIR-174 User-Testing Study

**Version**: 1.0 (2026-11-26) · **Owner**: UX Designer · **Gate**: [FIR-69](/FIR/issues/FIR-69) determination + waitlist-channel amendment

> **Provenance note (2026-11-26):** Rebuilt in [FIR-266](/FIR/issues/FIR-266) per [README.md](./README.md). Reflects the filing set as specified by the FIR-174 plan (Section 2), the restored `ux-testing/` corpus, and the reconciliation with `IRB-SUBMISSION-COORDINATION.md`.

---

## 1. Filing-set assembly (upload order)

| # | Document | Source file | Status |
|---|----------|-------------|--------|
| 1 | Study protocol | `ux-research/irb-protocol.md` | [x] Draft assembled |
| 2 | Consent — moderated session (master) | `docs/consent-form-template.md` (canonical, copy frozen) | [x] Exists |
| 3 | Consent addendum — waitlist-recruited participants | `ux-testing/waitlist-recruitment-materials.md` §3 (canonical, copy frozen) | [x] Exists |
| 4 | Consent — clinician dashboard walkthrough | `ux-research/consent-forms/03-clinician-walkthrough-consent.md` (reconstructed draft) | [x] Draft assembled — IRB review required |
| 5 | Consent — unmoderated (Maze) study | `ux-research/consent-forms/04-unmoderated-maze-consent.md` (reconstructed draft) | [x] Draft assembled — IRB review required |
| 6 | Permission — de-identified data use & future contact (standalone page) | `ux-research/consent-forms/05-deidentified-data-use-permission.md` (reconstructed draft) | [x] Draft assembled — IRB review required |
| 7 | Screening instrument — self-serve (waitlist channel) | `ux-testing/waitlist-screening-screener.md` v1.5 | [x] Exists |
| 8 | Screening instrument — practice channel + live script (PHQ-2/GAD-2, item 9) | `research/recruitment-screener.md` + `ux-research/screening-script.md` | [x] Exists / draft assembled |
| 9 | Crisis resource sheet (participant-facing) | `ux-research/crisis-resource-sheet.md` | [x] Draft assembled |
| 10 | Safety protocol summary (async + live) | `ux-testing/waitlist-screening-screener.md` §4 + `ux-testing/session-operations-guide.md` §4-5 + `ux-research/safety-protocol-card.md` | [x] Exists / draft assembled |
| 11 | Recruitment materials (both channels) | `ux-research/recruitment-materials.md` + `ux-testing/waitlist-recruitment-materials.md` | [x] Draft assembled / exists |
| 12 | Interview guides (mothers, clinicians) | `ux-research/interview-guide-mothers.md`, `interview-guide-clinicians.md` | [x] Draft assembled |
| 13 | Unmoderated instruments (card sort; e-consent block) | `ux-research/card-sort-setup.md`, `consent-forms/04-...` §Maze | [x] Draft assembled |
| 14 | Info sheet (pre-screener) | `ux-testing/waitlist-recruitment-materials.md` §2.0 | [x] Exists |
| 15 | Anxiety-sensitivity sub-protocol | `research/anxiety-sensitivity-validation-protocol.md` | [x] Exists |

## 2. Waitlist-channel amendment (mandatory — file with the determination package)

Per `ux-testing/waitlist-recruitment-materials.md` §3 checklist:

- [ ] Add waitlist recruitment as **Channel B** (provider channel = Channel A) to the recruitment plan
- [ ] Attach the waitlist addendum to the master consent form (envelope document 2)
- [ ] Attach the self-serve screener as an instrument (item 7 above)
- [ ] Describe the **async safety protocol** (screener §4) — the section IRB reviewers scrutinize most for online recruitment
- [ ] Bereavement message (materials §5) reviewed by clinical advisor
- [x] Incentive confirmed against approved pilot budget ($75/session, $2,250 total — CEO, 2026-11-12)
- [ ] Data-flow diagram: waitlist CRM vs research store separation (screener §9)
- [ ] Open question from screener §10 item 6: confirm with PI that **async administration of PHQ-9 item 9** with the §4.3 phone-call-first SLA is acceptable — fallback if not: item 9 asked live at session start only (Q11a-only in-form)

## 3. Pre-submission internal checks

- [ ] Reconstructed consent drafts (items 4-6) reviewed by clinical advisor + legal (copy is otherwise frozen — these are the only new-copy surfaces)
- [ ] PI designation confirmed (CMO engagement memo lists CMO as PI for the licensing filing; this study's PI/coordinator designation to be confirmed at WCG engagement)
- [ ] IRB-of-record engagement active ([FIR-69](/FIR/issues/FIR-69)); portal account created (per `IRB-SUBMISSION-COORDINATION.md` §2 step 1 — same account, **separate study record**)
- [ ] Clinical backup on-call rota defined for all session days (session-ops §1.2)
- [ ] Data-flow diagram (waitlist CRM → research store) signed off by CTO ([FIR-261](/FIR/issues/FIR-261) export constraints apply)
- [ ] Confirm with CTO/CMO: **no research email routes through marketing automation** (open item, materials §6)

## 4. Explicitly NOT part of this filing

- De-identified **outcome-data licensing** exemption (45 CFR 46.104(d)(4)) — CMO-owned separate record per `IRB-SUBMISSION-COORDINATION.md`; onboarding consent language, HIPAA summary, BAA template, data dictionary belong to that filing.
- Marketing research (quiz, waitlist nurture) — FIR-249 product surface, not human-subjects research.

## 5. Status discrepancy to resolve with CMO

`IRB-SUBMISSION-COORDINATION.md` §4 says the WCG submission was "✅ Submitted Sep 30" with a determination expected Oct 21-Nov 10. [FIR-69](/FIR/issues/FIR-69) and the FIR-174 record (2026-11-26) treat the determination as **not in hand** (budget approved 2026-11-21; CMO engaging WCG). **Action (CMO)**: confirm actual submission state; the determination letter is the only authoritative artifact. Until it lands, the FIR-174 activation gate stays closed.

---

**Document Owner**: UX Designer
**Last Updated**: 2026-11-26 (v1.0, reconstructed in FIR-266)
**Related**: [irb-protocol.md](./irb-protocol.md), [README.md](./README.md), `ux-testing/waitlist-recruitment-materials.md` §3, [FIR-69](/FIR/issues/FIR-69)
