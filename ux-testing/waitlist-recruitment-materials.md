# Firstweeks — Waitlist-Recruitment Materials (Consent Variant)

**Study**: Firstweeks 30-Mother Pilot — User Testing (onboarding, daily check-in, escalation flow)
**Recruitment channel**: Public waitlist (per CEO decision on FIR-174, 2026-11-12)
**Supersedes for this channel**: `docs/phase-1-recruitment-kit.md` (OB-GYN-practice channel remains valid separately for clinician-side validation, FIR-12)
**IRB status**: Pending FIR-69 — this variant must be filed as an amendment/addendum before first send
**Version**: 1.5 (2026-11-26)

> **Provenance note (2026-11-26):** v1.0–v1.4 of this file lived in a prior workspace (`ux-testing/`) that was lost in a workspace reset. This v1.5 is restored from the v1.2 snapshot attached to [FIR-174](/FIR/issues/FIR-174) plus the documented v1.3/v1.4 fold-ins (CEO decisions 2026-11-12; plan v3.2 §8): incentive set to $75 everywhere, lifecycle emails restored as §2.8–2.9, identity-verification offer restored as §3.3, and the FIR-265 kit cross-reference in §6. Participant-facing copy is otherwise unchanged from the approved v1.2 text.

---

## Activation Gate (do not send anything before both are true)

| # | Condition | Verified where |
|---|-----------|----------------|
| 1 | [FIR-249](/FIR/issues/FIR-249) shipped — waitlist live and capturing signups | **DONE 2026-11-21** |
| 2 | [FIR-69](/FIR/issues/FIR-69) cleared — IRB determination received, **including waitlist-channel amendment** (§3 checklist) | CMO issue status = done + determination letter in hand (**in motion**, not yet received) |

Until both hold, these are prepared materials only. No research invitation may be sent, and no session may be scheduled, before condition 2 (IRB) clears.

---

## 0. Why a Variant Is Needed

The original materials assumed provider-mediated recruitment: a trusted clinician hands the mother a flyer, and her eligibility is clinically anchored. Waitlist recruitment removes both:

| Difference | OB-GYN channel (original) | Waitlist channel (this variant) |
|---|---|---|
| Trust source | Provider referral | Brand + quiz result experience (self-selected) |
| Eligibility basis | Self-report + provider context available | Self-attestation only (screener) |
| Prior data held | None | Email, quiz archetype, marketing consent |
| Contact basis | Practice introduction | Marketing email opt-in (waitlist consent flag) |
| Mental-health risk handling | Phone screen, human present | Self-serve form → requires async safety protocol |
| Clinical relationship | Practice exists as backstop | None — safety routing relies fully on our protocol |

Key implications baked into the materials below:

1. **Research invitation ≠ marketing email.** The waitlist consent flag covers product updates, not research participation. The invite must be a distinct, clearly labeled research communication with its own opt-out.
2. **Data separation.** Research participation data must never merge into the marketing CRM. New participant IDs (`FW-WL-XXX`), separate storage, separate retention.
3. **Async safety protocol.** A self-serve screener can surface elevated PHQ-2/GAD-2 or self-harm disclosure with no human present. On-screen crisis display + human follow-up SLAs are mandatory (see companion doc `ux-testing/waitlist-screening-screener.md` §4).
4. **No clinical claims.** Copy inherits FIR-249 guardrails: educational, not diagnostic; crisis resources never used as marketing.

---

## 1. Funnel Math and Batching (Target: 30 completed sessions)

Waitlist → eligible → scheduled → completed conversion is unpredictable. Invite in **batches of 150** and hold back until quota data arrives.

| Stage | Assumed rate | Per 150 invited | Note |
|---|---|---|---|
| Open invite email | 45% | ~68 | Subject: research invitation, not product update |
| Complete screener | 60% of openers | ~40 | ~5 min, mobile-first |
| Pass eligibility | ~50% | ~20 | 0-12 wk PP + first-time + 18+ filters hard |
| Schedule | 70% | ~14 | Calendly, nap-friendly slots |
| Complete session | 85% | ~12 | |

**Plan**: Batch 1 = 150. If <10 scheduled after 5 days, release Batch 2 = 150. Cap total invites at 600 unless CEO approves more. Screener hard-closes when scheduled sessions reach 36 (30 + 20% attrition buffer); late respondents get the waitlist-stay email (§2.3). Scheduling-link side closes at 33 booked — see `ux-testing/batch1-scheduling-docusign-kit.md` §2.

**Diversity floors (scaled to 30, from original quota table)**: C-section ≥8, assisted ≥3, formula/combo feeding ≥10, current MH treatment ≥5, non-white ≥12, income <$50k ≥4, rural ≥4, single/limited support ≥5. If a floor is unmet at 20 scheduled, pause general invites and run one targeted invite (§2.4) before opening the next batch.

**Weeks-PP drift risk**: waitlist members may age out of the 0-12 week window while queued. Batch invites weekly; never batch more than 2 weeks ahead of capacity. Screener auto-rejects >12 weeks (with a kind explanation, §2.3).

---

## 2. Email & In-App Templates

All sends from `research@firstweeks.app`. Plain-language, ≤150 words body where possible, no clinical claims, crisis resources included in any email referencing emotional health. Incentive: **$75** (CEO-confirmed 2026-11-12; $2,250 total for 30 sessions).

### 2.0 Pre-Screener Info Sheet (shown on the screener landing, before Q1)

The invitation email links here. Scrollable, skippable, no forced dwell time.

> **Firstweeks Research Study — Info Sheet**
>
> **Who we are**: The design team at Firstweeks. We're building a postpartum app for first-time mothers, and we need real experiences to build it right.
>
> **What you'd do**: A 5-minute eligibility survey now. If eligible and you choose to continue: one 60-minute session (video or phone) trying early designs and telling us what you think. **$75** compensation (paid whether or not you finish everything).
>
> **Why we ask about mood**: Some questions ask how you've been feeling. This is to keep you safe during the study, not to judge you. Whatever your answers, you can still participate or stop — your choice — and we'll share free support resources any time you want them.
>
> **Privacy**: Your research answers are stored separately from your waitlist profile, de-identified (you become a number like FW-WL-014), and never used for marketing or sold. Recordings, if you allow them, are used only to make transcripts.
>
> **Voluntary**: Skip any question. Stop any time. Withdraw your data within 30 days after your session. Saying no or quitting costs you nothing and never affects your waitlist spot.
>
> **Not medical care**: This is design research. Nothing here is medical advice. If you or your baby are in immediate danger, call 911. Support, always free and 24/7: 988 (call/text) · Text HOME to 741741 · Postpartum Support International 1-800-944-4773.
>
> **Questions first?** Email research@firstweeks.app — a human reads it.

### 2.1 Research Invitation (waitlist segment, batch send)

```
Subject: An invitation (research, not marketing) — $75 for 60 minutes

Hi [First name],

You joined the Firstweeks waitlist — thank you. Before we launch, we're
running research sessions with first-time mothers to make sure the app
actually helps, and we'd love your voice.

You may be eligible if:
- You're a first-time mom
- Your baby is 0-12 weeks old
- You have a smartphone

It's a 60-minute video or phone conversation about your real experience —
sleep, feeding, recovery, what support looks like. Compensation: $75.
It is design research, not medical care, and not a clinical service.
You can skip any question or stop anytime.

This is a one-time research invitation, separate from product updates.
[Take the 5-minute screener →]        [No thanks — product updates only]

If you or your baby are ever in immediate danger, call 911. 988 is the
Suicide & Crisis Lifeline (call or text, 24/7).

— [Name], UX Research team, Firstweeks
```

Design notes: the dual CTA gives a clean research-only opt-out (do not count as waitlist unsubscribe). The screener link must be unique per batch for source tracking.

### 2.2 Screener Reminder (day 3, non-responders only, once)

```
Subject: Last note about the research sessions

Hi [First name],

Quick last note — the screener for the Firstweeks research sessions
closes [date]. It takes about 5 minutes.

If the timing isn't right, no problem at all: you'll still get product
updates, and there may be future research chances.

[Take the screener →]

Warmly,
[Name], Firstweeks Research
```

### 2.3 Ineligible / Quota-Full / Aged-Out (one template, logic-picked line)

```
Subject: Thank you from the Firstweeks research team

Hi [First name],

Thank you for completing our screener. [Logic line — exactly one:]
- (not eligible now) "Based on your answers, this study isn't the right
  fit right now — the study is specifically for first-time mothers
  within 12 weeks of delivery."
- (quota full) "Response was amazing and this round is full. We'd love
  to include you if we open more sessions."
- (timing) "Your baby will be past 12 weeks when sessions run — you're
  exactly the mom this app is built for, just beyond this study's window."

Either way, your spot on the waitlist is unchanged and you'll hear about
launch first.

If things feel heavy right now, support is free and 24/7:
988 (call or text) · Postpartum Support International 1-800-944-4773

Thank you for being here early.
[Name], Firstweeks Research
```

### 2.4 Diversity-Top-Up Invite (targeted, small batch)

Same as §2.1 with an added honest paragraph:

```
A note on who we're looking for: we already have plenty of [over-represented
segment] voices signed up, and we specifically need to hear from [target
segment — e.g., moms recovering from C-sections, or moms without family
nearby] so the app works for everyone, not just some. If that's you, your
perspective is especially valuable.
```

### 2.5 Safety Follow-Up (human-sent, never automated — see screener §4)

Sent by the researcher (not the CRM) within the SLA, after a human has read the screener responses. Tone: care first, study second.

```
Subject: Checking in from Firstweeks

Hi [First name],

Thank you for being honest in our screener — that took courage, and we're
glad you told us how things really are.

Because you shared that things have been heavy, we wanted to make sure you
have real support, not just a study:
- 988 — Suicide & Crisis Lifeline (call or text, 24/7)
- Text HOME to 741741 — Crisis Text Line
- Postpartum Support International — 1-800-944-4773 (free, confidential,
  postpartum-specialist)
- If you or your baby are in immediate danger, call 911

You are absolutely still welcome in the study — participating or not will
never affect anything. If you'd like, I can call you first so we can talk
it through: [direct scheduling link] or reply with a good number/time.

Care about you, not just data,
[Name] — Firstweeks Research, [direct phone]
```

If the screener included self-harm disclosure (PHQ-9 item 9 > 0): do **not** send this template alone — phone call first per screener §4.3, email after successful contact.

### 2.6 In-App Invitation (waitlist surface, post-FIR-249, IRB-gated)

Only after FIR-69 clears. Shown to waitlist members logged into the acquisition surface. Because signups happened weeks or months ago, **never assume a birth** — the delivery-status gate comes first.

**Gate (before either variant):**

```
Before we continue — a quick update question, and only answer what
you're comfortable with:

How are things going for you and your family right now?

[ I had my baby ]   [ Still waiting ]   [ I'd rather not say ]
```

- **Still waiting** → no research invitation; hold until 3+ weeks after estimated due date, then one gentle re-invite maximum.
- **I'd rather not say** → suppress research outreach (30-day), app experience unchanged.
- Any loss disclosure anywhere in this flow → bereavement path (§5). Do not show the invitation.

**Variant A — signup indicated pregnancy (shown after due-date window passes):**

```
Hi [First name],

You joined the Firstweeks waitlist while you were expecting — we hope
you and your baby are doing well.

We're inviting a small group of first-time moms to help us shape the
app before launch. It's a 60-minute video conversation about your
real experience — what's hard, what's helping, what you wish existed.

- $75 thank-you gift card
- Nothing about the app changes whether you join — your spot on the
  waitlist and early access stay exactly the same
- Completely voluntary, and you can skip any question

Would you like to hear more? It takes 2 minutes to see if it's a fit.

[ Maybe — tell me more ]   [ Not right now ]
```

**Variant B — signup indicated already postpartum:**

```
Hi [First name],

Thanks for joining the Firstweeks waitlist. Before launch, we're
talking with first-time moms about what the early weeks are really
like — the sleep, the recovery, the worry, the moments that go well.

It's a 60-minute video conversation, and we pay $75 for your time.
Whether or not you join, your waitlist spot and early access are
completely unaffected.

[ See if it's a fit (2 min) ]   [ Not right now ]
```

**"Not right now"** → suppress 30 days, then one gentle re-invite maximum. **"Never"** (secondary link under "Not right now") → permanent research suppression. Both links route to the info sheet (§2.0).

### 2.7 Waitlist Confirmation-Page Snippet (passive opt-in, optional)

For the "you're on the list" confirmation page in [FIR-249](/FIR/issues/FIR-249) (optional placement; ship only after the IRB determination covers this placement):

> **Are you a first-time mom with a baby under 12 weeks?**
> Our research team is inviting a small group of waitlist members to help shape the app in 60-minute feedback sessions (paid). Entirely optional, separate from the waitlist, and never used for marketing. [Learn more →] [No thanks]

"No thanks" sets the research-suppression flag (`research_contact_suppressed=true`, §4) — that email is never contacted about research again. Do not ask CTO to add this placement preemptively; it is P2.

### 2.8 Selection / Consent + Scheduling Confirmation (after qualified screener)

Sent once a screener is reviewed and the participant is selected for the round. This is the handoff into the DocuSign envelope and scheduling link (see `ux-testing/batch1-scheduling-docusign-kit.md` §1, §2).

```
Subject: You're in — let's pick a time

Hi [First name],

You're selected for a Firstweeks testing session — thank you. Two quick
steps:

1. Review and sign the consent form (about 5 minutes, includes a short
   addendum about waitlist recruitment): {consent_link}
2. Pick a time that works for you — evenings and weekends available:
   {scheduling_link}

Before the call, you'll get a reminder with the video link. If your baby
needs you mid-session, that's completely fine — we can pause or
reschedule. Feeding, soothing, and breaks during the call are all normal
here.

If you need to reschedule, just reply to this email. You can reschedule
up to two times.

— {moderator_name}, Firstweeks Research
```

Design notes: consent **before** scheduling link so the completion redirect can land the signer directly on the scheduling page (kit §1.1). No urgency language; no deadline.

### 2.9 T-24h Session Reminder (what to expect)

Sent from the research sender ~24 hours before the session (Calendly also sends its own calendar notification; do not stack more than one research email here).

```
Subject: Tomorrow — your Firstweeks session at {time}

Hi [First name],

Looking forward to tomorrow at {time}. Join link: {session_link}
(We'll also text {phone} if anything changes on our end.)

What to expect:
- About 60 minutes, video or phone — whatever you picked
- You'll try parts of the app and say what you think out loud
- No preparation, nothing to install, no wrong answers

Baby logistics: if your baby is awake, feeding, or fussy tomorrow —
just bring them along. Feeding, soothing, and breaks during the call
are completely normal here. We can pause or split the session across
two calls if needed.

If tomorrow stops working, reply and we'll move it — no explanation
needed. Your session credit stays reserved.

Warmly,
{moderator_name}, Firstweeks Research
```

---

## 3. Consent Addendum — Waitlist-Recruited Participants

One page, attached to the master consent form (`docs/consent-form-template.md`). Everything in the master form applies; this addendum only covers what is different because recruitment came through the public waitlist. It ships as **document 2** of the DocuSign envelope (see `ux-testing/batch1-scheduling-docusign-kit.md` §1).

```
ADDITIONAL INFORMATION — WAITLIST-RECRUITED PARTICIPANTS
(Read together with the main consent form)

1. HOW WE REACHED YOU
You received this invitation because you joined the Firstweeks public
waitlist (for example, after completing our quiz). You were not referred
by a doctor or clinic. Your eligibility for this study is based on the
answers you give in our screening questionnaire, not on medical records.

2. YOUR EXISTING FIRSTWEEKS DATA
When you joined the waitlist, Firstweeks may already hold your email
address and any quiz answers you chose to give. Joining this study is a
separate choice:
   - Study data (screening answers, session recordings, transcripts) is
     stored separately from marketing data, under a research ID
     (e.g., FW-WL-014) and is never used for marketing.
   - Your marketing preferences are unaffected. Declining or leaving the
     study does not change your waitlist spot or emails.
   - You may withdraw study consent without unsubscribing from product
     emails, and vice versa. Each has its own opt-out.

3. SELF-ATTESTED ELIGIBILITY
Because no clinic is involved, we rely on your honest answers about
delivery timing and history. If any answer materially changes (for example
you realize your baby is older than 12 weeks), tell us — it will not
penalize you; we will simply re-check eligibility.

4. SAFETY WITHOUT A CLINIC BACKSTOP
There is no provider relationship between you and Firstweeks. We are not
your medical provider and cannot give medical advice. If screening or a
session suggests you need clinical support, we will share resources
(988, Crisis Text Line, PSI 1-800-944-4773) and, with your permission,
help connect you. We are mandated reporters: if you disclose imminent
risk of harm to yourself or your baby, we must contact emergency services.

5. CONTACT PREFERENCES FOR THIS STUDY
Research contacts come from research@firstweeks.app, separate from product
emails. You can stop research contact at any time by replying "stop
research" — it does not affect your waitlist membership.

Acknowledged: __________________  Participant signature: ________________  Date: ______
```

**3.3 Optional identity verification (offer, never require).** Because no practice confirms delivery details, eligibility is self-attested (addendum §3, screener Q2b cross-check). At session start — never earlier — the moderator may offer: "If you'd like, you can show any part of a hospital discharge summary or the corner of a birth certificate that shows your baby's date of birth, with everything else covered. Totally optional — if you'd rather not, we simply go with what you shared." A declined offer changes nothing: proceed on attestation, record nothing, never screenshot. The redacted-DOB document, if shown, is viewed live on camera only and never recorded as a file.

**IRB amendment checklist (file with FIR-69 determination package):**
- [ ] Add waitlist recruitment as Channel B (provider channel = Channel A) to recruitment plan
- [ ] Attach this addendum to the master consent form
- [ ] Attach self-serve screener (`ux-testing/waitlist-screening-screener.md`) as instrument
- [ ] Describe async safety protocol (screener §4) — IRBs care most about this for online recruitment
- [ ] Bereavement message (§5) reviewed by clinical advisor
- [x] Confirm incentive amount against approved pilot budget ($75/session, $2,250 total — CEO, 2026-11-12)
- [ ] Data-flow diagram: waitlist CRM vs research store (separation per §3.2)

---

## 4. Data and Ops Rules

- **Participant IDs**: `FW-WL-001`+ (distinct series from OB-GYN-channel `FW-MOM-001`+, so the two channels can be compared in synthesis).
- **Tracking sheet**: reuse the column set from `docs/phase-1-recruitment-kit.md` tracking section, add `Channel = waitlist` and `Batch = 1..4`.
- **No PHI in analytics or logs** — mirrors the FIR-249 constraint on quiz data; screener responses (including PHQ-2/GAD-2 and any item-9 content) never enter product analytics.
- **Retention**: research data 3 years post-study then destroyed (matches master consent). Waitlist CRM row follows the marketing policy (24-month proposal, FIR-251).
- **Sender**: research emails only from `research@firstweeks.app`; never batch-send §2.5 from marketing tooling.
- **Access**: screener responses visible only to the researcher + PI. Safety-flagged rows must be reviewed by the PI within 24h.

---

## 5. Bereavement / Sensitivity Path (waitlist channel)

Waitlist members signed up weeks or months ago — some while pregnant. Some will have lost the baby. Receiving a "moms with babies 0-12 weeks" research invitation in that circumstance is the single worst failure mode of this channel. The path below triggers on the in-app delivery-status gate (§2.6), the screener delivery-status question, any free-text disclosure, or a direct reply.

If a waitlist member indicates at any point that the baby did not survive, or that they are not the right person to ask:

1. **Immediately suppress** all research AND marketing outreach (`research_contact_suppressed=true`, permanent, unless they opt back in).
2. Send one compassionate message, once, human-sent (never automated):

```
Subject: We're so sorry

Hi [First name],

We saw your note, and we are so sorry for your loss. There is nothing
about this app you need to do, now or ever.

If it would help, these are free, confidential, and specifically for
pregnancy and infant loss:
  • Postpartum Support International: 1-800-944-4773 (say "loss" when prompted)
  • 988 — Suicide & Crisis Lifeline, call or text, anytime

You will not receive further outreach from us unless you ask.

Take care,
[Name], Firstweeks
```

3. Log the suppression event with a reason code only — never the disclosure content. Access to the disclosure text is restricted to the study coordinator + PI.
4. The bereavement message copy must be reviewed by the clinical advisor before first use (IRB amendment checklist, §3).

**Never re-contact** a bereaved member about research, product launches, or win-back campaigns unless they explicitly opt back in.

---

## 6. Open Items (owners)

| Item | Owner | Status / Gate |
|---|---|---|
| IRB amendment approval for waitlist channel | UX (file) / CMO (FIR-69) | Required before first send — determination in motion (budget approved 2026-11-21) |
| ~~Confirm incentive per pilot budget~~ | CEO | **Resolved 2026-11-12: $75/session, $2,250 total** |
| ~~Waitlist export with consent-flag filter + batch unsubscribe handling~~ | CTO | **Resolved 2026-11-26 via [FIR-261](/FIR/issues/FIR-261)** |
| Scheduling link + DocuSign template with addendum attached | UX | **Spec ready** — `ux-testing/batch1-scheduling-docusign-kit.md` v1.1; human account-prep (kit §5 A) may proceed now, template build waits for T+0 (kit §5 B) |
| Confirm no research emails route through marketing automation | CTO/CMO | Before Batch 1 |
| Screener form-endpoint build + internal safety-path pilot test | CTO | Before Batch 1 (first-party hosting per CEO decision 2026-11-12) |

---

**Document Owner**: UX Designer
**Last Updated**: 2026-11-26 (v1.5, restored — see provenance note)
**Related**: `ux-testing/waitlist-screening-screener.md`, `ux-testing/batch1-scheduling-docusign-kit.md`, `ux-testing/session-operations-guide.md`, `docs/consent-form-template.md`, `docs/phase-1-recruitment-kit.md`
