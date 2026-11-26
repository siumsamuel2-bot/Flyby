# Firstweeks — Competitive Audit Framework

**Scope**: 7-10 apps across postpartum, mental health, baby tracking, clinician-facing  
**Method**: Heuristic evaluation + feature matrix + user review analysis  
**Timeline**: Week 1-2 (parallel with interviews)  
**Output**: Competitive landscape report with opportunity gaps

---

## Target App Categories

| Category | Apps to Audit | Rationale |
|----------|---------------|-----------|
| **Postpartum-specific** | 1. Mahmee, 2. Pomelo, 3. Ruth Health, 4. Ovia Parenting (postpartum mode) | Direct competitors |
| **Baby tracking** | 5. Huckleberry, 6. Baby Tracker, 7. Glow Baby | Adjacent — high usage, different focus |
| **Maternal mental health** | 8. Canopie, 9. Motherly, 10. Peanut (community) | Adjacent — mood/escalation patterns |
| **Clinician-facing** | 11. Mahmee Provider, 12. Ovia Health Enterprise | Dashboard patterns |
| **General wellness** | 13. Headspace (postpartum pack), 14. Calm | Tone/escalation benchmarks |

---

## Audit Dimensions (Heuristic Evaluation)

### 1. Onboarding (0-5 min)
| Criterion | Weight | Notes |
|-----------|--------|-------|
| Time to first value | High | Minutes to first meaningful screen |
| Personalization depth | High | Questions asked → tailored experience |
| Sensitive data handling | Critical | Mental health, feeding, trauma — tone, skip options, privacy |
| Profile branching | High | Different flows for C-section vs vaginal, BF vs formula |
| Accessibility | Medium | Text size, voice, color contrast, language options |
| Crisis resource visibility | Critical | 988, crisis text, local ER — persistent? |

### 2. Daily Check-in Experience
| Criterion | Weight | Notes |
|-----------|--------|-------|
| Question relevance | Critical | Generic vs. profile-adaptive |
| Question count | High | Actual vs. claimed |
| Input methods | High | Slider, radio, free text, voice, photo |
| One-handed usability | High | Thumb reach, bottom actions |
| Tone/language | Critical | Clinical vs. supportive vs. toxic positivity |
| Skip/optional handling | High | "Not today" vs. required |
| Time to complete | High | Seconds per question, total |
| Offline capability | Medium | Cache + sync |

### 3. Escalation & Alerting
| Criterion | Weight | Notes |
|-----------|--------|-------|
| Trigger transparency | Critical | User knows *why* flagged |
| Tone | Critical | Panic-inducing vs. supportive |
| Actionability | Critical | Tips, resources, provider matching, "not now" |
| Clinical validity | High | Evidence-based thresholds? |
| Clinician sharing | Medium | Patient-controlled? Auto? |
| Crisis escalation | Critical | 988, local ER, provider on-call |

### 4. Provider Matching & Referrals
| Criterion | Weight | Notes |
|-----------|--------|-------|
| Provider types | High | Lactation, MH, pelvic floor, sleep, etc. |
| Filtering | High | Insurance, virtual/in-person, language, gender, specialty |
| "Warmth" signals | High | Photos, bios, vetted badges, peer reviews, availability |
| Booking flow | Medium | In-app message vs. redirect vs. phone |
| Follow-up | Low | Appointment reminders, feedback loop |

### 5. Clinician Dashboard (if applicable)
| Criterion | Weight | Notes |
|-----------|--------|-------|
| Triage efficiency | Critical | Sortable, filterable, acuity badges |
| Patient detail depth | High | Trends, free text, clinical context |
| Actionability | Critical | Message, schedule, refer, dismiss |
| EHR integration | High | FHIR, PDF, SMART on FHIR |
| Liability safeguards | Critical | Consent, audit trail, crisis protocols |

### 6. Design System & Accessibility
| Criterion | Weight | Notes |
|-----------|--------|-------|
| Visual consistency | Medium | Component reuse, spacing, typography |
| Motion/reduced motion | Medium | Respects prefers-reduced-motion |
| Screen reader support | High | Semantic HTML, ARIA, live regions |
| Color contrast | Critical | WCAG AA/AAA |
| Touch targets | Critical | 48x48px minimum |
| Language simplicity | High | 6th grade reading level |

### 7. Trust & Privacy
| Criterion | Weight | Notes |
|-----------|--------|-------|
| Data ownership clarity | High | Export, delete, local-only option |
| HIPAA/consent transparency | Critical | Plain language, granular toggles |
| No ads/data selling | High | Business model clarity |
| Security signals | Medium | 2FA, encryption, audit badges |

---

## Feature Matrix Template

| Feature | Firstweeks (Target) | Mahmee | Pomelo | Ruth | Ovia | Huckleberry | Canopie | Mahmee Provider |
|---------|---------------------|--------|--------|------|------|-------------|---------|-----------------|
| **Onboarding** | | | | | | | | |
| Profile branching (delivery/feeding/MH) | ✅ Core | | | | | | | |
| PHQ-2/GAD-2 baseline | ✅ Core | | | | | | | |
| Skip-sensitive-questions | ✅ Core | | | | | | | |
| Crisis resources persistent | ✅ Core | | | | | | | |
| **Check-in** | | | | | | | | |
| Adaptive questions by profile | ✅ Core | | | | | | | |
| 3-5 questions daily | ✅ Core | | | | | | | |
| Voice input | ✅ Core | | | | | | | |
| One-handed UI | ✅ Core | | | | | | | |
| Free-text "what's hardest" | ✅ Core | | | | | | | |
| **Escalation** | | | | | | | | |
| Soft supportive banners | ✅ Core | | | | | | | |
| Evidence-based thresholds | ✅ Core | | | | | | | |
| In-app tips + provider matching | ✅ Core | | | | | | | |
| Patient-controlled clinician share | ✅ Core | | | | | | | |
| **Provider Matching** | | | | | | | | |
| Insurance filtering | ✅ Core | | | | | | | |
| Warm intro messaging | ✅ Core | | | | | | | |
| Vetted network badges | ✅ Core | | | | | | | |
| **Clinician Dashboard** | | | | | | | | |
| Escalation inbox with sparklines | ✅ Core | | | | | | | |
| Patient detail drawer | ✅ Core | | | | | | | |
| One-click actions | ✅ Core | | | | | | | |
| FHIR/PDF export | ✅ Core | | | | | | | |
| **Design/Accessibility** | | | | | | | | |
| WCAG AAA target | ✅ Core | | | | | | | |
| Reduced motion respect | ✅ Core | | | | | | | |
| 6th grade reading level | ✅ Core | | | | | | | |

---

## User Review Analysis (App Store / Play Store)

### Method
- Scrape 500 recent reviews per app (last 6 months)
- Sentiment analysis + thematic coding
- Focus on: onboarding friction, notification fatigue, trust, clinical credibility, support gaps

### Themes to Track
| Theme | Positive Signals | Negative Signals |
|-------|------------------|------------------|
| Onboarding | "Easy setup", "Felt personal" | "Too many questions", "Felt judged", "Crashed" |
| Daily Use | "Quick", "Helpful insights", "One-handed" | "Too long", "Repetitive", "Notifications annoying" |
| Escalation | "Caught something early", "Gentle" | "Scared me", "False alarm", "No action button" |
| Mental Health | "Validated", "Not clinical" | "Diagnosed me", "Ignored my anxiety", "Too generic" |
| Provider Matching | "Found great LC", "Insurance filter worked" | "No one in network", "Cold referral", "Ghosted" |
| Clinician Side | "Saved time", "Better visits" | "Another login", "Noise not signal", "Liability worry" |
| Trust | "Private", "HIPAA", "Control my data" | "Sold my data", "Can't delete", "Creepy" |

---

## Audit Execution Checklist

### Per App (2-3 hours each)
- [ ] Download + create test account (use burner email)
- [ ] Complete full onboarding (time it)
- [ ] Complete 3 daily check-ins (note questions, time, friction)
- [ ] Trigger escalation if possible (or simulate via review analysis)
- [ ] Explore provider directory (if exists)
- [ ] Check clinician portal (if exists — request demo)
- [ ] Test accessibility: VoiceOver, text scaling, reduced motion
- [ ] Screenshot key flows (onboarding, check-in, escalation, provider, dashboard)
- [ ] Score each heuristic dimension (1-5)
- [ ] Pull 100 reviews → code for themes

### Deliverables
1. **Competitive Landscape Report** (PDF + Miro board)
   - Feature matrix (above)
   - Heuristic scores radar chart
   - Review sentiment summary
   - Top 5 opportunity gaps for Firstweeks
2. **Design Inspiration Library** (Figma file)
   - Screenshots tagged by pattern
   - "Do this" / "Avoid this" callouts
3. **Threshold Benchmark Sheet** — what competitors use for escalation triggers

---

## Key Opportunity Hypotheses (to Validate)

| Hypothesis | Competitor Gap | Firstweeks Advantage |
|------------|----------------|---------------------|
| **Profile-adaptive questions** | Most apps use fixed question sets | Branching by delivery/feeding/MH from Day 1 |
| **Supportive escalation tone** | Clinical alerts ("Risk detected") | Normalizing language ("Many moms hit this wall") |
| **Warm provider matching** | Directory only, no vetting/intro | Vetted network + warm intro messaging |
| **Clinician workflow integration** | Separate portal, noisy alerts | Triage inbox + patient detail + one-click actions |
| **One-handed, voice-first** | Desktop-first, thumb-stretch UI | Mobile-native, 48px targets, voice input |
| **Patient-controlled sharing** | All-or-nothing consent | Granular toggles per data category |
| **Crisis-first design** | Buried or missing | Persistent floating button, shake gesture |

---

## Budget & Tools

| Item | Cost |
|------|------|
| App Store review scraping (Appbot/AppFollow) | $200/mo |
| Heuristic evaluation time (2 analysts × 20 hrs) | $4,000 |
| Competitor demo requests (clinician portals) | $0 (time) |
| Figma inspiration library setup | $0 |
| **Total** | **~$4,200** |