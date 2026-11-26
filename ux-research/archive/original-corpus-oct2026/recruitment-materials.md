# Firstweeks — Phase 1 Recruitment Materials

**Study**: Understanding First-Time Mothers' Postpartum Recovery Needs
**IRB Protocol**: [Protocol Number - TBD upon approval]
**Recruitment Period**: Weeks 1-3 post-IRB approval

---

## 1. Recruitment Flyer (Digital/Social Media)

### Version A: General (Instagram/Facebook)
```
🤱 FIRST-TIME MOMS NEEDED FOR RESEARCH STUDY 🤱

Help us build a better postpartum app!

We're designing Firstweeks — a new app for postpartum recovery — and we need YOUR voice.

✅ You're a first-time mom
✅ Baby is 0-12 weeks old
✅ 60-minute interview (remote or in-home)
✅ $75 compensation

Your experience matters. Whether you're breastfeeding, formula feeding, recovering from C-section, or navigating the mental load — we want to hear from you.

🔒 Your privacy is protected. This is design research, not medical care.

INTERESTED? Scan QR code or visit: firstweeks.com/research

Questions? Email: research@firstweeks.app
```

### Version B: Targeted (Postpartum Support Groups)
```
📣 CALLING ALL FIRST-TIME MOMS (0-12 weeks PP)

We're building Firstweeks — a postpartum recovery app designed WITH moms, not just FOR moms.

We need 8-10 moms for 60-minute interviews about:
• Your daily reality (sleep, feeding, recovery, mental health)
• What tools you use (and hate)
• How an app could actually help — not add to your mental load
• What "support" looks like for you

We're especially looking for diverse experiences:
✅ Vaginal birth, C-section, assisted delivery
✅ Exclusive BF, combo feeding, formula, pumping
✅ History of anxiety/depression or none
✅ Single moms, partnered, varied support systems

💰 $75 for your time (gift card or Venmo)
🔒 HIPAA-level privacy. Not clinical care.
🗓️ Schedule at your convenience — we work around naps!

SIGN UP: firstweeks.com/research
or email research@firstweeks.app
```

---

## 2. Recruitment Email Templates

### 2.1 Hospital/Midwife Partner Outreach
```
Subject: Research Partnership — First-Time Mom Postpartum Study ($75/participant)

Hi [Provider Name],

I'm [Name], UX Designer at Firstweeks. We're building a postpartum recovery app designed to support first-time mothers through the 0-12 week window — with clinical credibility and genuine empathy.

We're recruiting 8-10 first-time moms (2-8 weeks PP) for 60-minute interviews to understand their real needs, fears, and workflows. This is design research (not clinical), IRB-approved, with HIPAA-level privacy protections.

Would you be willing to share our flyer with patients who might be a good fit? We handle all screening, scheduling, and compensation. Participants receive $75 and crisis resources.

Happy to send materials, hop on a quick call, or answer any questions.

Best,
[Name]
UX Designer, Firstweeks
research@firstweeks.app | [phone]
```

### 2.2 La Leche League / PSI Chapter Outreach
```
Subject: Research Opportunity for Your Members — Postpartum App Design

Hi [Chapter Leader],

Firstweeks is building a postpartum recovery app for first-time mothers. We're conducting IRB-approved design research with 8-10 moms (2-8 weeks PP) to ensure the app meets real needs — not assumed ones.

We'd love to share this opportunity with your members:
• 60-min remote interview (Zoom or phone)
• $75 compensation
• Focus: daily reality, current tools, what support looks like
• Inclusive of all feeding methods, delivery types, mental health histories
• Crisis resources provided; not clinical care

Could we share a brief announcement at your next meeting or in your newsletter? We provide all materials.

Thank you for considering!
[Name]
UX Designer, Firstweeks
research@firstweeks.app
```

### 2.3 Screening Confirmation Email
```
Subject: You're eligible! Next steps for Firstweeks research study

Hi [Name],

Thank you for completing our screening survey — you're eligible for our Firstweeks postpartum research study!

📋 **What happens next:**
1. Pick a time: [Calendly link] — we have morning, evening, and weekend slots
2. Sign consent: DocuSign link sent after scheduling (5 min)
3. Join interview: Zoom link sent 24hrs before (or in-home if local)

💰 **Compensation:** $75 gift card (Target/Amazon) or Venmo — sent within 5 business days

🔒 **Your privacy:** HIPAA-level protections. Data de-identified. Not clinical care. Skip any question. Stop anytime.

🆘 **Crisis resources** (always available):
• 988 Suicide & Crisis Lifeline
• Text HOME to 741741
• Postpartum Support Intl: 1-800-944-4773
• Your provider on-call: [will provide at session]

QUESTIONS? Reply to this email or text [phone].

Looking forward to learning from you!
[Name], UX Researcher, Firstweeks
```

---

## 3. Screening Survey (Qualtrics/Typeform)

### Section 1: Eligibility (Logic: must pass all to continue)
| Question | Type | Logic |
|----------|------|-------|
| Are you a first-time mother? | Yes/No | If No → Screen out |
| How many weeks ago did you deliver? | Number (0-52) | If >12 → Screen out (Phase 1: 2-8 weeks) |
| What was your delivery type? | Vaginal / C-section / Assisted / Adoption/Surrogacy | Quota tracking |
| How are you currently feeding? | Exclusive BF / Combo / Formula / Pumping | Quota tracking |
| Do you have a history of anxiety or depression? | None / Prior (not current) / Current treatment | Quota tracking |
| What is your age? | Number | If <18 or >45 → Screen out |
| Do you own a smartphone? | iOS / Android / No | If No → Screen out |
| What is your zip code? | Text | Geography tracking |
| What is your race/ethnicity? | Multi-select + prefer not to say | Diversity tracking |
| What is your household income? | Ranges + prefer not to say | Diversity tracking |

### Section 2: Mental Health Safety Screen (PHQ-2 + GAD-2)
> "The next 4 questions ask about how you've been feeling over the past 2 weeks. This helps us ensure your safety during the study."

| Question | Scale |
|----------|-------|
| Little interest or pleasure in doing things? | Not at all (0) / Several days (1) / More than half (2) / Nearly daily (3) |
| Feeling down, depressed, or hopeless? | Same scale |
| Feeling nervous, anxious, or on edge? | Same scale |
| Not able to stop or control worrying? | Same scale |

**Scoring Logic**:
- PHQ-2 = Q1 + Q2 (0-6)
- GAD-2 = Q3 + Q4 (0-6)
- If PHQ-2 ≥ 3 OR GAD-2 ≥ 3 → Flag for safety protocol
- If PHQ-2 ≥ 3 → Administer full PHQ-9 at start of interview

### Section 3: Contact & Logistics
| Field | Type |
|-------|------|
| Full name | Text |
| Email | Email |
| Phone (for text reminders) | Phone |
| Preferred interview format | Zoom / Phone / In-home (if local) |
| Best days/times | Multi-select (weekday AM, weekday PM, weekend) |
| How did you hear about us? | Dropdown (hospital, midwife, LLL, PSI, social media, friend, other) |

### Section 4: Consent to Contact
> "By submitting, you agree to be contacted by the Firstweeks research team for scheduling. Your information will only be used for this study. [Submit]"

---

## 4. Phone Screening Script (15 min)

### Introduction (2 min)
> "Hi [Name], this is [Researcher] from Firstweeks. Thanks for your interest! I'd like to ask a few quick questions to confirm eligibility and tell you more about the study. This takes about 15 minutes. Good time?"

### Eligibility Verification (5 min)
> "Let me confirm a few details from your survey:
> - First-time mom, baby [X] weeks old?
> - Delivery: [type]?
> - Feeding: [method]?
> - Mental health history: [category]?
> - Smartphone: [iOS/Android]?"

### Mental Health Safety Check (3 min)
> "I want to check in on how you're doing emotionally. Over the past 2 weeks:"
> - Read PHQ-2 + GAD-2 questions
> - Score silently
> - If PHQ-2 ≥ 3 or GAD-2 ≥ 3: "Thank you for sharing that. Your wellbeing matters. Before we continue, I want to make sure you have support. Are you currently working with a therapist or provider? [If no] Would you like me to connect you with Postpartum Support International? They offer free, confidential support at 1-800-944-4773."

### Study Description (3 min)
> "The study is a 60-minute interview about your postpartum experience — what's hard, what tools you use, what support looks like. It's design research for an app, not clinical care. $75 compensation. You can skip anything, stop anytime. All data de-identified. Crisis resources provided."

### Scheduling (2 min)
> "If you're still interested, I'll send a Calendly link to pick a time. We have morning, evening, and weekend slots. Interviews are remote via Zoom (or phone if preferred). In-home available if you're in [metro area]."

### Close
> "Any questions? I'll send the scheduling link and consent form after this call. Thank you for your time!"

---

## 5. Clinician Recruitment Materials

### 5.1 Clinician Outreach Email
```
Subject: 45-min interview — Postpartum app clinician dashboard ($200/CME)

Hi Dr. [Name],

I'm [Name] from Firstweeks, building a postpartum recovery app with a companion clinician dashboard. We're interviewing 3-5 OB-GYNs/midwives to understand:

• Your 6-week postpartum visit workflow
• What patient data would help you triage between visits
• Escalation thresholds that are clinically meaningful
• Liability concerns with digital health tools
• Referral workflows (lactation, mental health, pelvic floor)

45-minute Zoom interview. $200 honorarium or CME credit. IRB-approved.

Interested? Reply with availability or book here: [Calendly]

Thanks,
[Name]
UX Designer, Firstweeks
```

### 5.2 Clinician Screening (Brief)
1. Role: OB-GYN / CNM / NP-PA / Other
2. Postpartum patients/month: ___
3. EHR system: Epic / Athena / eCW / Other
4. Current tools for postpartum monitoring: ___
5. Willing to test dashboard prototype? Yes/No

---

## 6. Recruitment Tracking Spreadsheet (Columns)

| Participant ID | Source | Screening Date | Eligible? | PHQ-2 | GAD-2 | Safety Flag | Scheduled Date | Interview Date | Completed | Compensation Sent | Notes |
|----------------|--------|----------------|-----------|-------|-------|-------------|----------------|----------------|-----------|-------------------|-------|
| FW-MOM-001 | Hospital flyer | 1/15 | ✅ | 1 | 0 | No | 1/18 | 1/20 | ✅ | 1/22 | C-section, combo |
| FW-MOM-002 | LLL chapter | 1/16 | ✅ | 4 | 2 | PHQ-2≥3 | 1/19 | 1/21 | ✅ | 1/23 | Vaginal, EBF, anxiety hx |
| FW-CLIN-001 | Partner referral | 1/17 | ✅ | N/A | N/A | N/A | 1/22 | 1/24 | ✅ | 1/26 | OB-GYN, Epic |

---

## 7. Quota Tracking (Target: 8-10 Moms)

| Category | Target | Recruited | Scheduled | Completed |
|----------|--------|-----------|-----------|-----------|
| **Total** | 8-10 | | | |
| **Weeks PP** | | | | |
| 2-4 weeks | 4 | | | |
| 5-8 weeks | 4 | | | |
| **Delivery** | | | | |
| Vaginal | 4 | | | |
| C-section | 3 | | | |
| Assisted | 2 | | | |
| **Feeding** | | | | |
| Exclusive BF | 3 | | | |
| Combo | 3 | | | |
| Formula | 3 | | | |
| **Mental Health** | | | | |
| None | 3 | | | |
| Prior anxiety/depression | 3 | | | |
| Current treatment | 2 | | | |
| **Demographics** | | | | |
| Age 18-26 | 3 | | | |
| Age 27-35 | 4 | | | |
| Age 36-45 | 3 | | | |
| Non-white | ≥4 | | | |
| Income <$50k | ≥3 | | | |
| Rural | ≥2 | | | |
| Single/limited support | ≥3 | | | |

---

## 8. Safety Protocol Quick Reference (For Recruiters)

### If PHQ-2 ≥ 3 or GAD-2 ≥ 3 at Screening:
1. **Stay calm, validate**: "Thank you for trusting me with that."
2. **Provide resources immediately**:
   - "988 — call or text anytime"
   - "Text HOME to 741741"
   - "Postpartum Support International: 1-800-944-4773 (free, confidential)"
3. **Offer warm handoff**: "Would you like me to stay on the line while you call?"
4. **Do NOT exclude from study** — but flag for interviewer awareness
5. **Document**: Safety flag = Yes in tracking sheet
6. **Notify PI** within 1 hour

### If PHQ-9 Item 9 > 0 (during interview):
1. **Immediate**: "I'm really glad you told me. You matter."
2. **988 + Crisis Text Line** — provide both
3. **Assess imminence**: "Are you thinking of acting on these thoughts right now?"
4. **If yes → 911** with location
5. **If no → Clinical backup** (partner clinician) called within 15 min
6. **Study coordinator** follows up within 1 hour
7. **IRB report** within 24 hours if serious

---

## 9. Recruitment Timeline (Weeks 1-3)

| Week | Activity | Target |
|------|----------|--------|
| 1 | IRB approval → deploy flyers, partner emails, social ads | 20+ leads |
| 1-2 | Screen leads → phone screens → schedule | 15 eligible |
| 2-3 | Conduct interviews (2-3/day) | 8-10 completed |
| 3 | Card sort deployment (OptimalSort link sent to completers) | 8 completed |
| 3 | Clinician interviews scheduled | 3-5 completed |

---

## 10. Budget Tracking

| Item | Budgeted | Actual | Notes |
|------|----------|--------|-------|
| Mom incentives (10 × $75) | $750 | | |
| Card sort incentives (8 × $25) | $200 | | |
| Clinician incentives (4 × $200) | $800 | | |
| Recruitment ads (Meta, Google) | $500 | | |
| Partner fees (hospital, LLL, PSI) | $500 | | |
| Qualtrics/Typeform | $100 | | |
| Calendly Pro | $50 | | |
| DocuSign | $100 | | |
| **Total** | **$3,000** | | |