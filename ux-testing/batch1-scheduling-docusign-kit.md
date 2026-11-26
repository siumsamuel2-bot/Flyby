# Batch-1 Scheduling & DocuSign Kit

**FIR-265** (pre-Batch-1 for [FIR-174](/FIR/issues/FIR-174)) | UX Designer
**Version:** 1.1 (2026-11-26)
**Status:** Spec ready. **Nothing is sent, signed, or scheduled before the Activation Gate** ([FIR-69](/FIR/issues/FIR-69) determination incl. waitlist-channel amendment). Account prep (§5 A) may proceed now; template build (§5 B) waits for T+0.

> **Provenance note:** v1.0/v1.1 of this kit were written 2026-11-26 in a prior session whose workspace copy was lost. This file is the restored canonical copy, rebuilt to the same spec and verified against the current corpus (`ux-testing/waitlist-recruitment-materials.md` v1.5, `ux-testing/waitlist-screening-screener.md` v1.5, `ux-testing/session-operations-guide.md` v2.1, `docs/consent-form-template.md`).

---

## Purpose

Close the last UX-owned pre-Batch-1 item: package the final consent copy for actual e-signing and define the scheduling configuration, so that when the IRB trigger clears, activation is same-week with no UX-side rebuild. Consent copy is **final** (master consent + waitlist addendum, v1.4 line); this kit only wires it into DocuSign and Calendly — it edits no consent text.

**Consent of record:** the DocuSign envelope, completed on recruitment day (materials §2.8), is the consent of record. The on-day verbal re-consent (session-ops §1.1) is a mandatory confirmation, not a replacement instrument.

---

## 1. DocuSign Template Package

### 1.1 Envelope design (single signer)

| Property | Setting | Why |
|---|---|---|
| Signer | Participant only (1 signer) | Single-signer envelope completes instantly → the completion redirect lands the participant on the scheduling page while intent is warm; no second-signer latency between consent and booking |
| Countersign | Coordinator countersigns the **filed copy** within 24 h (outside the envelope) | Keeps the participant flow single-signer while giving us a co-signed record; logged in tracking sheet |
| Documents (order) | 1) Master consent (`docs/consent-form-template.md`) → 2) Waitlist consent addendum (materials §3) | Addendum explicitly says "read together with the main consent form"; order matches the IRB filing |
| Envelope expiry | 14 days | Long enough for a chaotic newborn week; short enough to keep the funnel moving; expired → one re-invite (materials §2.8 resend), never an automated nag chain |
| Reminders | **Off** | New mothers with 2-week-olds do not need signing-pressure emails from a research study; the single permitted nudge is materials §2.9 (T-24h reminder only after booking) |
| Completion redirect | Scheduling page URL with `?pid=FW-WL-###` appended | §2 below; the `pid` parameter is the only attribution carried through |
| Sender | `research@firstweeks.app` | Research sender identity only — never a marketing tool (materials §4) |
| Subject | "Your Firstweeks consent form — 5 minutes" | Plain, no urgency, no incentive in subject |

### 1.2 Field mapping

Tags are placed by **anchor text** (exact strings from the final copy) so no consent wording is ever touched. All signature/date fields are DocuSign standard types; initials are `initials` tags; the recording choice is a radio/checkbox group. **No copy edits, no added text, no reformatting — IRB-approved text is frozen.**

**Document 1 — master consent (`docs/consent-form-template.md`):**

| Location (anchor) | Field | Req |
|---|---|---|
| Statement of Consent — "Participant Signature" | Signature (typed-name acceptable per DocuSign default) | Yes |
| Statement of Consent — "Printed Name" | Text | Yes |
| Statement of Consent — "Date" | Date signed (auto) | Yes |
| Statement of Consent — "Email" | Text (email format) | Yes |
| Risks and Discomforts (margin, beside Support Resources list) | Initials | Yes |
| Confidentiality (margin, beside HIPAA bullet) | Initials | Yes |
| De-Identified Data Use (margin, beside withdrawal-rights paragraph) | Initials | Yes |
| Voluntary Participation (margin, beside withdrawal statement) | Initials | Yes |
| Recording Consent (inline) | Checkbox group: consent to audio/video recording (optional; declining = notes-only per session-ops §1.1 fallback) | Yes (either choice) |
| Recording Consent — "Please initial" | Initials (required only if recording consented) | Conditional |
| Future Contact — Yes/No | Radio (optional question) | Optional |

**Document 2 — waitlist consent addendum (materials §3):**

| Location (anchor) | Field | Req |
|---|---|---|
| Header line "(Read together with the main consent form)" | None — acknowledgment page marker | — |
| §1 HOW WE REACHED YOU (margin) | Initials | Yes |
| §2 YOUR EXISTING FIRSTWEEKS DATA (margin, beside data-separation bullets) | Initials | Yes |
| §3 SELF-ATTESTED ELIGIBILITY (margin) | Initials | Yes |
| §4 SAFETY WITHOUT A CLINIC BACKSTOP (margin — **must sit beside the mandated-reporter sentence**) | Initials | Yes |
| §5 CONTACT PREFERENCES FOR THIS STUDY (margin) | Initials | Yes |
| Closing line "Acknowledged / Participant signature / Date" | Text (printed name) + Signature + Date signed | Yes |

### 1.3 Placement & build rules

- Initials tags in the **margin** anchored to the section headers above — never inline-replacing or adjacent-rewriting copy.
- Every safety section gets an initials gate (Risks, Confidentiality, De-identified data, Voluntary participation, Recording, and addendum §1–§5 with §4 mandatory). Rationale: a sleep-deprived signer must actively touch each safety block, not scroll past it.
- Mobile check: every tag must be reachable and signable on a phone (most participants will sign on a phone one-handed, possibly mid-feed).
- No payment, ID-verification, SMS-auth, or attachment fields. This is a free research consent.
- Template naming: `FW-CONSENT-MASTER-v1`, `FW-CONSENT-WL-ADDENDUM-v1` (suffix `-v2…` only after an IRB-required copy change).

### 1.4 Verbal re-consent alignment

- The envelope is consent of record **from recruitment day**; it does not replace the session-day confirmation.
- Session day: moderator reads the **verbal re-consent script** (`ux-testing/session-operations-guide.md` §1.1) aloud **before recording starts**, and logs `verbal re-consent: yes/no` in the session template.
- Decline-recording fallback is pre-wired: declining the recording checkbox at signing, or declining at session start, or withdrawing mid-session — all route to the same fallback (session unrecorded, notes only, **compensation unchanged**).

---

## 2. Scheduling Spec (Calendly event type)

| Property | Setting | Why |
|---|---|---|
| Event name | "Firstweeks research session (60 min)" | Neutral, no "study/test" pressure words in the calendar title |
| Duration | 60 minutes | Matches master consent procedures and screener copy |
| Buffers | 30 min before / 30 min after | Overruns and recovery time; prevents back-to-back emotional sessions |
| Availability windows (participant-local) | 9:30-11:30, 13:30-16:30, 19:00-21:00 | Nap-friendly; covers post-bedtime; evenings/weekends required (materials §2.8) |
| Date rules | Min 24 h notice · max 14 days out | 24 h protects against same-day panic bookings; 14 d keeps sessions inside the screener freshness window |
| Weekends | Included | Working/alone mothers; per §2.8 "evenings and weekends available" |
| Timezone | Display participant-local; confirm at booking (session-ops §9) | New-parents brain-melt protection |
| Booking questions (intake) | 1) First name (text) · 2) Email (pre-filled, read-only, from `?pid=` mapping) · 3) Phone for reminders (optional) | **No demographic or health questions** — the screener (materials companion doc) is the only instrument that asks anything personal; the booking form must never become a second data collection surface |
| Attribution | `?pid=FW-WL-###` as the only parameter; UTM capture/marketing pixels **off** | Research attribution only; no marketing tool touches the scheduling surface (materials §4) |
| Rescheduling/cancellation | Allow reschedule & cancel with no reason required; links in every email | Session-ops §6: up to two reschedules, no explanation needed |
| Notifications | Calendly confirmation + calendar hold to participant; T-48h Calendly reminder | Research-side reminders are the human ones (§3 wiring) |
| Quota brake | **Manual, at 33 booked** (30 target + 3 buffer): hide/close the event type; later respondents get the waitlist-stay close (materials §2.3 quota-full line) | A human checks the tracking sheet weekly and decides — no auto-close that could strand a consented participant mid-funnel; screener hard-close stays at 36 scheduled per materials §1 |
| No-show rebooking | Per `ux-testing/session-operations-guide.md` §6 — verbatim policy: one warm rebooking email within 24 h offering **two alternate slots**, blame-free language: *"No worries at all — things with a newborn are unpredictable. Your session credit stays reserved — here are two times that are still open; if neither works, reply with a couple that would and we'll make one."* | Keeps the calendar full without ever punishing a mother for a newborn's bad night |

**Scheduling URL pattern:** `https://calendly.example/firstweeks-research/60min?pid=FW-WL-###` — the `pid` value is injected from the consent-envelope completion redirect (§1.1) and echoed into the booking record. Bookings without a `pid` are flagged for manual review (unattributed booking = broken wiring, not a participant error).

---

## 3. Consent → Booking → Reminder Wiring

| # | Step | Actor | System | Notes |
|---|------|-------|--------|-------|
| 1 | Screener eligible close → consent email | Auto (research sender) | Screener store → email | Envelope link with `?pid=` embedded; materials §2.8 copy |
| 2 | Envelope completed → redirect to scheduling page | DocuSign | DocuSign → Calendly | Single signer = instant completion; `pid` carried |
| 3 | Booking confirmed | Participant | Calendly | Confirmation + calendar hold; `pid`-only attribution |
| 4 | T-48h reminder | Calendly auto | Calendly | Standard event reminder |
| 5 | T-24h reminder (what to expect, baby-welcome framing) | Research sender, human-sent | Email | Materials §2.9 — the only research-side reminder |
| 6 | No-show → rebooking outreach within 24 h | Coordinator | Email | Session-ops §6 verbatim; two alternate slots; credit stays reserved |
| 7 | Session start → **verbal re-consent before recording** | Moderator (script) | — | Session-ops §1.1; decline → unrecorded, notes only, pay unchanged |
| 8 | Countersign filed copy ≤24 h | Coordinator | DocuSign filed copy | Tracking-sheet log |
| 9 | Post-session → gift card ≤48 h | Researcher | Email | $75; materials/incentive budget line |

---

## 4. Template Build Notes (for whoever builds at T+0)

- Build both docs as **one template** with two documents (order fixed, §1.1) so the envelope is always complete.
- Anchor-based tags only; after upload, diff-check that rendered text is character-identical to the frozen copy.
- Test matrix before first real send: (a) desktop sign, (b) **phone one-handed sign** (primary path), (c) declined-recording path → confirm fallback messaging in the completion email, (d) redirect → `pid` lands on the booking form, (e) expiry at day 14, (f) unattributed booking flag fires when `pid` is stripped.
- Keep envelope subject/body copy in this kit (§1.1) — nothing references incentives, urgency, or consequences.
- Retention: completed envelopes (PDF + certificate) stored in the research store alongside the tracking sheet, 3-year destruction matches consent.

---

## 5. Human-Actions Checklist (numbered; board/human hands)

### A. Accounts & verification — **may run now** (during the IRB lag; no consent copy involved, unaffected by IRB wording changes)

1. **Create the DocuSign account** — research-only, smallest plan, account email `research@firstweeks.app`. *(Board/human)*
2. **Verify sender identity for `research@firstweeks.app`** — DocuSign sender verification + domain email authentication so envelopes don't land in spam. *(Board/human, with CTO for domain control)*
3. **Create the Calendly (or Cal.com) account** connected to the research calendar; connect video-conferencing (Zoom). *(Board/human)*
4. **Confirm SPF/DKIM/DMARC for `firstweeks.app`** research sending. *(CTO)*
5. Confirm the research calendar's working hours include evenings/weekends (§2 windows). *(Board/human + UX)*

### B. Template build & tests — **T+0 only, after the FIR-69 determination** (~45-60 min total)

6. Build `FW-CONSENT-MASTER-v1` from the final master consent (fields per §1.2 doc 1). *(UX)*
7. Build `FW-CONSENT-WL-ADDENDUM-v1` (fields per §1.2 doc 2); attach as document 2. *(UX)*
8. Configure envelope defaults: 14-day expiry, reminders off, completion redirect with `pid` (§1.1). *(UX)*
9. Configure the Calendly event type per §2 (windows, buffers, notice rules, intake set, reschedule policy, quota-brake procedure). *(UX)*
10. Run the full test matrix (§4, six cases incl. phone signing). *(UX + one human volunteer)*

**Gate reminder:** nothing in B runs, and nothing is sent to any participant, before the [FIR-69](/FIR/issues/FIR-69) determination (incl. waitlist-channel amendment) is in hand — plan v3.3 trigger status governs.

---

## Out of Scope (per FIR-265)

- Creating the actual DocuSign/Calendly accounts or live links (§5 A items 1-3 — board/human action).
- Any consent copy edits — copy is final (v1.4 line); IRB-required changes will come back through UX as a versioned copy change, then a template suffix bump.

---

**Owner:** UX Designer
**Related:** [FIR-174](/FIR/issues/FIR-174) (plan v3.3), [FIR-249](/FIR/issues/FIR-249) (done — trigger 1 fired), [FIR-261](/FIR/issues/FIR-261) (done — waitlist export), [FIR-69](/FIR/issues/FIR-69) (in motion — trigger 2), `ux-testing/waitlist-recruitment-materials.md` v1.5, `ux-testing/session-operations-guide.md` v2.1, `docs/consent-form-template.md`
