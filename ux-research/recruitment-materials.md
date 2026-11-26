# Recruitment Materials — Practice Channel + Cross-Channel Index

**Filing-set role**: recruitment instruments for the IRB package — flyers, outreach emails, screening survey, tracking sheets. Covers **Channel A (practice)** and indexes **Channel B (waitlist)**, which has its own canonical corpus.
**Status**: RECONSTRUCTED — practice-channel base survives (`docs/phase-1-recruitment-kit.md`, June 2026, 8-mother Phase 1) and is carried forward with the 30-mother pilot updates documented in the FIR-174 plan; participant-facing copy from the surviving kit is referenced, not rewritten (screening-survey wording is frozen instrument text).

> **Provenance note (2026-11-26):** Rebuilt in [FIR-266](/FIR/issues/FIR-266) per [README.md](./README.md). No surviving copy existed for a pilot-scale practice-channel recruitment package; this file reconciles the surviving Phase-1 kit with the decided pilot design (30 mothers, 2 channels, waitlist primary, $75).

---

## 0. Channel structure (decided 2026-11-12, CEO disposition on FIR-174)

| | Channel A — Practice | Channel B — Waitlist (PRIMARY) |
|---|---|---|
| Source | Partner OB-GYN practices share flyer with eligible patients | Public waitlist ([FIR-249](/FIR/issues/FIR-249)) consent-first invitation |
| Trust/eligibility | Provider-mediated introduction; self-report + live screen | Self-attestation; async screener + human confirmation call |
| Materials (canonical) | **This file** + `docs/phase-1-recruitment-kit.md` (base copy) + `research/recruitment-screener.md` (survey) | `ux-testing/waitlist-recruitment-materials.md` v1.5 + `ux-testing/waitlist-screening-screener.md` v1.5 |
| Participant IDs | FW-MOM-### | FW-WL-### |
| Role in pilot | Secondary channel + **clinician-side validation** (clinicians for dashboard walkthroughs come from practices; FIR-12) | Primary recruitment: batches of 150, cap 600, hard close at 36 scheduled |

Diversity floors (both channels pooled, from materials §1): C-section ≥8 · assisted ≥3 · formula/combo ≥10 · current MH treatment ≥5 · non-white ≥12 · income <$50k ≥4 · rural ≥4 · single/limited support ≥5. Balancing: ~50% at 0-6 weeks vs 7-12 weeks PP.

## 1. Flyer (Channel A — updated for the 30-mother pilot)

Reuse the surviving flyer layout in `docs/phase-1-recruitment-kit.md` (§Participant Flyer) with these field updates — **layout and tone unchanged**:

- Headline/subhead unchanged ("First-Time Moms: We Want Your Voice!")
- Eligibility box: first-time mothers · **baby 0-12 weeks old** · any delivery type · any feeding method
- Compensation: **$75 Amazon gift card** (paid whether or not you finish everything) · early app access
- Scan-to-apply QR → practice-channel screening survey (below); footer retains HIPAA-confidentiality line + research@firstweeks.app

## 2. Outreach email to practices (Channel A)

Base copy survives in `docs/phase-1-recruitment-kit.md` (§Email to OB-GYN Practices). Pilot updates for the send version:

- Study details line: "60-minute remote session · **$75** Amazon gift card · first-time mothers **0-12 weeks** postpartum · no medical advice given — purely UX feedback"
- Add clinician-dashboard ask: "Separately, we invite 2-3 clinicians for a 45-minute walkthrough of the clinician dashboard (free platform access during the pilot)."
- IRB posture line (required before any send): "Sessions are conducted under an IRB determination (WCG) — determination number and contact will be printed on the final flyer."

## 3. Screening survey (Channel A, self-serve + live follow-up)

**Instrument**: `research/recruitment-screener.md` (frozen wording — eligibility gates, stratification, mental-health question as quota dimension never disqualifier) + **live follow-up via the screening script** (`screening-script.md` §1-§2): verbal PHQ-2/GAD-2, conditional item-9, safety routing.

**Screener-safety note (mirrors Channel B posture)**: if the self-serve form is used for Channel A, the async safety protocol (`ux-testing/waitlist-screening-screener.md` §4) applies — unconditional crisis block on elevated scores, human follow-up SLAs. Do not run a practice-channel self-serve screener with PHQ items without that protocol; the live script exists precisely so a human is present for safety routing.

## 4. Tracking sheets

Column set survives in `docs/phase-1-recruitment-kit.md` (§Quotas to Track + `ux-testing/session-operations-guide.md` §4 session tracker). Pilot additions (both channels):

- `Channel` (practice / waitlist) · `Participant ID` (FW-MOM-### / FW-WL-###) · `Batch` (waitlist: 1..4)
- `PHQ-2` · `GAD-2` · `Item9` · `SafetyFlag` (none/elevated/critical) · `SafetyLogRef`
- Quota dashboard: the 8 diversity floors + weeks-PP split, refreshed per batch
- **Isolation rule**: research rows never join marketing/CRM tables; sheet lives in the research drive (access: researcher + PI)

## 5. Channel-B quick index (canonical — do not duplicate here)

| Artifact | Location |
|---|---|
| Info sheet (pre-screener) | `ux-testing/waitlist-recruitment-materials.md` §2.0 |
| Invite / reminder / ineligible / quota-full emails | §2.1-§2.4 |
| Safety follow-up (human-sent) | §2.5 |
| In-app invitation + delivery-status gate | §2.6-§2.7 |
| Selection/consent + scheduling confirmation; T-24h reminder | §2.8-§2.9 |
| Consent addendum | §3 (+ §3.3 identity-verification offer) |
| Funnel math, batching, diversity floors | §1 |
| Bereavement path | §5 |
| Self-serve screener + async safety protocol | `ux-testing/waitlist-screening-screener.md` (§4 governs safety SLAs) |

## 6. Sequencing (per plan §5, v3.1+)

T+0 = IRB determination in hand (both channels). Channel-B batches drive participant flow; Channel-A referrals and clinician walkthroughs schedule in parallel. Screening calls begin T+0; consent wave + scheduling T+3-T+7; moderated wave 1 (15 sessions) T+7-T+21; wave 2 (15) + clinician walkthroughs T+21-T+35.

---

**Document Owner**: UX Designer
**Last Updated**: 2026-11-26 (v1.0, reconstructed in FIR-266)
**Related**: [`docs/phase-1-recruitment-kit.md`](/docs/phase-1-recruitment-kit.md), [`ux-testing/waitlist-recruitment-materials.md`](/ux-testing/waitlist-recruitment-materials.md), [`screening-script.md`](./screening-script.md), [`../submission-checklist.md`](./submission-checklist.md)
