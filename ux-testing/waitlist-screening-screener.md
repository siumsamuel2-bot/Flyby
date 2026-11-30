# Firstweeks — Waitlist Screening Screener (Pilot Participants)

**Study**: 30-Mother Moderated Usability Pilot — Onboarding, Daily Check-in, Escalation
**Instrument**: Eligibility + safety + logistics screener for waitlist-sourced participants
**Companion doc**: `ux-testing/waitlist-recruitment-materials.md` (§2.0 info sheet precedes this instrument; §3 addendum attaches to consent; §4 of this doc is the async safety protocol that doc references)
**Status**: READY — build only after the activation gate in the recruitment materials is met
**Version**: 1.6 (2026-11-30)
**Inherited from**: Phase 1 survey (`docs/phase-1-recruitment-kit.md` / practice-channel screener) — adapted for waitlist source, 30-mother pilot quotas, and self-serve safety handling

> **Provenance note (2026-11-26):** v1.0–v1.4 lived in a prior workspace (`ux-testing/`) lost in a workspace reset. This v1.5 is restored from the v1.1 snapshot attached to [FIR-174](/FIR/issues/FIR-174) plus the documented v1.3–v1.5 fold-ins (plan v3.2 §8; FIR-174 recovery comment 2026-11-13): **Q2b** baby-DOB cross-check, **Q22b** explicit re-contact consent, first-party hosting recorded as the platform decision, and the CEO-confirmed **$75** incentive. Question wording otherwise unchanged from the approved v1.1 text.
>
> **v1.6 change (2026-11-30):** §4.2, §4.3, and §8 amended to the CEO-approved **option (b)** safety-notification mechanism (monitored admin `safetyFlag` queue, no automated notification job) per [FIR-270](/FIR/issues/FIR-270) sign-off. **Form logic (questions, branching, scoring, close screens) is unchanged from v1.5** — the FIR-267 endpoint alignment to v1.5 remains valid.

---

## Instrument Summary

| Property | Value |
|----------|-------|
| Estimated completion | 5 minutes (~20 questions, mobile-first, most single-tap) |
| Platform | **First-party form** (CEO decision 2026-11-12 — responses stay in our own store; no third-party processor, no BAA/DPA path) |
| Logic | Branching on eligibility + safety scoring (rules in §8) |
| Participant ID assigned | FW-WL-### on submission (distinct series from practice-channel `FW-MOM-###`, per recruitment materials §4) |
| Data destination | Research data store ONLY — never joined to waitlist, quiz, or marketing tables (consent addendum §3.2) |

---

## Section 0 — Welcome & Research Consent-to-Contact

**Shown as static text before Q1 (the §2.0 info sheet renders above it on the landing screen):**

> Thanks for your interest in the Firstweeks research study. This survey takes about 5 minutes.
>
> - This is **design research**, not medical care.
> - Your answers are stored separately from your waitlist profile and **never used for marketing**.
> - You can skip any question or stop any time.
> - Completing this survey means you agree we may contact you **about this research study only**.

**Q0.1 (required, single checkbox)**: *I understand the above and agree to be contacted about this research study.*
- Unchecked → survey ends at polite close (crisis resources shown; waitlist status unaffected; soft research-suppression flag set).

---

## Section 1 — Eligibility (Q1-Q6, plus Q2b cross-check)

| # | Question | Type | Logic |
|---|----------|------|-------|
| Q1 | Is this your first baby? (Include babies born sleeping, surrogacy, and adoption if this is your first time mothering a newborn.) | Yes / No / Prefer not to say | No → **screen out** (polite close). Prefer not to say → continue, flag for manual review |
| Q2 | How many weeks ago was your baby born? (Best guess is fine.) | Number 0-52 | >12 → **screen out** (kind explanation + future-studies option, close screen below) |
| Q2b | What is your baby's date of birth? (Best guess is fine — this helps us schedule the right session for your baby's age.) | Date (or "Not sure") | Cross-check against Q2: consistent (±1 week) → proceed. Mismatch → **manual-review queue, never auto-reject** (a tired new mother mis-keying a date must not be dropped by a machine) |
| Q3 | How was your baby delivered? | Vaginal / C-section / Assisted (vacuum-forceps) / Other or not sure / Prefer not to say | Quota only |
| Q4 | How are you feeding your baby right now? (Pick the closest.) | Exclusive breastfeeding / Combo (breast + formula) / Formula only / Pumping primarily / Prefer not to say | Quota only |
| Q5 | How old are you? | Number | <18 or >45 → **screen out** |
| Q6 | What kind of phone do you use most? | iPhone / Android / Other or not sure / I don't have a smartphone | No smartphone → **screen out** (pilot is app-based) |

**Eligibility rule**: Q1=Yes AND 0≤Q2≤12 AND 18≤Q5≤45 AND Q6∈{iPhone, Android}, subject to Q2b manual review.

---

## Section 2 — Mental Health Safety Screen (Q8-Q11, plus conditional Q11a/Q11b)

**Static text (exact wording — do not soften or gamify):**

> The next 4 questions ask how you've been feeling over the **past 2 weeks**. We ask because your safety matters to us during this study — not to judge you. Whatever your answers, you can still choose to participate, and we'll share free support resources if you want them.

| # | Question (read exactly) | Scale |
|---|-------------------------|-------|
| Q8 | Little interest or pleasure in doing things? | 0 Not at all · 1 Several days · 2 More than half the days · 3 Nearly every day |
| Q9 | Feeling down, depressed, or hopeless? | Same |
| Q10 | Feeling nervous, anxious, or on edge? | Same |
| Q11 | Not being able to stop or control worrying? | Same |

**Scoring (server-side, silent)**: PHQ-2 = Q8+Q9 (0-6) · GAD-2 = Q10+Q11 (0-6)

**Conditional questions (only if PHQ-2 ≥ 3 or GAD-2 ≥ 3):**

**Q11a** — *Would you like free, confidential support resources now?*
- Buttons: **[Yes, show me]** → renders crisis block in-place · **[No, continue]**
- Either answer → Q11b. The crisis block renders below this question **unconditionally** (see §4.1).

**Q11b (PHQ-9 item 9, asked exactly once, plain language)** — *In the past 2 weeks, have you had thoughts that you would be better off dead, or of hurting yourself in some way?*
- 0 Not at all · 1 Several days · 2 More than half the days · 3 Nearly every day
- **Any score > 0 → §4.3 path**: participant is routed to the care-first close screen (never the eligible/scheduling close), flagged for human phone contact within SLA.

---

## Section 3 — Profile & Context (Q12-Q15)

| # | Question | Type | Purpose |
|---|----------|------|---------|
| Q12 | In the past 2 weeks, about how many nights did you sleep 4+ hours in a row? | Slider 0-14 | Pilot segmentation (sleep-disruption cohort for escalation-flow testing) |
| Q13 | Do you have any of these recovery situations right now? (Select all) | C-section recovery / pelvic floor issues / breastfeeding pain or latch problems / none of these / prefer not to say | Task routing in sessions |
| Q14 | Who's supporting you day to day? (Select all) | Partner / family member / friend / hired help (doula, night nurse) / mostly on my own | Quota: single/limited-support floor |
| Q15 | Are you currently working with anyone for your mental health (therapist, psychiatrist, support group)? | Yes / No / Prefer not to say | Safety context — never used for exclusion |

*(Apps-used and quiz-attribution questions intentionally cut: the batch invitation link is the attribution source, and current tools are a session warm-up topic, not a screener topic.)*

---

## Section 4 — Async Safety Protocol (operational, human-owned)

This section governs what happens **after** a self-serve submission, because no human is present during the screener. It is the protocol the recruitment materials reference and the part IRB reviewers scrutinize most for online recruitment.

### 4.1 Crisis display (in-form, unconditional)

The full crisis block renders **immediately and automatically** in all of the following cases, with no additional tap required:

- Q11a shown (any elevated PHQ-2/GAD-2), regardless of Q11a answer
- Q11b > 0
- Any free-text field where the respondent volunteers distress

> **Crisis block (exact copy, always the same):**
> If you or your baby are in immediate danger, call **911**.
> **988** — Suicide & Crisis Lifeline (call or text, 24/7)
> **Text HOME to 741741** — Crisis Text Line
> **1-800-944-4773** — Postpartum Support International (free, confidential, postpartum-specialist)

The block also appears in every close screen (eligible, ineligible, quota-full) — no submitter ever leaves the instrument without seeing it at least once.

### 4.2 Human follow-up SLAs (elevated PHQ-2/GAD-2, Q11b = 0)

| Step | Owner | SLA |
|------|-------|-----|
| Safety flag written to research store + surfaced in admin `safetyFlag` queue | system | on submit |
| PI (or named designee) reviews the admin `safetyFlag` queue | PI (accountable) / designee | every ≤2 hours during 08:00–22:00 local; first review by 08:00 for overnight submissions |
| Human reads full screener responses | researcher | within 24 hours |
| Human-sent safety follow-up email (recruitment materials §2.5) | researcher (never automated/CRM) | within 24 hours of read |
| PI review of safety-flagged row | PI | within 24 hours |

**Mechanism note (v1.6 — CEO-approved option (b), [FIR-270](/FIR/issues/FIR-270), 2026-11-30):** the pilot runs **no automated notification job**. The monitored admin `safetyFlag` queue **is** the notification loop; the PI is the named accountable human. If any safety flag is not actioned within its SLA, the study team **immediately reverts to option (a)** — automated notifications (elevated email within 1 hour; critical SMS+email within 15 minutes) — pre-authorized by the CEO. The IRB amendment copy must state this mechanism and the revert condition verbatim.

Participant **remains eligible** — elevated scores never exclude. The follow-up email's first line is the waitlist-specific framing: *"Thank you for being honest in our screener — that took courage…"* plus an acknowledgment that a research email may have arrived on a hard week, and that the sender is a researcher, not a clinician.

### 4.3 Self-harm disclosure (Q11b > 0, or free-text disclosure)

**Phone call first — never an automated email alone.**

| Step | Owner | SLA |
|------|-------|-----|
| Critical flag written to research store + surfaced in admin `safetyFlag` queue | system | on submit |
| PI (or named designee) reviews the admin `safetyFlag` queue; critical rows actioned immediately on sight | PI (accountable) / designee | queue reviewed every ≤2 hours (08:00–22:00 local); overnight submissions actioned by 08:00 — **every critical row gets a same-day call** |
| Researcher phone call attempt | researcher | first attempt within 1 hour of critical-row review (during 8am-9pm local; outside window, first attempt at 8am) |
| If no answer | researcher | voicemail with resources only — no study content, no pressure; email (recruitment materials §2.5) after first successful two-way contact |
| If imminent risk disclosed on call | researcher | immediate safety protocol (911 assessment, clinical backup within 15 min, PI within 1 hour, IRB report within 24 hours) |

Same monitoring mechanism as §4.2 (option (b), no automated notifications; revert condition applies). The safety bridge until the human call is the **care-first close screen** (§7): 988 · Text HOME to 741741 · PSI 1-800-944-4773 · 911 are in the participant's hands the moment they submit.

The participant's study status is **paused, not rejected**: no scheduling link is sent until a human has made contact and documented the call. If the participant withdraws at any point in this path, they receive resources and thanks; nothing else is asked of them.

### 4.4 Documentation

Every safety-flagged submission gets a row in the safety event log: date/time, FW-WL-###, scores, Q11a/Q11b responses, exact free-text, SLA timestamps, actions taken, notifications made.

---

## Section 5 — Demographics (Q16-Q18, all optional)

| # | Question | Type | Purpose |
|---|----------|------|---------|
| Q16 | Race/ethnicity (select all) | Standard categories + prefer not to say | Diversity floors (non-white ≥12) |
| Q17 | Household income | Ranges (<$25k / $25-50k / $50-100k / >$100k) + prefer not to say | Income floor (<$50k ≥4) |
| Q18 | ZIP code | Text, optional | Geography only (rural floor ≥4); stored truncated to 3 digits after validation |

---

## Section 6 — Logistics & Contact (Q19-Q22, plus Q22b)

| # | Field | Type |
|---|-------|------|
| Q19 | Preferred session format | Video (Zoom) / Phone only / No preference |
| Q20 | Best times (select all) | Weekday mornings / weekday afternoons / weekday evenings / weekends |
| Q21 | If eligible, when could you start? | This week / next week / later / not sure |
| Q22 | Contact: first name (text) · email (validated, pre-filled from invitation link parameter) · phone for reminders (optional) | Text fields |
| Q22b | If this study can't include you this round, may we email you about **future Firstweeks research studies**? (You can say no — it changes nothing else.) | Yes / No |

Q22b="No" → `future_studies=false` on the research row only; waitlist marketing consent untouched. Q22b is the explicit re-contact consent that keeps a screener refusal from being read as future-research permission.

---

## Section 7 — Close Screens

**Eligible (Q11b = 0)**: "Thank you — you're eligible! Next: we'll email you the consent form (5 min, includes a short addendum about waitlist recruitment) and a scheduling link. Compensation is **$75**, paid whether or not you finish everything." + crisis block footer.

**Eligible + elevated safety flag (Q11b = 0, PHQ-2/GAD-2 ≥ 3)**: eligible close content + full crisis block + "A member of our research team may reach out to make sure you have the support you need. You can always email research@firstweeks.app."

**Care-first close (Q11b > 0)**: "Thank you for telling us honestly. We've paused everything study-related. Right now, this matters most: 988 (call or text) · Text HOME to 741741 · PSI 1-800-944-4773 · 911 if immediate danger. A real person from our team will call you soon — just to check in, not to sign you up for anything."

**Ineligible / aged-out / quota-full**: logic-picked line matching the invitation email variants (recruitment materials §2.3), waitlist status affirmed, future-studies state per Q22b, crisis block.

---

## §8 Branching Rules Summary (build spec)

```
Q0.1 unchecked                      → END(close-polite, research_suppression=soft)
Q1=No                               → END(close-ineligible)
Q2>12 or Q2 invalid                 → END(close-ineligible, aged-out variant, future_studies per Q22b)
Q2b mismatch vs Q2 (±1 wk)          → QUEUE(manual review) — human decides; never auto-reject
Q5<18 or Q5>45                      → END(close-ineligible)
Q6 in {Other, None}                 → END(close-ineligible)
PHQ2>=3 OR GAD2>=3                  → show Q11a + Q11b + crisis block; safetyFlag=elevated
Q11b>0                              → safetyFlag=critical; route to care-first close; scheduling suppressed
Eligible + Q11b=0                   → assign FW-WL-###; queue consent email (with addendum) + scheduling link
Eligible + elevated                 → assign FW-WL-###; queue consent email; suppress auto-scheduling until human read (§4.2)
Safety monitoring (option b)        → admin safetyFlag queue is the loop; PI/designee review every ≤2h (08:00-22:00)
                                       elevated: human review ≤24h · critical: same-day call (first attempt ≤1h of review)
                                       SLA miss → immediate revert to automated notifications (elevated 1h / critical 15min)
```

**Validation**: Q2 numeric with "not sure" → manual-review queue (not auto-reject). Email dedupe against existing submissions (re-invitation resubmits allowed; latest wins). Every submitter gets crisis resources in close screen and confirmation email.

---

## §9 Data Handling (build requirements)

1. **Storage isolation**: responses land in the research data store. No foreign keys to waitlist, quiz, or marketing tables. Enforced at schema level, not convention.
2. **Retention**: raw screener responses retained 3 years post-study, then destroyed (matches consent form). Waitlist CRM row follows marketing policy (24-month proposal, FIR-251).
3. **Access**: researcher + PI only. Safety-flagged rows PI-reviewed within 24 hours. No marketing tool export paths.
4. **Safety fields** (scores, Q11a/Q11b, free text) are part of the research record — required for protocol compliance and PI review, never for product analytics.
5. **Analytics**: no marketing tags (pixels, UTM capture) on the screener. Batch link parameter = the only attribution. The screener must never become a lead-gen surface.
6. **Suppression flags**: "No thanks" → `research_contact_suppressed=true` in the waitlist data model (CTO-owned). "Stop research" replies → same flag, honored within 24 hours.

---

## §10 Open Items

1. ~~Hosting decision (first-party vs. Typeform)~~ — **Resolved 2026-11-12: first-party** (CEO decision; no third-party processor, no BAA/DPA path).
2. Spanish translation — pending quota needs.
3. ~~"Invite to future studies" checkbox wording~~ — **covered: Q22b**; still include this instrument in the FIR-69 waitlist-channel amendment filing.
4. Pre-filled email link parameter requires CTO support on invitation email generation.
5. ~~Incentive confirmation~~ — **Resolved 2026-11-12: $75/session**.
6. Q11b on a self-serve form: confirm with PI that async administration of item 9 with the §4.3 phone-call-first SLA is acceptable for the exempt-determination filing (IRB reviewers sometimes prefer synchronous administration — if so, fallback is Q11a-only in-form plus item 9 asked live at session start).

---

**Document Owner**: UX Designer
**Last Updated**: 2026-11-26 (v1.5, restored — see provenance note)
**Related**: `ux-testing/waitlist-recruitment-materials.md`, `ux-testing/batch1-scheduling-docusign-kit.md`, `ux-testing/session-operations-guide.md`
