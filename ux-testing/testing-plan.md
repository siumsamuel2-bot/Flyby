# Firstweeks User Testing Plan

> **v3 note (2026-11-12)**: Canonical, current execution plan lives on the issue: FIR-174 → document `plan` (Execution Plan v3). This file is the original strategy reference; session ops now in `session-operations-guide.md`.

## Testing Strategy Overview

| Phase | Timing | Method | Participants | Goal |
|-------|--------|--------|--------------|------|
| **Concept** | Weeks 1-2 | Interviews, card sorting | 8-10 moms, 3 clinicians | Validate problem, question framework |
| **Low-Fi** | Weeks 3-4 | Usability (Figma prototype) | 5 moms per persona | Flow, comprehension, tone |
| **High-Fi** | Weeks 5-6 | Usability (interactive prototype) | 5 moms per persona | Interaction, accessibility, trust |
| **Pilot** | Weeks 7-12 | Longitudinal field study | 20 moms, 5 clinicians | Real-world engagement, clinical validity |
| **Post-Pilot** | Week 13 | Exit interviews, surveys | All pilot participants | Iterate for v1 |

> **Recruitment channel update (2026-11-12):** Per the CEO decision on FIR-174, primary mother recruitment now runs through the **public waitlist** ([FIR-249](/FIR/issues/FIR-249)) instead of partner OB-GYN practices; the practice channel is reserved for clinician-side validation ([FIR-12](/FIR/issues/FIR-12)). Waitlist-consent materials, screening screener, and session ops guide: `waitlist-recruitment-materials.md`, `waitlist-screening-screener.md`, `session-operations-guide.md`. Sessions start only when the activation gate is met (FIR-249 shipped + FIR-69 determination received).

---

## Phase 1: Concept Validation (Weeks 1-2)

### 1.1 Semi-Structured Interviews (8-10 moms)
**Duration**: 60 min each (remote or in-home)
**Recruitment**: 2-8 weeks PP, mix of delivery/feeding/mental health

**Discussion Guide**:
```
1. CONTEXT (10 min)
   - Walk me through your typical day right now
   - What's hardest? What's going well?
   - Who/what supports you? What's missing?

2. CURRENT TOOLS (10 min)
   - What apps/tools do you use? (baby tracking, mental health, etc.)
   - What do you like/hate about them?
   - Show me how you use them (think aloud)

3. CHECK-IN CONCEPT (15 min)
   - Reaction to: "Daily 2-min check-in tailored to your recovery"
   - Sort these 20 potential questions into: Essential / Nice / Skip / Never
   - How would you want escalation to feel? (show 3 tone examples)

4. PROVIDER MATCHING (10 min)
   - How do you find help now? (lactation, mental health, sleep)
   - What makes a referral feel trustworthy?
   - What info do you need before booking?

5. CLINICIAN SHARING (10 min)
   - Comfort level sharing data with OB/midwife?
   - What would you want them to see vs. not see?
   - Reaction to: "Your OB gets a summary before your 6-week visit"

6. WRAP (5 min)
   - Magic wand: what would the perfect postpartum app do?
   - Compensation, crisis resources, follow-up
```

**Deliverables**: Affinity map, question priority matrix, escalation tone principles, provider matching criteria

### 1.2 Card Sorting: Daily Check-in Questions (8 moms)
**Method**: Remote open card sort (OptimalSort/Maze)
**Cards**: 30 potential questions across domains (sleep, mood, feeding, physical, baby, support, practical)
**Analysis**: Clusters → question framework by profile → frequency mapping

### 1.3 Clinician Interviews (3 OB-GYNs/midwives)
**Duration**: 45 min each
**Focus**: Dashboard needs, escalation thresholds, workflow integration, liability concerns

---

## Phase 2: Low-Fidelity Usability (Weeks 3-4)

### 2.1 Prototype: Figma Clickable (Onboarding + 3 Check-ins + Escalation)
**Scope**: 
- Onboarding (4 screens)
- Daily check-in (5 questions, adaptive)
- Escalation banner → support screen → provider matching
- Settings/profile edit

### 2.2 Test Protocol (5 moms per persona = 20 total)
**Duration**: 45 min remote (Zoom + screen share)
**Tasks**:
1. **Onboarding**: "Set up your profile as if you just downloaded the app"
2. **First check-in**: "Complete today's check-in"
3. **Escalation**: "You've had bad sleep 5 days. Show me what happens"
4. **Provider matching**: "Find a sleep specialist who takes your insurance"
5. **Settings**: "Change your check-in time to 9pm"

**Metrics**:
- Task success rate (target: 90%)
- Time on task
- SUS score (target: 80+)
- Qualitative: confusion points, trust signals, anxiety triggers

**Think-aloud prompts**:
- "What are you expecting to happen?"
- "How does this screen make you feel?"
- "Would you trust this recommendation?"

### 2.3 Accessibility Audit (Concurrent)
- Screen reader (VoiceOver/TalkBack) walkthrough
- Keyboard navigation
- Color contrast check
- Text scaling to 200%
- Reduced motion test

---

## Phase 3: High-Fidelity Usability (Weeks 5-6)

### 3.1 Prototype: React Native / Expo (Functional)
**Scope**: Full onboarding, 7-day check-in simulation, escalation flow, provider directory, crisis resources

### 3.2 Test Protocol (5 moms per persona = 20 total)
**Duration**: 60 min (in-person preferred, remote OK)
**Setup**: Test phone with prototype installed, or participant's phone via TestFlight

**Tasks** (same as low-fi +):
6. **Notification**: "You get a check-in reminder. Respond."
7. **History**: "Look at your sleep trend from the past week"
8. **Crisis**: "Find the crisis resources button"
9. **Partner invite**: "Invite your partner to support you"

**Additional Metrics**:
- One-handed usage success
- Voice input usage
- Offline behavior (airplane mode)
- Battery/performance perception

### 3.3 Clinician Dashboard Test (3 clinicians)
**Tasks**:
1. "Triage today's escalations"
2. "Review Sarah's detail and decide next step"
3. "Send a secure message to a patient"
4. "Dismiss a resolved escalation"

**Metrics**: Time to triage, action accuracy, workflow fit

---

## Phase 4: Longitudinal Pilot (Weeks 7-12)

### 4.1 Study Design
**Participants**: 20 first-time moms (5 per persona), 2-4 weeks PP at start
**Duration**: 6 weeks (covers 2-10 weeks PP)
**Clinicians**: 5 OB-GYN/midwife practices (1-2 patients each)

**Provided**:
- TestFlight/TestFairy build
- $150 compensation ($25/week + $50 completion)
- Crisis resource card
- Weekly check-in call (15 min)

### 4.2 Data Collection

**Quantitative (Automated)**:
| Metric | Target | Instrument |
|--------|--------|------------|
| Daily check-in completion | >70% | App analytics |
| Session duration | 2-3 min | App analytics |
| Feature usage (trends, history, provider) | >40% try each | App analytics |
| Escalation engagement | >50% tap banner | App analytics |
| Provider contact initiated | >20% of escalated | App analytics |
| Retention (week 6) | >60% | App analytics |
| SUS (week 2, 4, 6) | >80 | In-app survey |
| PHQ-9/GAD-7 (baseline, week 3, 6) | Track | In-app survey |
| Net Promoter Score | >50 | Exit survey |

**Qualitative (Weekly + Exit)**:
- Weekly 15-min call: "How was this week? What helped? What annoyed you?"
- Exit interview (45 min): Deep dive on value, trust, clinical impact, sharing with provider
- Clinician feedback: "Did the dashboard help? What would you change?"

### 4.3 Safety Protocol
- **Daily monitoring**: Automated flag if PHQ-9 item 9 (self-harm) >0 or crisis button pressed
- **Escalation**: Study coordinator contacts participant within 1 hour, provides resources
- **Clinical backup**: Partner clinician on call for urgent concerns
- **DSMB**: Data Safety Monitoring Board reviews weekly

### 4.4 Pilot Success Criteria (Go/No-Go for v1)
| Criterion | Threshold |
|-----------|-----------|
| Daily check-in completion (avg) | ≥70% |
| 6-week retention | ≥60% |
| SUS score (week 6) | ≥80 |
| Escalation → provider contact | ≥20% |
| Clinician "would use" | ≥4/5 |
| Zero safety incidents | Required |
| PHQ-9 improvement (escalated cohort) | Trend positive |

---

## Phase 5: Post-Pilot Analysis (Week 13)

### 5.1 Analysis Framework
```
QUANTITATIVE          QUALITATIVE              INTEGRATION
────────────────────────────────────────────────────────────
Completion rates  ←  "Why did you skip?"   →  Reduce friction
Feature usage     ←  "What was useful?"    →  Prioritize v1
Escalation path   ←  "How did it feel?"    →  Tone tuning
Provider contact  ←  "Was it warm?"        →  Matching algo
Clinician actions ←  "Workflow fit?"       →  Dashboard v1
```

### 5.2 Deliverables
1. **Pilot Report**: Metrics, themes, quotes, video clips
2. **v1 Prioritization**: MoSCoW based on evidence
3. **Design System Updates**: Components validated, new patterns needed
4. **Clinical Protocol**: Escalation thresholds validated/adjusted
5. **Provider Network Gaps**: Specialties/geographies to recruit

---

## Research Operations

### Recruitment Partners
- Hospital postpartum units (3)
- Midwifery practices (2)
- La Leche League chapters (2)
- Postpartum Support International chapters (2)
- Social media (targeted, IRB-approved)

### Incentives
- Interviews: $75 (60 min)
- Usability: $100 (45-60 min)
- Pilot: $150 (6 weeks)
- Clinicians: $200 (45 min) or CME credit

### Tools
- **Scheduling**: Calendly + automated reminders
- **Consent**: DocuSign (HIPAA-compliant)
- **Recording**: Zoom (encrypted) + Otter.ai transcription
- **Analysis**: Dovetail (qualitative), Mixpanel/Amplitude (quantitative)
- **Prototyping**: Figma → Expo (React Native)
- **Distribution**: TestFlight (iOS), Firebase App Distribution (Android)

### Ethics & Compliance
- **IRB**: Expedited review (minimal risk, vulnerable population)
- **HIPAA**: BAA with all vendors, no PHI in analytics
- **Mandated reporting**: Protocol for self-harm/child safety disclosures
- **Data retention**: 3 years post-study, then destruction
- **Participant rights**: Withdraw anytime, data deletion on request

---

## Timeline Summary

```
Week 1-2:  Concept interviews, card sort, clinician interviews
Week 3:    Low-fi prototype build
Week 4:    Low-fi usability (20 moms) + accessibility audit
Week 5:    High-fi prototype build (incorporate low-fi findings)
Week 6:    High-fi usability (20 moms) + clinician dashboard test
Week 7:    Pilot build (production-quality, analytics, safety)
Week 8-13: Longitudinal pilot (20 moms, 5 clinicians)
Week 14:   Analysis, report, v1 prioritization
```

---

## Risk Mitigation

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Recruitment slow | Medium | High | Multiple channels, partner referrals, flexible scheduling |
| High dropout in pilot | Medium | High | Weekly check-ins, responsive support, meaningful compensation |
| Safety event | Low | Critical | Daily monitoring, clinical backup, DSMB, clear protocol |
| Clinician non-engagement | Medium | Medium | Minimal time ask (5 min/day), clear value, CME credit |
| Technical issues in pilot | Medium | Medium | Staged rollout (5→20), Crashlytics, rapid hotfix process |
| Bias in self-selection | High | Medium | Oversample underrepresented, weight analysis |

---

## Budget Estimate (Research Only)

| Item | Cost |
|------|------|
| Participant incentives (58 sessions × $75-150) | $7,500 |
| Clinician incentives (8 × $200) | $1,600 |
| Tools (Dovetail, Mixpanel, TestFlight, Zoom) | $1,200 |
| Recruitment (ads, partner fees) | $2,000 |
| Researcher time (contract 0.5 FTE × 14 weeks) | $28,000 |
| **Total** | **~$40,300** |

---

## Next Steps
1. Finalize IRB protocol → submit
2. Recruit concept interview participants
3. Build low-fi prototype in Figma (design system components)
4. Schedule clinician interviews
5. Set up analytics + safety monitoring infrastructure