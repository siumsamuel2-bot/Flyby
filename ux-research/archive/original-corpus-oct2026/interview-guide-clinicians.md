# Firstweeks — Interview Guide: Clinicians (OB-GYNs, Midwives, NPs)

**Duration**: 45 minutes  
**Format**: Remote (Zoom)  
**Participants**: 3-5 clinicians seeing postpartum patients  
**Incentive**: $200 or CME credit  
**Recording**: Audio + video (with consent)

---

## Recruitment Criteria

| Criteria | Target |
|----------|--------|
| Role | 2 OB-GYNs, 2 Midwives/CNMs, 1 NP/PA |
| Practice type | Hospital (2), Private group (2), Community health (1) |
| Patient volume | >20 postpartum visits/month |
| EHR | Epic (2), Athena (1), eClinicalWorks (1), Other (1) |
| Current tech | Portal messaging (all), Remote monitoring (1), Apps recommended (2) |

---

## Interview Structure

### 0. Setup & Context (5 min)
- [ ] Verify recording consent
- [ ] "We're building a patient-facing postpartum app with a clinician dashboard. You're the expert on what's useful."
- [ ] Review compensation/CME

---

### 1. Current Postpartum Workflow (10 min)

**Goal**: Understand the 6-week visit reality — time, data gaps, pain points.

> "Walk me through a typical 6-week postpartum visit. What do you ask? What do you wish you knew beforehand?"

**Probes**:
- How much time do you actually have? (15 min? 20? 30?)
- What do patients *tell* you vs. what you *need* to know?
- What falls through the cracks? (Mental health? Feeding? Physical recovery? Sleep?)
- How do you currently screen for PPD/PPA? (PHQ-9? Edinburgh? Conversation?)
- What's your workflow when someone screens positive?
- Do patients bring data? (Apps, notes, spreadsheets?) What's useful vs. noise?
- What do you *not* have time to address but wish you could?

**Listen for**: Time constraints, screening compliance, referral friction, documentation burden.

---

### 2. Dashboard Concept Reaction (10 min)

**Goal**: Validate the clinician dashboard concept before designing.

> "Imagine a dashboard showing your postpartum patients who've been using an app. It flags: 'Sarah — 6 days <4hr sleep, PHQ-9: 14, incision pain 7/10.' You see this *before* her visit or between visits. Reaction?"

**Probes**:
- Triage view: What columns matter? (Patient name, trigger, trend sparkline, acuity badge, last check-in, action buttons)
- Patient detail: What do you need to see? (14-day trends, free-text "what's hardest", clinical context, EHR summary)
- Actions: What one-click actions? (Message patient, Schedule visit, Refer to specialist, Add note, Dismiss)
- Would you use this *between* visits? During visits? Only at 6-week?
- How many patients could you realistically monitor this way?
- What's the liability concern? (If you see a flag and don't act?)

---

### 3. Escalation Thresholds & Clinical Validity (10 min)

**Goal**: Define clinically meaningful triggers — not noise.

> "Help us set the right thresholds. We don't want to alert you for normal postpartum struggle."

**Review proposed triggers** (show list, get clinical judgment):
| Trigger | Proposed Threshold | Your Threshold? | Action? |
|---------|-------------------|-----------------|---------|
| Sleep | <4 hrs fragmented × 5+ days | | Flag / Refer / Monitor |
| Mood (PHQ-2) | ≥3 × 3+ days | | |
| Mood (PHQ-9) | ≥10 (moderate) | | |
| Mood (PHQ-9) | ≥15 (moderately severe) | | |
| Mood (PHQ-9 item 9) | >0 (self-harm) | | **Immediate crisis** |
| Anxiety (GAD-2) | ≥3 × 3+ days | | |
| Feeding pain | ≥7/10 × 2+ days | | |
| Wet diapers | <6/day × 2+ days | | |
| Incision redness/swelling | Patient-reported + fever | | |
| Heavy bleeding | >1 pad/hr × 2+ hrs | | |

**Probes**:
- Which are "flag for review" vs. "page me now"?
- What's missing? (Blood pressure? Weight? Edema?)
- How do you want trends displayed? (Sparklines? Tables? Percent change?)
- False positive tolerance? (Accept 20% false alarms to catch 90% true?)

---

### 4. Referral & Warm Handoff (5 min)

**Goal**: Make specialist referrals actually happen.

> "When you refer to lactation / perinatal psych / pelvic floor PT / sleep — what makes it work? What fails?"

**Probes**:
- What info do you send with the referral? What do you wish you could send?
- "Warm handoff" — patient gets a direct message from specialist saying "Dr. Smith sent me your info, I have Thursday 2pm" — valuable?
- Do you have a curated network? How do you maintain it?
- Would you trust *our* vetted network? What vetting matters? (Perinatal training, insurance, availability, outcomes)
- Feedback loop: Do you hear back from specialists? Want to?

---

### 5. Workflow Integration & Adoption (5 min)

**Goal**: Fit into existing systems, not create new logins.

**Probes**:
- EHR integration: Must-have? Nice-to-have? (FHIR? SMART on FHIR? PDF to chart?)
- Single sign-on? (SAML, OAuth)
- Mobile vs. desktop — where do you chart?
- Alerts: In-EHR inbox? Email? Text? Dashboard badge?
- What would make you *stop* using it?
- What would make you recommend it to colleagues?

---

### 6. Liability, Consent & Ethics (5 min)

**Goal**: Surface legal/ethical boundaries early.

**Probes**:
- If the app flags suicide risk (PHQ-9 item 9 >0) and patient doesn't respond — what's your duty?
- Patient consents to share data with you. Revokes consent mid-pregnancy. What happens?
- App suggests "contact your provider" — patient doesn't. Bad outcome. Liability?
- Data retention: How long do you need access? Post-discharge?
- Minor patients (under 18) — parental access vs. teen confidentiality?

---

### 7. Magic Wand & Wrap (5 min)

> "Perfect world: What does the ideal clinician tool for postpartum look like? What should we *never* build?"

**Final**:
- Interest in pilot? (5 patients, 6 weeks, dashboard access)
- Preferred contact for follow-up
- CME credit processing

---

## Note-Taking Template

| Section | Key Quotes | Workflow Pain Points | Dashboard Requirements | Threshold Decisions | Liability Concerns |
|---------|------------|----------------------|------------------------|---------------------|-------------------|
| Current Workflow | | | | | |
| Dashboard Concept | | | | | |
| Escalation Thresholds | | | | | |
| Referrals | | | | | |
| Integration | | | | | |
| Liability | | | | | |

---

## Analysis Tags

#dashboard/triage #dashboard/detail #dashboard/actions #thresholds/sleep #thresholds/mood #thresholds/feeding #thresholds/physical #thresholds/crisis #referrals/warm #referrals/network #integration/ehr #integration/sso #liability/duty #liability/consent #workflow/time #adoption/barriers