# Session Operations Guide — Internal Use

**Owner:** UX Designer
**Purpose:** Step-by-step internal process for running usability testing sessions once unblocked. Not for external distribution.
**Version:** 2.1 (2026-11-26)

> **Provenance note (2026-11-26):** v2.0–v2.1 of this guide lived in a prior workspace (`ux-testing/`) lost in a workspace reset; the July v1 survives in `docs/session-operations-guide.md`. This file reconstructs v2.1 from that v1 base plus the deltas documented in the FIR-174 plan (v3.2 §4, §8) and [FIR-265](/FIR/issues/FIR-265): §1.1 verbal re-consent script with decline-recording fallback, STOP→ASSESS→SUPPORT→ESCALATE distress framing, P0/P1/P2 session-incident tiers, and the §6 no-show/rebooking policy. Unchanged v1 content is carried over verbatim. If a conflict with a lost original is ever found, the original governs.

---

## 1. Verbal Re-Consent (Session Start)

### 1.1 Verbal re-consent script (read aloud, before recording starts)

The DocuSign envelope signed at recruitment is the **consent of record** (see `ux-testing/batch1-scheduling-docusign-kit.md` §1.4). On session day, before the recording starts, the moderator reads aloud and confirms:

> "Before we record: you've signed the consent form — do you still agree to take part and to being recorded? You can stop any time, and there are no wrong answers — we're testing the app, not you. … Great, I'm starting the recording now."

- If the participant re-confirms → note `verbal re-consent: yes` with timestamp in the session template, then start recording.
- If the participant hesitates or re-asks anything → answer from the consent form; re-offer the choice. Do not start recording until a clear yes.

**Decline-recording fallback:** if the participant declines recording (at start or withdraws it mid-session), the session still runs — **unrecorded, notes only, compensation unchanged ($75)**. Say it exactly that way, so declining costs nothing: "No problem at all — I'll take notes instead, and everything about the session stays the same." Switch to the notes-only variant (no OBS/Zoom recording; live note-taker or post-session memo only).

### 1.2 Recruitment & eligibility confirmed

- [ ] Screener reviewed; participant ID assigned (FW-WL-### or FW-MOM-###)
- [ ] Consent envelope completed in DocuSign (consent of record, filed same day — kit §3 wiring)
- [ ] Optional identity-verification offer posture confirmed (offer at start, never require — materials §3.3)
- [ ] Backup participants identified (2 extra)
- [ ] Clinical backup on-call contact confirmed for session day

### 1.3 Materials ready

- [ ] Consent form finalized (`docs/consent-form-template.md` + waitlist addendum)
- [ ] Session recording setup tested (Zoom/Meet)
- [ ] Prototype or alpha build accessible
- [ ] Crisis resource card ready (988, PSI)
- [ ] Gift card funding confirmed ($75/session)
- [ ] Moderator guide printed/available

### 1.4 Logistics

- [ ] Scheduling link shared with participants (Calendly — kit §2)
- [ ] Reminder cadence configured (T-48h Calendly auto → T-24h research email → T-2h join-link note)
- [ ] Evening/weekend slots available
- [ ] Backup device charged and ready
- [ ] Note-taker assigned per session

---

## 2. Session Day Procedure

### 2.1 Pre-Session (15 min before)
- [ ] Test audio/video/screen share
- [ ] Open moderator guide and session template
- [ ] Open recording tool (OBS or Zoom local recording) — only if recording was consented
- [ ] Review participant screener data
- [ ] Crisis resource card on screen-ready

### 2.2 Session Flow
| Segment | Duration | Key Actions |
|---------|----------|-------------|
| Welcome & re-consent | 5 min | §1.1 script; confirm recording choice; remind "you can stop anytime" |
| Warm-up | 5 min | Broad questions about postpartum experience — sets natural tone |
| Task scenarios | 30-40 min | Present tasks per test plan, think-aloud protocol, probe minimally |
| Debrief | 5-10 min | Overall impressions, likelihood to recommend, open feedback |
| Close | 2 min | Gift card delivery confirmation, crisis resource card share, thank you |

### 2.3 Moderator Do's and Don'ts
**Do:**
- Pause after the participant answers — they may have more to say
- Ask "What makes you say that?" to uncover reasoning
- Thank the participant for negative feedback — it's more valuable than praise
- Remind "we're testing the design, not you" if participant seems self-critical

**Don't:**
- Lead the participant ("Don't you think this is clear?")
- Explain the design intent during the task ("We designed it this way because...")
- Rescue the participant if they're stuck — observe what they do naturally
- Scroll too fast through screens — wait for participant to finish processing

### 2.4 Distress Protocol — STOP → ASSESS → SUPPORT → ESCALATE

If participant shows signs of distress (crying, shaking, sudden quiet, verbal alarm):

1. **STOP** — pause the task (and recording if appropriate: "I'm pausing the recording")
2. **ASSESS** — "How are you feeling right now?"
3. **SUPPORT** — offer options: break, skip the section, stop entirely; crisis resources card (988, PSI) visible
4. **ESCALATE** (per severity, §5) — do not leave them alone; stay on call until stable; document the episode in the session template; follow up with resources by email within 24 hours

---

## 3. Post-Session Actions

### 3.1 Immediate (within 1 hour)
- [ ] Send gift card ($75)
- [ ] Write 5-min post-session memo (free-write impressions before they fade)
- [ ] Log session in tracking spreadsheet
- [ ] Set recording file naming: `FIR174_P[ID]_[YYYY-MM-DD].mp4`
- [ ] Upload recording to encrypted drive (skip entirely for declined-recording sessions — notes only)

### 3.2 Within 24 Hours
- [ ] Annotate session template with key quotes and observations
- [ ] Flag critical issues to engineering (if any)
- [ ] Send follow-up email to participant with resources + thank you
- [ ] **Coordinator countersign** the filed consent copy if not yet done (kit §3 row 6, ≤24h)

### 3.3 Within 1 Week
- [ ] Transcribe recording (rev.com or manual for key segments)
- [ ] Add insights to affinity diagram (Miro board)
- [ ] Code quotes by theme
- [ ] Update synthesis template

---

## 4. Session Tracking Spreadsheet

Maintain a shared spreadsheet with columns:

| Session ID | Participant ID | Date | Time | Moderator | Note-taker | Flow Tested | Key Finding | Critical Issues? | Re-consent? | Recording (Y/N/declined) | Gift Card Sent | Recording Filed | Transcript Done |
|-----------|---------------|------|------|-----------|------------|-------------|-------------|-----------------|-------------|--------------------------|----------------|-----------------|-----------------|

---

## 5. Severity Tiers (session incidents)

| Severity | Definition | Action Required |
|----------|-----------|----------------|
| **P0 — Crisis** | Disclosure of imminent risk (self-harm, harm to baby); participant in acute crisis | Stop session; 911 assessment criteria; clinical backup within 15 min; PI notified within 1 hour; IRB report within 24 hours |
| **P1 — Acute distress** | Visible distress requiring pause; participant recovers but session ends or shrinks | Same-day follow-up (call or resource email within 24h); PI informed; documented in safety log |
| **P2 — Discomfort** | Transient discomfort; participant chooses to continue | Debrief + check-in before close; resources re-shared; noted in session memo |

(Utility severity for UX defects — user cannot complete a task, etc. — remains P0-P3 as defined in the test plan and is tracked separately from safety incidents.)

---

## 6. No-Shows, Rescheduling & Rebooking

Policy (quoted in the scheduling kit, §2 — keep the two documents word-identical):

- **Rescheduling:** participants may reschedule up to two times, no explanation needed. Reschedule links in every confirmation and reminder; "no explanation needed" is stated explicitly.
- **Missed session (no-show):** coordinator sends one warm rebooking email **within 24 hours**, offering **two alternate slots** and using blame-free language: *"No worries at all — things with a newborn are unpredictable. Your session credit stays reserved — here are two times that are still open; if neither works, reply with a couple that would and we'll make one."*
- **Second no-show:** offer one final rebooking in the next scheduling wave; if declined or unanswered, move the participant to the not-selected-pool with the waitlist-stay message (materials §2.3 logic line: quota full / timing) — never a guilt frame, incentive never withheld, waitlist status unaffected.
- **Slot hygiene:** the freed slot is offered first to the over-recruit buffer (qualified-but-queued participants), then released to the open event type.
- **Record keeping:** log no-show + rebooking outcome in the tracking spreadsheet row; count against the 36-booking cap only when completed or finally declined.

---

## 7. Escalation UX — Special Handling

Per `research/anxiety-sensitivity-validation-protocol.md`:

- Administer STAI-6 before and after each escalation scenario
- Monitor panic indicators checklist (verbal alarm, visible distress, hesitation >10s, negative misinterpretation)
- Scenario D (crisis flow) is optional — skip if participant shows any distress
- Track STAI-6 change scores per scenario across all participants
- Report any panic response immediately to CEO

Go/no-go criteria: if >20% panic response at any escalation layer, escalation flow must be redesigned before pilot.

---

## 8. Communication Templates

### 8.1 Participant Confirmation Email
Subject: Session Confirmed — Firstweeks Usability Study

Body: Date/time, Zoom link, what to expect, consent form link, reminder about gift card. (Waitlist channel uses materials §2.8/§2.9 as canonical copy.)

### 8.2 Gift Card Delivery
Subject: Thank You! Your Firstweeks Gift Card

Body: $75 gift card link, crisis resources, contact info.

### 8.3 Critical Issue Alert to CEO/CTO
Slack/Email: "P0 issue found in [screen/flow]: [description]. Participant [ID] experienced [symptom]. Recommend [immediate action]."

---

## 9. Session Environment Requirements

| Requirement | Setup |
|------------|-------|
| Quiet space | Moderator should be in a private room; participant encouraged to find quiet space |
| Baby presence | Welcome — explicitly tell participants "baby can join, no need to arrange childcare" |
| Recording quality | Minimum 720p, stereo audio; test before each session (recording-consented sessions only) |
| Backup connection | Mobile hotspot ready in case of internet drop |
| Screen sharing | Participant shares phone or desktop; have both options ready |
| Time zone | Confirm participant's time zone before scheduling |

---

## 10. Iteration Loop

After each 3-4 sessions, pause to review findings before continuing:
1. Review session notes and recordings
2. Identify emerging patterns
3. Adjust moderator guide if questions aren't working
4. Fix critical UX issues before next batch
5. Continue with remaining participants

---

**Document Owner:** UX Designer
**Last Updated:** 2026-11-26 (v2.1, reconstructed — see provenance note)

**Related Docs:**
- `ux-testing/batch1-scheduling-docusign-kit.md` — DocuSign + scheduling build spec (cites §1.1 and §6 of this guide)
- `ux-testing/waitlist-recruitment-materials.md` — participant-facing copy (§2.8/§2.9 lifecycle emails)
- `ux-testing/waitlist-screening-screener.md` — screener + async safety protocol
- `docs/consent-form-template.md` — master consent form
- `research/anxiety-sensitivity-validation-protocol.md` — Escalation UX sub-protocol
- `research/interview-guide.md`, `research/synthesis-template.md`, `research/findings-report-template.md`
