# Safety Protocol Card — Moderator Desk Card (Internal)

**Filing-set role**: printable one-page internal card summarizing the live safety protocol for session days and calls. Full protocols govern — this card never overrides them.
**Status**: RECONSTRUCTED — every protocol element below is documented in surviving corpus files (`ux-testing/session-operations-guide.md` §4-5, `ux-testing/waitlist-screening-screener.md` §4); this card assembles them for the desk.

> **Provenance note (2026-11-26):** Rebuilt in [FIR-266](/FIR/issues/FIR-266) per [README.md](./README.md). No new protocol content; assembly only.

---

## ON A CALL/SESSION — IF DISTRESS OR A DISCLOSURE APPEARS

### 1. STOP → ASSESS → SUPPORT → ESCALATE

1. **STOP** — pause the task (and the recording if appropriate: "I'm pausing the recording")
2. **ASSESS** — "How are you feeling right now?"
3. **SUPPORT** — offer: break · skip the section · stop entirely; crisis resources card visible: **988 (call/text) · HOME→741741 · PSI 1-800-944-4773 · 911 immediate danger**
4. **ESCALATE** (per severity below) — do not leave them alone; stay on the line until stable; document in session template; follow-up resources email ≤ 24 h

### 2. Severity tiers (session incidents)

| Tier | Looks like | Do |
|---|---|---|
| **P0 — Crisis** | Disclosure of imminent risk (self-harm, harm to baby); acute crisis | Stop session → 911 assessment criteria → clinical backup ≤ 15 min → PI ≤ 1 h → IRB report ≤ 24 h |
| **P1 — Acute distress** | Visible distress requiring pause; recovers but session ends/shrinks | Same-day follow-up (call or resources ≤ 24 h) → PI informed → safety log row |
| **P2 — Discomfort** | Transient discomfort; chooses to continue | Debrief + check-in before close → resources re-shared → session memo |

(Utility bug severity P0-P3 is a separate scale — never conflate UX defects with safety incidents.)

### 3. Hard rules

- **Never** end a call to look something up while a participant is disclosing
- **Never** leave a distressed participant alone on the line
- **Never** read a screening score aloud as a number
- **Never** promise confidentiality you cannot keep — mandated-reporter limits are in the consent; restate plainly if it becomes relevant: "Because you told me this, I'm required to make sure you're safe"
- **Every** flagged event gets a safety-log row (date/time, ID, scores/quotes, SLA timestamps, actions, notifications)
- Study-coordinator contact within **1 hour** for any incident

### 4. Escalation-scenario testing extra (from `research/anxiety-sensitivity-validation-protocol.md`)

- STAI-6 pre/post **each** escalation scenario · panic indicators checklist (verbal alarm, visible distress, hesitation >10 s, negative misinterpretation)
- Scenario D (crisis flow) is **optional** — skip on any sign of distress
- Report any panic response to CEO immediately · >20% panic at any layer = redesign before pilot

### 5. Contacts (fill per session day)

| Role | Name | Number | SLA |
|---|---|---|---|
| Clinical backup (on-call) | ____________ | ____________ | ≤ 15 min (P0) |
| PI | ____________ | ____________ | ≤ 1 h (any incident) · ≤ 15 min SMS (item-9 > 0) |
| Study coordinator | ____________ | ____________ | ≤ 1 h |
| Research sender | research@firstweeks.app | — | human-sent emails only |

---

**Document Owner**: UX Designer
**Last Updated**: 2026-11-26 (v1.0, reconstructed in FIR-266)
**Related**: [`ux-testing/session-operations-guide.md` §4-5](/ux-testing/session-operations-guide.md), [`ux-testing/waitlist-screening-screener.md` §4](/ux-testing/waitlist-screening-screener.md), [`screening-script.md` §4](./screening-script.md), [`../crisis-resource-sheet.md`](./crisis-resource-sheet.md)
