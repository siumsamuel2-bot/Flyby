# Firstweeks — IRB Submission Package

**Study Title**: Understanding First-Time Mothers' Postpartum Recovery Needs for Digital Health Tool Design
**Protocol Version**: 1.0
**Date**: [Current Date]
**Principal Investigator**: [UX Designer Name], Firstweeks UX Designer
**IRB Classification**: Expedited Review (45 CFR 46.110 Category 7)
**Risk Level**: Minimal
**Vulnerable Population**: Pregnant/Postpartum Women (45 CFR 46 Subpart B)

---

## 1. STUDY SUMMARY

### 1.1 Purpose
To understand first-time mothers' needs, fears, and workflows during the postpartum period (0-12 weeks) to inform the design of Firstweeks, a digital health application for postpartum recovery tracking and support. Secondary aim: understand clinician workflow needs for a companion dashboard.

### 1.2 Study Design
Multi-method qualitative study with three concurrent components:
- **Component A**: Semi-structured interviews (8-10 first-time mothers, 3-5 clinicians)
- **Component B**: Remote card sorting exercise (8 mothers)
- **Component C**: Escalation UI preference test (10 mothers unmoderated + 5 moderated)

### 1.3 Duration
- Phase 1 (Concept Validation): 4 weeks post-IRB approval
- Total participant burden: 60 min (mothers), 45 min (clinicians), 20 min (card sort), 10 min (preference test)

### 1.4 Locations
- Remote (Zoom/phone) for all interviews and tests
- In-home option available for local participants (within 30 miles of [city])

---

## 2. PARTICIPANT POPULATION

### 2.1 Inclusion Criteria — Mothers
- First-time biological mother
- Delivered within last 12 weeks (Phase 1: 2-8 weeks for interviews; 2-12 weeks for pilot)
- Age 18-45
- English-speaking
- Owns smartphone (iOS or Android)
- Able to provide informed consent

### 2.2 Inclusion Criteria — Clinicians
- Licensed OB-GYN, CNM, or NP/PA in women's health
- Currently sees ≥20 postpartum patients/month
- Uses EHR in clinical practice

### 2.3 Exclusion Criteria
- Current suicidal ideation (PHQ-9 item 9 > 0 at screening)
- Active psychosis or mania
- Unable to consent
- Participating in conflicting postpartum research

### 2.4 Recruitment Targets (Quota Sampling)

| Characteristic | Target | Rationale |
|----------------|--------|-----------|
| **Total Mothers** | 8-10 | Saturation for qualitative themes |
| **Weeks Postpartum** | 2-4 wks: 4, 5-8 wks: 4 | Capture early vs. later postpartum |
| **Delivery Type** | Vaginal: 4, C-section: 3, Assisted: 2-3 | Clinical variation |
| **Feeding Method** | EBF: 3-4, Combo: 3-4, Formula: 3-4 | Feeding variation |
| **MH History** | None: 3-4, Prior: 3-4, Current: 2-3 | Mental health variation |
| **Age** | 18-26: 3, 27-35: 4, 36-45: 3 | Age diversity |
| **Race/Ethnicity** | Non-white ≥ 4 | Racial diversity |
| **Income** | <$50k ≥ 3 | Socioeconomic diversity |
| **Support** | Single/limited ≥ 3 | Support system variation |
| **Clinicians** | 3-5 (OB-GYN: 2, CNM: 2, NP/PA: 1) | Practice diversity |

---

## 3. PROCEDURES

### 3.1 Screening (15 minutes, phone)
1. Verify eligibility criteria
2. Administer PHQ-2 + GAD-2 (safety screen)
3. If PHQ-2 ≥ 3 or GAD-2 ≥ 3: Provide crisis resources, offer warm handoff to PSI helpline, flag for interviewer awareness (do not exclude)
4. Schedule interview, send consent form (DocuSign)

### 3.2 Mother Interview (60 minutes, Zoom/in-home)
**Structure** (see `interview-guide-moms.md`):
1. Consent verification + crisis resource review (5 min)
2. Context & daily reality (10 min)
3. Current tools & workarounds (10 min)
4. Onboarding concept reaction + card sort activity (15 min)
5. Daily check-in concept (10 min)
6. Escalation UI tone preference (10 min)
7. Provider matching & clinician sharing (10 min)
8. Wrap-up + compensation (5 min)

**Materials**: Discussion guide, 30 card sort cards, 3 escalation tone examples

### 3.3 Card Sorting (20 minutes, remote)
**Platform**: OptimalSort or Maze
**Method**: Open card sort with 30 questions across 6 domains
**Follow-up**: Frequency rating for each question (Daily/2-3x week/Weekly/When relevant/Never)
**Analysis**: Similarity matrix → question families → frequency-ranked framework

### 3.4 Clinician Interview (45 minutes, Zoom)
**Structure** (see `interview-guide-clinicians.md`):
1. Current postpartum workflow (10 min)
2. Dashboard concept reaction (10 min)
3. Escalation thresholds & clinical validity (10 min)
4. Referrals & warm handoff (5 min)
5. Integration & adoption (5 min)
6. Liability & ethics (5 min)

### 3.5 Escalation Preference Test (10 min unmoderated + 15 min moderated)
**Platform**: Maze (unmoderated) + Zoom (moderated)
**Stimuli**: 4 static escalation banner variants (Clinical, Supportive, Action, Minimal)
**Measures**: Immediate reaction (5-pt), action intent, perception scales, forced choice, element ratings
**Moderated follow-up**: 5 participants, 15 min each (deep dive on "why")

---

## 4. RISKS & MITIGATIONS

### 4.1 Psychological Distress (Low-Medium Likelihood)
**Risk**: Discussing postpartum mental health may trigger anxiety, sadness, traumatic memories
**Mitigations**:
- Crisis resource sheet provided before, during, after every session
- PHQ-2/GAD-2 at screening; elevated scores → warm handoff to PSI (1-800-944-4773)
- "Skip any question" and "Stop anytime" explicitly stated at start and throughout
- Interviewers trained in trauma-informed interviewing
- Clinical psychologist on call for consultation

### 4.2 Suicidality Detection (Low Likelihood)
**Risk**: Participant discloses suicidal ideation (PHQ-9 item 9 > 0)
**Mitigations**:
- Screening includes PHQ-2; if ≥3, administer full PHQ-9 at interview start
- If PHQ-9 item 9 > 0 at any point → immediate safety protocol:
  1. Interviewer stays on call: "Thank you for trusting me. You matter."
  2. Provide 988 + Crisis Text Line (HOME to 741741) + PSI (1-800-944-4773)
  2. Assess imminence: "Are you thinking of acting on these thoughts right now?"
  3. If YES → Call 911 with participant location. Stay on line.
  4. If NO → Call clinical backup (Dr. [Name], [Phone]) within 15 min
  5. Notify PI within 1 hour, IRB within 24 hours if serious

### 4.3 Child Safety Concerns (Low Likelihood)
**Risk**: Disclosure of child abuse/neglect or imminent harm
**Mitigations**:
- Mandated reporting protocol in interviewer guide
- Interviewer informs at consent: "I'm required to report if I believe a child is in danger"
- Clinical backup available for consultation on reporting decisions

### 4.3 Privacy & Confidentiality (Low Likelihood)
**Risk**: Disclosure of sensitive health information
**Mitigations**:
- All data de-identified in analysis (participant IDs only: FW-MOM-001, FW-CLIN-001)
- Recordings on encrypted HIPAA-compliant platforms (Zoom cloud + Otter.ai with BAA)
- Transcripts scrubbed of identifiers before coding
- Consent forms stored separately from research data
- No PHI in analytics platforms (Mixpanel/Amplitude)
- Data retention: 3 years post-study, then secure destruction

---

## 5. INFORMED CONSENT

### 5.1 Key Elements
- **Purpose**: Design research for postpartum app (not clinical care)
- **Voluntary**: Can withdraw anytime, no penalty
- **Procedures**: What happens in each activity
- **Risks**: Emotional discomfort, privacy breach (mitigated)
- **Benefits**: Indirect (better future tools), compensation ($75-150)
- **Confidentiality**: HIPAA-level protections, de-identification
- **Crisis Resources**: Provided in consent form and verbally
- **Contact**: PI email/phone, IRB office
- **Mandated Reporting Disclosure**: Required by law

### 5.2 Consent Process
1. Information sheet sent via email after screening
2. Verbal consent at start of session (recorded)
3. DocuSign for written consent (HIPAA-compliant)
4. Separate consent for recording
5. Separate consent for clinician data sharing (clinicians only)

---

## 6. COMPENSATION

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

## 7. DATA MANAGEMENT

### 7.1 Data Collection & Storage

| Data Type | Storage | Access |
|-----------|---------|--------|
| Recordings (Zoom) | Encrypted cloud (Zoom + Otter) | PI, Research Assistant |
| Transcripts (de-identified) | Encrypted drive (Dovetail) | Research team |
| Quantitative (Maze, OptimalSort) | Platform export → encrypted drive | Research team |
| Consent forms (DocuSign) | DocuSign vault | PI only |
| Screening data | Qualtrics → encrypted drive | PI, RA |

### 7.2 De-identification
- Participant IDs: FW-MOM-001, FW-CLIN-001
- Remove: Names, locations, provider names, specific dates
- Generalize: "3 weeks PP" not "delivered March 15", "Midwest hospital" not "Mercy Hospital St. Louis"

### 7.3 Data Sharing
- No individual-level data shared outside research team
- Aggregate findings only in reports
- Quotes anonymized (Persona + week PP only, e.g., "Sarah, 3 weeks PP")

### 7.4 Retention
- 3 years post-study, then secure destruction

---

## 8. SAFETY MONITORING

### 8.1 Daily Monitoring (During Pilot Phase Only)
- Automated flag if PHQ-9 item 9 > 0 or crisis button pressed
- Study coordinator reviews flags within 1 hour
- Clinical backup on call for urgent concerns

### 8.2 Data Safety Monitoring Board (DSMB)
- **Composition**: 1 Ob-Gyn, 1 Perinatal Psychiatrist, 1 Bioethicist, 1 Patient Advocate
- **Frequency**: Monthly during active enrollment; weekly during pilot
- **Review**: Safety events, protocol deviations, dropout rates, PHQ-9 trends

### 8.3 Adverse Event Reporting
- **Serious**: IRB within 24 hours, sponsor within 48 hours
- **Non-serious**: IRB at continuing review
- **Unanticipated problems**: IRB within 7 days

---

## 9. REGULATORY COMPLIANCE

### 9.1 Regulatory References
- 45 CFR 46 (Common Rule)
- 21 CFR 50/56 (FDA — not applicable, non-device)
- HIPAA Privacy Rule (45 CFR 164)
- APA Ethics Code (Standard 8)
- ACOG Committee Opinion No. 757: Screening for Perinatal Depression

### 9.2 IRB Submission Checklist
- [ ] Protocol (this document)
- [ ] Consent forms (mother, clinician)
- [ ] Recruitment materials (flyers, emails, screening survey)
- [ ] Interview guides (mother, clinician)
- [ ] Card sort materials
- [ ] Escalation test stimuli
- [ ] Crisis resource sheet
- [ ] Safety protocol quick reference card
- [ ] Investigator CITI certificates
- [ ] PI assurance signature

---

## 10. BUDGET (Research Only)

| Item | Cost |
|------|------|
| Participant incentives (58 sessions × $75-150) | $7,500 |
| Clinician incentives (8 × $200) | $1,600 |
| Tools (Dovetail, Mixpanel, Maze, OptimalSort, Zoom, DocuSign) | $1,200 |
| Recruitment (ads, partner fees) | $2,000 |
| Researcher time (contract 0.5 FTE × 14 weeks) | $28,000 |
| **Total** | **~$40,300** |

---

## 11. INVESTIGATOR ASSURANCE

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

---

## APPENDICES

### Appendix A: Mother Interview Guide
See: `ux-research/interview-guide-moms.md`

### Appendix B: Clinician Interview Guide
See: `ux-research/interview-guide-clinicians.md`

### Appendix C: Card Sort Cards
See: `ux-research/card-sort-checkin-questions.md`

### Appendix D: Escalation Preference Test Stimuli
See: `ux-research/escalation-preference-test.md`

### Appendix E: Low-Fi Prototype Specs
See: `ux-prototypes/low-fi-prototypes.md`

### Appendix F: Consent Form Templates
[To be attached]

### Appendix G: Crisis Resource Sheet
[To be attached]

### Appendix H: Safety Protocol Quick Reference Card
See: `ux-research/safety-protocol-card.md`

### Appendix I: Screening Script
[To be attached]

### Appendix J: Recruitment Materials
See: `ux-research/recruitment-materials.md`

---

**END OF PROTOCOL**