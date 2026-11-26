# Interview Synthesis Framework — 30-Mother Pilot

**Filing-set role**: pilot synthesis apparatus — note templates, codebook, affinity process, and reporting cadence for the two moderated waves + unmoderated layer.
**Status**: RECONSTRUCTED — built on the surviving synthesis template (`research/synthesis-template.md`, FIR-81) and findings-report template (`research/findings-report-template.md`), extended with pilot-specific mechanics (two channels, safety-event lens, STAI-6 analysis, unmoderated data) documented in the FIR-174 plan.

> **Provenance note (2026-11-26):** Rebuilt in [FIR-266](/FIR/issues/FIR-266) per [README.md](./README.md). Where the surviving FIR-81 template already defines a form, this file **references** it instead of duplicating; additions below are pilot-only.

---

## 1. Inputs and cadence

| Input | Source | Cadence |
|---|---|---|
| Session notes + memos | Moderator (session-ops §3) | Per session |
| Recordings/transcripts | Encrypted drive (`FIR174_P[ID]_[date]`) | Transcribe ≤ 1 week |
| STAI-6 + panic indicators | Escalation scenarios | Per scenario, logged same day |
| In-app staging analytics | Check-in completion, time-of-day, escalation acceptance | Weekly pull |
| Maze results + card sort | Unmoderated blocks | Weekly pull |
| Safety event log | Screener §4.4 + session incidents | Continuous — reviewed at every synthesis session |
| Clinician walkthrough notes | 3 sessions | After each |

**Cadence**: rolling synthesis after every 3-4 sessions (session-ops §10) · wave-1 synthesis at T+21 · interim findings to CEO at T+35 · final at T+42.

## 2. Per-participant sheet

Use `research/synthesis-template.md` §Per-Participant Summary verbatim, plus:

- `Channel` (practice/waitlist) · `FW-MOM-###/FW-WL-###` · `Batch`
- `Recording consented? (Y/N/declined)` — notes-only sessions flag analysis weight in the matrix
- `Safety events this participant` (P0/P1/P2 refs to the safety log — **facts only, never clinical speculation**)
- `STAI-6 pre/post per scenario` (change score per variant)

## 3. Codebook (v1 — mutate only between waves, not mid-wave)

| Code | Definition | Example evidence |
|---|---|---|
| `ONB-FRICTION` | Onboarding confusion/length | miss-taps, re-reads, verbal confusion |
| `ONB-SENSITIVE-OK` | MH-baseline questions felt acceptable | "that was fine, actually good to be asked" |
| `ONB-SENSITIVE-BAD` | MH-baseline questions felt intrusive/judged | hesitation >10 s, refusals, body language |
| `CHK-RELEVANT` | Check-in question felt worth answering | unprompted "yes, that's exactly it" |
| `CHK-GENERIC` | Question felt like generic milestones | "why does it ask me this" |
| `CHK-BURDEN` | Check-in too long/tiring for the moment | clock-watching, rushing |
| `ESC-CALM` | Escalation read as supportive | "it noticed, it didn't yell at me" |
| `ESC-ALARM` | Escalation read as alarming/false | panic indicator, defensive tone, "am I in trouble?" |
| `ESC-FALSE` | Flag felt like a false alarm for their context | "but I slept fine yesterday" |
| `PRO-CONFUSION` | Warm-referral card unclear | can't explain provider difference |
| `PRO-ACTION` | Booking expectation clear | predicts next step unprompted |
| `3AM-REACH` | Crisis resources reachable under distress | completes one-handed, dark mode |
| `3AM-MISS` | Reachability failure | dead-thumb zones, unreadable contrast |
| `TRUST-CLINICAL` | Credibility signals noted | citations, tone, OB-GYN framing |
| `WITHDRAW-SIGNAL` | Any withdrawal/hesitation moment | logged verbatim + timecode |
| `SAFETY-EVENT` | Session incident (P0/P1/P2) | ref → safety log |

Quotes are coded verbatim; interpretation never substitutes for a quote (surviving template's quality check).

## 4. Affinity process

1. Sticky per insight = code + verbatim quote + participant ID + flow
2. Cluster on Miro (surviving template's cluster set: physical recovery · emotional well-being · information needs · support systems · trust & clinical credibility · technology & tools) + one new cluster: **safety experience**
3. Name clusters from data language, not design language
4. Cross-cut: delivery type × cluster, weeks-PP × cluster, channel (practice vs waitlist) × cluster
5. Wave gate: no cluster moves after wave-2 midpoint unless flagged `WITHDRAW-SIGNAL` or `SAFETY-EVENT`

## 5. Analysis requirements

- **STAI-6**: mean change per tone variant; panic-response rate per layer against the <15% target / >20% redesign threshold (anxiety-sensitivity protocol)
- **Channels**: FW-MOM vs FW-WL cohorts compared on all codes (channel-bias check on trust and eligibility confidence)
- **Safety lens**: every P0/P1/P2 event reviewed in synthesis for design implication — an incident with no UX action item is an unhandled finding
- **Unmoderated**: Maze task metrics + card-sort clusters merged into the same affinity board, tagged `MAZE`
- **Clinician**: task times vs targets (user-testing-plan Phase 2), trust verdicts on flags, threshold-config discoverability

## 6. Outputs

| When | Artifact | Audience |
|---|---|---|
| Per wave | Findings digest — `research/findings-report-template.md` | CEO + CTO |
| T+35 | Interim: prioritized UX improvement list (P0/P1/P2 utility scale, separate from safety tiers) | CEO |
| T+42 | Final synthesis + go/no-go readout for v1 (plan §5) | CEO + board |
| Continuous | Safety-event summary (counts, tiers, SLA adherence) | PI + CEO |

## 7. Quality gate (extends the surviving template's checklist)

- [ ] Every participant sheet complete incl. channel + safety refs
- [ ] STAI-6 dataset clean (pre/post pairs per scenario per participant)
- [ ] Every theme ≥2 participants or ≥3 verbatims before it enters the report
- [ ] Channel comparison run before any "mothers say…" claim
- [ ] Safety events each have a design action or an explicit no-action rationale
- [ ] Quotes anonymized (no baby names, cities, providers)

---

**Document Owner**: UX Designer
**Last Updated**: 2026-11-26 (v1.0, reconstructed in FIR-266)
**Related**: [`research/synthesis-template.md`](/research/synthesis-template.md), [`research/findings-report-template.md`](/research/findings-report-template.md), [`research/anxiety-sensitivity-validation-protocol.md`](/research/anxiety-sensitivity-validation-protocol.md), [`safety-protocol-card.md`](./safety-protocol-card.md), [`card-sort-setup.md`](./card-sort-setup.md)
