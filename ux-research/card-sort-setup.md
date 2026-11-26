# Card Sort Setup — Daily Check-In Question Relevance

**Filing-set role**: unmoderated instrument (Maze block) validating which check-in questions mothers consider worth answering, feeding the dynamic-questions/recovery-profile tuning (FIR-95/FIR-234 lineage).
**Status**: RECONSTRUCTED — card inventory derives from the shipped question bank (`design/check-in/question-bank.csv`) and the recovery-profile tagging schema (`design/check-in/recovery-profile-tagging-schema.md`); setup parameters follow the plan (§2, card-sort + Maze 10-block spec).

> **Provenance note (2026-11-26):** Rebuilt in [FIR-266](/FIR/issues/FIR-266) per [README.md](./README.md). No original copy survived; this setup is written against the **current shipped question bank** so results tune the live algorithm rather than a stale list.

---

## Study design

| Parameter | Value |
|---|---|
| Type | Open card sort + one forced ranking |
| Placement | Maze block (unmoderated), 5-8 min, after the task flows; e-consent (Consent Form 4) precedes |
| N | ≤60 panel members from the recruited cohort (subsample of screener completes who consent to the unmoderated layer) |
| Stratification to honor | delivery type · feeding method · weeks-PP bucket (0-6 / 7-12) · sleep-disruption cohort (screener Q12) |

## Card inventory (seed from `design/check-in/question-bank.csv`)

One card per question, plain-language text = `question_text` (never the internal id):

| Domain | Seed cards |
|---|---|
| Sleep | Sleep hours last 24h (naps+night) · "Did it feel like real sleep?" |
| Emotional | EPDS laugh item · EPDS anxious/worried item · "Moments that felt genuinely nice" |
| Connection | "Who did you actually talk to yesterday — beyond baby logistics?" |
| Physical | Incision comfort (C-section only) · perineal recovery · pain 0-10 · energy · bleeding check |
| Feeding | Latch/pain · supply worry · pumping load · formula mixing confidence |
| Baby | Baby sleep stretches · diaper/output check · fussiness pattern |
| Mindload | "What's weighing on you today?" (free text) · to-do overwhelm |
| Milestones | Baby age milestones · "back to myself" progress |

Build step: regenerate the card list from the current `question-bank.csv` at study build time (T+0) — the CSV is the source of truth, this table is indicative.

## Tasks in the block

1. **Open sort**: "Group these into whatever buckets make sense to you. Name each bucket in your own words."
2. **Must-ask ranking**: "Pick the 3 you'd want asked every day, and the 3 you'd never want asked." (forced, both directions — never-skip tolerance is as diagnostic as preference)
3. **Frequency allocation**: "For each remaining card: every day / a few times a week / only when relevant / never."
4. Free-text: "Anything the app should ask about that wasn't here?"

## Analysis plan (feeds `design/check-in/dynamic-questions-algorithm-spec.md`)

- Cluster card co-sorting → candidate slot-groupings per domain (sanity-check against existing slot 1/2/3 screens)
- "Every day" rates per card × recovery-profile segments (C-section vs vaginal; BF vs formula; 0-6 vs 7-12 wks) → update base priorities and phase tags
- "Never" flags → candidate removal or conditional-only routing (requires_tags logic)
- Cross-reference moderated sessions (Task 2 probes) for why-patterns; divergences between sort data and think-aloud go to the synthesis framework's open-questions list
- Output: prioritized tuning list for the check-in algorithm owner (CTO) at T+35 synthesis

## Inclusion guardrails

- No clinical-judgment framing ("how healthy is your recovery" is banned copy); cards are experiences, not assessments
- PHQ-2/GAD-2 and item-9 are **never** card-sort fodder (safety instruments are not UX preferences)
- Crisis footer persistent on every block (Consent Form 4)

---

**Document Owner**: UX Designer
**Last Updated**: 2026-11-26 (v1.0, reconstructed in FIR-266)
**Related**: [`design/check-in/question-bank.csv`](/design/check-in/question-bank.csv), [`design/check-in/recovery-profile-tagging-schema.md`](/design/check-in/recovery-profile-tagging-schema.md), [`design/check-in/dynamic-questions-algorithm-spec.md`](/design/check-in/dynamic-questions-algorithm-spec.md), [`consent-forms/04-unmoderated-maze-consent.md`](./consent-forms/04-unmoderated-maze-consent.md)
