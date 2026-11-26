# Firstweeks User Journey Maps

## Journey 1: Onboarding (First App Open → Daily Check-in Ready)

### Sarah (Overwhelmed Organizer, 3 weeks PP, anxiety history)
| Step | Action | Thought | Feeling | Pain Point | Opportunity |
|------|--------|---------|---------|------------|-------------|
| 1 | Downloads app, opens | "Please don't be another thing to manage" | Anxious, hopeful | App store promises vs reality | Clear value prop on first screen |
| 2 | Sees "Welcome, let's set up your recovery profile" | "Okay, this is for ME not just baby" | Relief | Generic "congratulations" messaging | Personalized to postpartum, not pregnancy |
| 3 | Delivery type: selects "Vaginal" | "Why do they need this?" | Neutral | No context on why asked | Micro-copy: "Helps us ask the right questions" |
| 4 | Feeding: "Exclusive breastfeeding" | "I'm struggling but trying" | Guilt, pressure | Binary choice feels judgmental | "How's feeding going?" with spectrum |
| 5 | Mental health: PHQ-2 screen | "Am I depressed or just tired?" | Fear of judgment | Clinical language, no normalization | "Many moms feel this way. You're not alone." |
| 6 | Sees personalized daily questions preview | "Oh, they'll ask about sleep AND mood" | Reassured | None | Show sample questions builds trust |
| 7 | Completes, lands on Day 1 check-in | "I can do this. Two minutes." | Empowered | None | Immediate value: "Today's check-in" |

### Maria (Recovering Pragmatist, 6 weeks PP, C-section)
| Step | Action | Thought | Feeling | Pain Point | Opportunity |
|------|--------|---------|---------|------------|-------------|
| 1 | Opens app at 2am during feed | "Need something for incision tracking" | Tired, focused | Generic onboarding wastes time | "Recovering from C-section?" quick path |
| 2 | Selects C-section, sees incision-specific Qs | "Finally, someone gets it" | Validated | Most apps ignore surgical recovery | Branch immediately on delivery type |
| 3 | Feeding: "Combo - mostly formula" | "No shame option?" | Relief | "Breastfeeding vs formula" binary | Feeding journey, not method label |
| 4 | Mental health: skips (feels fine physically) | "I'm okay, just tired" | Neutral | Forced mental health feels intrusive | Optional with "check in later" |
| 5 | Sees pain/incision/bowel tracking preview | "This is actually useful" | Motivated | None | Show clinical relevance |

### Jenna (Anxious Learner, 1 week PP, struggling to BF)
| Step | Action | Thought | Feeling | Pain Point | Opportunity |
|------|--------|---------|---------|------------|-------------|
| 1 | Opens app, large text, simple icons | "I can read this one-handed" | Relief | Tiny text, dense UI | Accessibility-first default |
| 2 | Guided wizard: "Tell us about baby" | "Baby first, me second" | Comfort | Mom-centered onboarding | Baby-first framing |
| 3 | Feeding: visual guide "How's latch?" | "Show me what good looks like" | Hopeful | Text-only instructions | Photo/video in onboarding |
| 4 | Resources screen: "Free help near you" | "Wait, free lactation help?" | Surprise, hope | Hidden resources | Surface local free resources immediately |

---

## Journey 2: Daily Check-in (Recurring)

### Core Flow (All Personas)
```
Open App → Today's Check-in Card → Answer 3-5 Questions → See Insight → Optional Deep Dive → Done
```

### Question Adaptation by Profile

| Profile | Day 1-7 Questions | Day 8-21 Questions | Day 22+ Questions |
|---------|-------------------|-------------------|-------------------|
| **Vaginal + BF + Anxiety** | Sleep, mood, feeding pain, baby output, anxiety | Sleep, mood, feeding, bonding, support | Sleep, mood, feeding, return-to-work prep |
| **C-section + Combo** | Incision pain, bleeding, bowel, meds, feeding | Incision healing, energy, feeding, mood | Activity clearance, pelvic floor, contraception |
| **Formula + High-functioning** | Sleep, mood (PHQ-2), baby weight, pellets | Sleep, mood (PHQ-9 weekly), pellets, body | Mood, pelvic floor, work transition, contraception |
| **Struggling BF + Young** | Latch pain, diapers, weight worry, support | Milk supply, diapers, mood, resources | Feeding confidence, solids prep, childcare |

### Escalation Triggers (Build into Check-in Flow)
- **Sleep**: <4 hrs fragmented × 5+ days → "Sleep support" card
- **Mood**: PHQ-2 ≥3 × 3+ days → "Mood check" card  
- **Feeding**: Pain 8+/10 or <6 wet diapers × 2 days → "Feeding help" card
- **Physical**: Incision redness, fever, heavy bleeding → "Contact provider" card

### Escalation UI Flow
```
Check-in detects pattern → Soft banner appears next session:
"Hey, you've mentioned tough sleep 5 days in a row. Want to talk about it?"
[Not now] [See tips] [Message my provider] [Find a specialist]
```
**NOT**: Red alert, "You may have PPD", "Seek help immediately"

---

## Journey 3: Escalation → Provider Matching

### Trigger: 5+ days sleep disruption + sadness (Sarah's profile)

| Step | Screen | Content | Action |
|------|--------|---------|--------|
| 1 | In-check-in banner | "Sleep's been rough lately. You're not alone—many moms hit this wall around week 3." | [Talk about sleep] [Not now] |
| 2 | Sleep support screen | Tips: safe co-sleeping, partner shifts, 90-min cycles. "Want personalized help?" | [Find sleep consultant] [Try tips first] |
| 3 | Provider matching | Filtered: perinatal sleep specialists, virtual, insurance-matched, 4.5+ stars | Cards with: photo, specialty, next avail, cost, "warm intro" button |
| 4 | Warm referral | "Dr. Chen knows Firstweeks moms. She'll expect your message." | [Message Dr. Chen] [Save for later] |
| 5 | Confirmation | "Message sent. Dr. Chen usually replies within 4 hours." | [Back to check-in] |

### Warm Referral Elements
- Provider photo + bio (not just credentials)
- "Firstweeks vetted" badge
- Next available appointment shown
- Direct message vs. phone booking
- Insurance verification status
- Peer reviews from other Firstweeks moms (anonymized)

---

## Journey 4: Clinician Dashboard (OB-GYN View)

### Triage View (Escalation Inbox)
| Column | Data | Action |
|--------|------|--------|
| Patient | Name, EDD, delivery type, weeks PP | Click → detail |
| Trigger | "Sleep 6d + PHQ-9: 14" | Sort by acuity |
| Trend | Sparkline: sleep, mood, feeding 14d | Hover → daily values |
| Last Check-in | "2 hrs ago: sleep 3h, mood 4/10" | Context |
| Risk Flags | 🔴 PPD risk, 🟡 Feeding, 🟢 Physical | Filter |
| Action | [Message] [Call] [Refer] [Dismiss] | One-click |

### Patient Detail View
- **Timeline**: Check-in history with escalation markers
- **Trends**: Sleep, mood, feeding, physical (configurable)
- **Clinical Context**: Delivery summary, EHR summary (if integrated)
- **Patient Voice**: Free-text entries, "What's hardest right now?"
- **Actions**: Secure message, schedule visit, refer to specialist, add note

---

## Journey 5: Partner/Supporter Companion View

### Invitation Flow
1. Mom taps "Invite partner" → generates magic link
2. Partner opens → sees "Sarah invited you to support her recovery"
3. Onboarding: name, relationship, notification preferences
4. Lands on **Support Dashboard** (not mom's data)

### Support Dashboard
- **Today's Status**: Green/Yellow/Red indicator (no raw data)
- **How to Help Today**: 3 specific actions ("Bring water during feeds", "Take baby 9-11pm", "Ask about mood")
- **Resources**: "What is PPD?", "How to burp", "Incision care"
- **Alerts**: Only if mom escalates AND chooses to notify ("Sarah flagged sleep struggle. She'd love a night off.")

---

## Cross-Journey Principles

1. **One-handed, one-thumb**: All primary actions reachable bottom-half screen
2. **Voice input**: Every text field supports dictation
3. **Offline-first**: Check-ins cache, sync when online
4. **No dead ends**: Every screen has forward action or "not now"
5. **Clinical credibility**: Every question has "why we ask" tooltip
6. **Crisis access**: Persistent floating "Need help now?" → 988, crisis text, local ER