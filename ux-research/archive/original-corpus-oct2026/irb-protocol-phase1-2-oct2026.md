# Firstweeks — IRB Protocol for Phase 1-2 User Research

**Study Title**: Understanding First-Time Mothers' Postpartum Recovery Needs for Digital Health Tool Design
**Principal Investigator**: [UX Designer Name], Firstweeks
**IRB Classification**: Expedited (Category 7: Research on individual or group characteristics or behavior)
**Risk Level**: Minimal
**Vulnerable Population**: Pregnant/postpartum women (45 CFR 46 Subpart B)

---

## 1. Study Purpose

To understand first-time mothers' needs, fears, and workflows during the postpartum period (0-12 weeks) to inform the design of Firstweeks, a digital health application for postpartum recovery tracking and support. Secondary aim: understand clinician workflow needs for a companion dashboard.

---

## 2. Research Questions

### Primary (Mothers)
1. What delivery details, feeding method, and mental health baseline information are mothers willing to share during onboarding?
2. What daily check-in questions feel relevant vs. generic based on recovery profile?
3. How should escalation alerts be presented to reduce anxiety while maintaining actionability?
4. What makes a provider referral feel "warm" vs. cold/clinical?
5. What are mothers' preferences for sharing data with their OB-GYN/midwife?

### Secondary (Clinicians)
1. What escalation data do OB-GYNs/midwives need to triage efficiently?
2. What are clinically valid thresholds for sleep, mood, feeding, and physical escalation triggers?
3. How should patient-reported data be presented alongside clinical context?
4. What liability concerns exist for digital health tool integration?

---

## 3. Study Design

### Phase 1: Concept Validation (Weeks 1-2)
| Activity | Method | Participants | Duration |
|----------|--------|--------------|----------|
| Semi-structured interviews | Remote (Zoom) or in-home | 8-10 first-time mothers (2-8 weeks PP) | 60 min |
| Card sorting | Remote (OptimalSort/Maze) | 8 mothers | 20 min |
| Clinician interviews | Remote (Zoom) | 3-5 OB-GYNs/midwives | 45 min |

### Phase 2: Low-Fi Usability (Weeks 3-4)
| Activity | Method | Participants | Duration |
|----------|--------|--------------|----------|
| Clickable Figma prototype testing | Remote (Zoom + screen share) | 20 mothers (5 per persona) | 45 min |
| Escalation preference test | Unmoderated (Maze) + moderated follow-up | 10 mothers (unmoderated) + 5 (moderated) | 10 min + 15 min |
| Accessibility audit | Expert review | N/A | Concurrent |

---

## 4. Participant Recruitment

### Inclusion Criteria (Mothers)
- First-time mother
- Delivered within last 12 weeks (Phase 1: 2-8 weeks; Phase 2: 2-12 weeks)
- Age 18-45
- English-speaking
- Owns smartphone (iOS or Android)
- Able to provide informed consent

### Inclusion Criteria (Clinicians)
- Licensed OB-GYN, CNM, or NP/PA in women's health
- Currently sees ≥20 postpartum patients/month
- Uses EHR in clinical practice

### Exclusion Criteria
- Current suicidal ideation (PHQ-9 item 9 > 0 at screening)
- Active psychosis or mania
- Unable to consent
- Participating in conflicting postpartum research

### Recruitment Strategies
- Hospital postpartum unit flyers (3 partner hospitals)
- Midwifery practice referrals (2 practices)
- La Leche League chapter announcements (2 chapters)
- Postpartum Support International chapter referrals (2 chapters)
- Targeted social media ads (IRB-approved language)
- Snowball sampling from enrolled participants

### Screening Process
1. Initial interest form (Qualtrics) — collects demographics, delivery info, contact
2. Phone screen (15 min) — confirms eligibility, administers PHQ-2 + GAD-2 for safety
3. If PHQ-2 ≥ 3 or GAD-2 ≥ 3 → provide crisis resources, offer warm handoff to PSI helpline, do not exclude but flag for safety monitoring
4. Schedule session, send consent form (DocuSign)

---

## 5. Procedures

### 5.1 Semi-Structured Interviews (Mothers)
**Format**: Remote (Zoom) preferred; in-home if requested
**Duration**: 60 minutes
**Structure**:
1. Consent verification + crisis resource review (5 min)
2. Context & daily reality (10 min)
3. Current tools & workarounds (10 min)
3. Onboarding concept reaction + card sort activity (15 min)
4. Daily check-in concept (10 min)
5. Escalation UI tone preference (10 min)
6. Provider matching & clinician sharing (10 min)
7. Wrap-up + compensation (5 min)

**Materials**: Discussion guide (`ux-research/interview-guide-moms.md`), card sort deck (30 question cards), 3 escalation tone examples

### 5.2 Card Sorting (Daily Check-in Questions)
**Platform**: OptimalSort or Maze
**Method**: Open card sort
**Cards**: 30 potential questions across 6 domains (sleep, mood, feeding, physical, baby, practical)
**Task**: "Group these questions in a way that makes sense to you. Name each group."
**Follow-up**: Rate each question: "Would you answer this daily? Weekly? When relevant? Never?"

### 5.3 Clinician Interviews
**Format**: Remote (Zoom)
**Duration**: 45 minutes
**Structure**:
1. Consent verification (5 min)
2. Current postpartum workflow (10 min)
3. Dashboard concept reaction (10 min)
4. Escalation thresholds & clinical validity (10 min)
5. Referral workflow & warm handoff (5 min)
6. Integration, liability, adoption barriers (5 min)

### 5.4 Low-Fi Usability Testing
**Prototype**: Clickable Figma (3 flows: Onboarding, Daily Check-in, Escalation)
**Platform**: Zoom + Figma prototype link
**Duration**: 45 minutes
**Tasks**:
1. Onboarding: Set up profile (C-section, combo feeding, anxiety history)
2. First check-in: Complete 5 questions
3. Escalation: Respond to sleep banner after 5 days poor sleep
4. Provider matching: Find and message sleep specialist
5. Settings: Change check-in time

**Metrics**: Task success, time, SUS, qualitative (confusion, trust, anxiety)

### 5.5 Escalation Preference Test
**Platform**: Maze (unmoderated) + Zoom (moderated follow-up)
**Stimuli**: 4 static escalation banner variants (Clinical, Supportive, Action, Minimal)
**Measures**: Immediate reaction (5-pt), action intent, perception scales, forced choice, element ratings

---

## 6. Risks & Mitigations

### 6.1 Psychological Distress
**Risk**: Discussing postpartum mental health may trigger anxiety, sadness, or traumatic memories
**Likelihood**: Low-Medium
**Mitigations**:
- Crisis resource sheet provided before, during, after every session
- PHQ-2/GAD-2 administered at screening; participants with elevated scores offered warm handoff to Postpartum Support International (1-800-944-4773)
- "Skip any question" and "Stop anytime" explicitly stated at start and throughout
- Interviewers trained in trauma-informed interviewing
- Clinical psychologist on call for consultation

### 6.2 Suicidality Detection
**Risk**: Participant discloses suicidal ideation during interview or via PHQ-9 item 9
**Likelihood**: Low
**Mitigations**:
- Screening includes PHQ-2; if ≥3, administer full PHQ-9
- If PHQ-9 item 9 > 0 at any point → immediate safety protocol:
  1. Interviewer stays on call, validates, provides 988 + Crisis Text Line
  2. If imminent risk → 911 with participant location
  3. Study coordinator follows up within 1 hour
  4. Clinical backup (partner clinician) notified
- All staff complete QPR or similar gatekeeper training

### 6.3 Privacy & Confidentiality
**Risk**: Disclosure of sensitive health information (mental health, feeding struggles, birth trauma)
**Mitigations**:
- All data de-identified in analysis (participant IDs only)
- Recordings stored on encrypted HIPAA-compliant platform (Zoom cloud + Otter.ai with BAA)
- Transcripts scrubbed of identifiers before coding
- Consent forms stored separately from research data
- No PHI in analytics platforms (Mixpanel/Amplitude)
- Data retention: 3 years post-study, then secure destruction

### 6.4 Mandated Reporting
**Risk**: Disclosure of child abuse/neglect or imminent harm to self/others
**Mitigations**:
- Clear protocol in interviewer guide
- Interviewer informs participant at consent: "I'm required to report if I believe you or your baby are in danger"
- Clinical backup available for consultation on reporting decisions

---

## 7. Data Management

### Data Collection
| Data Type | Storage | Access |
|-----------|---------|--------|
| Recordings (Zoom) | Encrypted cloud (Zoom + Otter) | PI, Research Assistant |
| Transcripts (de-identified) | Encrypted drive (Dovetail) | Research team |
| Quantitative (Maze, OptimalSort) | Platform export → encrypted drive | Research team |
| Consent forms (DocuSign) | DocuSign vault | PI only |
| Screening data | Qualtrics → encrypted drive | PI, RA |

### De-identification
- Participant IDs: FW-MOM-001, FW-CLIN-001
- Remove: Names, locations, provider names, specific dates
- Generalize: "3 weeks PP" not "delivered March 15", "Midwest hospital" not "Mercy Hospital St. Louis"

### Data Sharing
- No individual-level data shared outside research team
- Aggregate findings only in reports
- Quotes anonymized (Persona + week PP only, e.g., "Sarah, 3 weeks PP")

---

## 8. Informed Consent

### Key Elements
- Purpose: Design research, not clinical care
- Voluntary: Can withdraw anytime, no penalty
- Procedures: What happens in each activity
- Risks: Emotional discomfort, privacy breach (mitigated)
- Benefits: Indirect (better future tools), $75-150 compensation
- Confidentiality: HIPAA-level protections, de-identification
- Crisis resources: Provided in consent form and verbally
- Contact: PI email/phone, IRB office
- Mandated reporting disclosure

### Consent Process
1. Information sheet sent via email after screening
2. Verbal consent at start of session (recorded)
3. DocuSign for written consent (HIPAA-compliant)
4. Separate consent for recording
5. Separate consent for clinician data sharing (clinicians only)

---

## 9. Compensation

| Activity | Amount | Method |
|----------|--------|--------|
| Mother interview (60 min) | $75 | Gift card (Target/Amazon) or Venmo |
| Card sort (20 min) | $25 | Gift card |
| Usability test (45 min) | $100 | Gift card |
| Escalation test unmoderated (10 min) | $25 | Gift card |
| Escalation test moderated (15 min) | $50 | Gift card |
| Clinician interview (45 min) | $200 or CME | Check or CME credit |

**Payment timing**: Within 5 business days of session completion

---

## 10. Safety Monitoring

### Daily Monitoring (During Pilot Phase Only)
- Automated flag if PHQ-9 item 9 > 0 or crisis button pressed
- Study coordinator reviews flags within 1 hour
- Clinical backup on call for urgent concerns

### Data Safety Monitoring Board (DSMB)
- **Composition**: 1 Ob-Gyn, 1 Perinatal Psychiatrist, 1 Bioethicist, 1 Patient Advocate
- **Frequency**: Monthly during active enrollment; weekly during pilot
- **Review**: Safety events, protocol deviations, dropout rates, PHQ-9 trends

### Adverse Event Reporting
- **Serious**: IRB within 24 hours, sponsor within 48 hours
- **Non-serious**: IRB at continuing review
- **Unanticipated problems**: IRB within 7 days

---

## 11. Timeline

| Week | Milestone |
|------|-----------|
| 1 | IRB submission |
| 2 | IRB approval; begin recruitment |
| 3-4 | Phase 1 interviews + card sort + clinician interviews |
| 4-5 | Build low-fi prototype in Figma |
| 5 | Internal pilot + accessibility audit |
| 6-7 | Phase 2 low-fi usability (20 moms) |
| 6-7 | Escalation preference test (10 moms) |
| 8 | Analyze Phase 1-2 findings |
| 9 | Iterate prototype for high-fi |

---

## 12. Budget (Research Only)

| Item | Cost |
|------|------|
| Participant incentives (58 sessions) | $7,500 |
| Clinician incentives (8 × $200) | $1,600 |
| Tools (Dovetail, Mixpanel, Maze, OptimalSort, Zoom, DocuSign) | $1,200 |
| Recruitment (ads, partner fees) | $2,000 |
| Researcher time (0.5 FTE × 14 weeks) | $28,000 |
| **Total** | **~$40,300** |

---

## 13. References & Attachments

**Attachments**:
- A. Mother Interview Guide (`ux-research/interview-guide-moms.md`)
- B. Clinician Interview Guide (`ux-research/interview-guide-clinicians.md`)
- C. Card Sort Cards (`ux-research/card-sort-checkin-questions.md`)
- C. Escalation Preference Test Stimuli (`ux-research/escalation-preference-test.md`)
- D. Low-Fi Prototype Specs (`ux-prototypes/low-fi-prototypes.md`)
- E. Consent Form Template
- F. Crisis Resource Sheet
- G. Safety Protocol Quick Reference Card
- G. Screening Script

**Regulatory References**:
- 45 CFR 46 (Common Rule)
- 21 CFR 50/56 (FDA - not applicable, non-device)
- HIPAA Privacy Rule (45 CFR 164)
- APA Ethics Code (Standard 8)
- ACOG Committee Opinion No. 757: Screening for Perinatal Depression

---

## 14. Investigator Assurance

I certify that:
- This protocol accurately represents the planned research
- I will not begin enrollment until IRB approval
- I will report unanticipated problems and adverse events per policy
- I will obtain continuing review approval before expiration
- All study personnel have completed CITI human subjects training

**Signature**: _________________________ **Date**: ___________

**PI Name**: [UX Designer Name]
**Title**: UX Designer, Firstweeks
**Email**: [email]
**Phone**: [phone]