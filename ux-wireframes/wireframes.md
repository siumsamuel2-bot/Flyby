# Firstweeks Wireframes - Key Screens

## Screen Specifications Format
Each screen includes: layout structure, components, copy, states, accessibility notes, and developer handoff.

---

## 1. ONBOARDING FLOW

### 1.1 Splash / Welcome
```
┌─────────────────────────────────────┐
│                                     │
│           [Firstweeks Logo]         │
│                                     │
│     Postpartum recovery,            │
│     personalized for you.           │
│                                     │
│     [Get Started]  ← Primary Button │
│                                     │
│     Already have an account?        │
│     [Sign in]  ← Ghost Button       │
│                                     │
└─────────────────────────────────────┘
```
- **Background**: Warm-50
- **Logo**: Centered, 80px, animated fade-in
- **Copy**: H1 + Body-lg, Warm-900
- **CTA**: Primary button, full width, 16px margin bottom
- **A11y**: Logo has alt="Firstweeks", focus order: Get Started → Sign in

### 1.2 Delivery Type Selection
```
┌─────────────────────────────────────┐
│  ← Back                    1 of 4   │
│                                     │
│  How did you deliver?               │
│  This helps us ask the right        │
│  questions for your recovery.       │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ 🤰  Vaginal birth           │   │  ← Radio card
│  │     Includes assisted       │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ 🏥  C-section               │   │
│  │     Planned or emergency    │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ 👶  Adoption / Surrogacy    │   │
│  │     Different recovery      │   │
│  └─────────────────────────────┘   │
│                                     │
│  [Continue]  ← Disabled until select│
└─────────────────────────────────────┘
```
- **Progress**: Stepper at top (Profile → Feeding → Mental Health → Preview)
- **Cards**: Inset variant, full width, 12px gap, selected = Primary border + Primary-50 bg
- **Micro-copy**: Under each option explains why it matters
- **A11y**: Radio group with fieldset legend "Delivery type", each card is a label

### 1.3 Feeding Method (Adaptive Based on Delivery)
```
┌─────────────────────────────────────┐
│  ← Back                    2 of 4   │
│                                     │
│  How is feeding going?              │
│  No judgment—just helps us          │
│  tailor your check-ins.             │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ 🤱  Exclusive breastfeeding │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ 🤱🍼  Combo (breast + formula)│   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ 🍼  Exclusive formula       │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ 🤲  Pumping / Bottle feeding│   │
│  └─────────────────────────────┘   │
│                                     │
│  [Continue]                         │
│                                     │
│  Struggling with feeding?           │
│  [Talk to a lactation consultant]   │  ← Ghost, opens provider matching
└─────────────────────────────────────┘
```
- **Adaptive**: If C-section selected, adds "Pain with feeding?" follow-up
- **Helper link**: Bottom ghost button for immediate help

### 1.4 Mental Health Baseline (Sensitive)
```
┌─────────────────────────────────────┐
│  ← Back                    3 of 4   │
│                                     │
│  How have you been feeling?         │
│  This stays private. We use it to   │
│  personalize—not to diagnose.       │
│                                     │
│  Over the past 2 weeks:             │
│                                     │
│  Little interest or pleasure        │
│  in doing things?                   │
│  ○ Not at all  ○ Several days       │
│  ○ More than half  ○ Nearly daily   │
│                                     │
│  Feeling down, depressed,           │
│  or hopeless?                       │
│  ○ Not at all  ○ Several days       │
│  ○ More than half  ○ Nearly daily   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ ℹ️  Many moms feel this way. │   │  ← Info card, Warm-100
│  │     You're not alone.       │   │
│  │     [Resources]             │   │
│  └─────────────────────────────┘   │
│                                     │
│  [Continue]  ← Optional: "Skip for now"│
└─────────────────────────────────────┘
```
- **PHQ-2**: Standard validated screen
- **Skip option**: Ghost button, tracks skip for later gentle prompt
- **Resources link**: Opens bottom sheet with crisis + warm lines
- **Privacy note**: Prominent, reassuring

### 1.5 Preview / Confirmation
```
┌─────────────────────────────────────┐
│  ← Back                    4 of 4   │
│                                     │
│  Your personalized check-ins        │
│                                     │
│  ✓  Incision healing (C-section)    │
│  ✓  Feeding & latch comfort         │
│  ✓  Sleep & energy                  │
│  ✓  Mood check (weekly)             │
│  ✓  Bowel function & pain           │
│                                     │
│  Takes ~2 minutes daily.            │
│  Adjust anytime in Settings.        │
│                                     │
│  [Start Day 1 Check-in]  ← Primary  │
└─────────────────────────────────────┘
```
- **Shows**: Dynamic list based on profile
- **Edit**: Each line has pencil icon to adjust
- **Sets expectation**: Time commitment, flexibility

---

## 2. DAILY CHECK-IN FLOW

### 2.1 Home / Today Screen
```
┌─────────────────────────────────────┐
│  Firstweeks                    🔔 3 │
│                                     │
│  Good morning, Sarah          📅 Day 22
│                                     │
│  ┌─────────────────────────────┐   │
│  │ Today's Check-in            │   │  ← Elevated card
│  │ 5 questions · ~2 min        │   │
│  │                             │   │
│  │ [Start Check-in]            │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ Your Recovery Snapshot      │   │  ← Inset card
│  │                             │   │
│  │ Sleep      ████████░░  72%  │   │
│  │ Mood       ██████░░░░  60%  │   │
│  │ Feeding    █████████░  90%  │   │
│  │ Physical   ███████░░░  70%  │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ 📈  Trends    📋  History   │   │  ← Tab bar
│  │ 👥  Support   ⚙️  Settings  │   │
│  └─────────────────────────────┘   │
│                                     │
│  🆘 Need help now?  ← Crisis btn   │
└─────────────────────────────────────┘
```
- **Notification badge**: Unread escalations/messages
- **Progress rings**: Visual, color-coded (green >70, amber 40-70, red <40)
- **Tab bar**: Fixed bottom, 4 destinations
- **Crisis button**: Fixed bottom-right, always visible

### 2.2 Check-in Question Card (Repeated)
```
┌─────────────────────────────────────┐
│  ← Back                    2 of 5   │
│                                     │
│  How many hours of sleep            │
│  did you get total?                 │
│                                     │
│  ┌─────────────────────────────┐   │
│  │  0    2    4    6    8   10+│   │  ← Slider 0-12+
│  │  ████████████████░░░░░░░░░  │   │
│  │         5 hrs               │   │
│  └─────────────────────────────┘   │
│                                     │
│  Count fragmented sleep too.        │
│  [Why we ask]  ← Tooltip trigger   │
│                                     │
│  [Not today]      [Next →]          │
│  Ghost              Primary         │
│                                     │
│  🆘 Need help now?                  │
└─────────────────────────────────────┘
```
- **Progress**: Top stepper (question X of Y)
- **Input**: Component varies by question type
- **Helper text**: Contextual, not generic
- **Why we ask**: Tooltip with clinical rationale
- **Skip**: "Not today" logs as skipped, not missed

### 2.3 Question Types & Inputs

| Question | Input Component | Example |
|----------|----------------|---------|
| Sleep hours | Slider 0-12+ | "5 hrs" |
| Mood | 5-point faces + labels | 😊 Great → 😣 Really hard |
| Feeding pain | 0-10 slider + "N/A" | 0-10 scale |
| Baby wet diapers | Stepper 0-12+ | "6" |
| Incision pain | 0-10 + "Not applicable" | |
| Bowel movement | Radio: Yes/No/Uncomfortable | |
| Anxiety (GAD-2) | 2-question radio matrix | |
| Free text | Expanding textarea | "What's hardest?" |

### 2.4 Check-in Complete + Insight
```
┌─────────────────────────────────────┐
│  ✓  Check-in complete!              │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ Your insight for today:     │   │
│  │                             │   │
│  │ "Sleep's been under 5 hrs   │   │
│  │  for 4 days. That's tough.  │   │
│  │  Want tips or support?"     │   │
│  │                             │   │
│  │ [See sleep tips] [Find help]│   │
│  └─────────────────────────────┘   │
│                                     │
│  Next check-in: Tomorrow 8am        │
│  [Done]  ← Primary, closes flow    │
│                                     │
│  🆘 Need help now?                  │
└─────────────────────────────────────┘
```
- **Insight**: Personalized based on answers + trends
- **Actions**: Contextual next steps
- **No celebration**: Avoids toxic positivity

---

## 3. ESCALATION FLOW

### 3.1 In-Check-in Soft Banner (Trigger: Sleep 5+ days)
```
┌─────────────────────────────────────┐
│  ┌─────────────────────────────┐   │  ← Warning-50 bg, Warning-300 border
│  │ 🌙  Sleep's been rough      │   │
│  │     lately. You're not      │   │
│  │     alone—many moms hit     │   │
│  │     this wall around week 3.│   │
│  │                             │   │
│  │ [Talk about sleep] [Not now]│   │
│  └─────────────────────────────┘   │
│                                     │
│  (Rest of check-in continues below) │
└─────────────────────────────────────┘
```
- **Tone**: Normalizing, not alarming
- **Actions**: Primary = supportive, Ghost = dismiss
- **Dismissible**: Swipe or "Not now", reappears next session if pattern continues

### 3.2 Sleep Support Screen
```
┌─────────────────────────────────────┐
│  ← Back                    Sleep    │
│                                     │
│  Sleep deprivation is real.         │
│  Here are things that help:         │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ 💤  90-minute cycles        │   │
│  │     Wake at cycle end, not  │   │
│  │     middle. Try 4.5 or 6h.  │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ 👶  Safe co-sleeping        │   │
│  │     AAP guidelines if you   │   │
│  │     bed-share. [Read more]  │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ 🤝  Partner/shift plan      │   │
│  │     "You take 10pm-2am,     │   │
│  │     I'll take 2am-6am"      │   │
│  └─────────────────────────────┘   │
│                                     │
│  Want personalized help?            │
│  [Find a sleep specialist] ← Primary│
│                                     │
│  [Back to check-in]                 │
└─────────────────────────────────────┘
```
- **Tips**: Evidence-based, scannable, expandable
- **CTA**: Leads to provider matching (warm referral)

### 3.3 Provider Matching Results
```
┌─────────────────────────────────────┐
│  ← Back              Sleep Specialists
│                                     │
│  Showing 4 virtual providers        │
│  accepting Aetna, available this week│
│                                     │
│  ┌─────────────────────────────┐   │
│  │ [Photo]  Dr. Sarah Chen     │   │
│  │      PMHNP · Perinatal      │   │
│  │      🏆 Firstweeks Vetted   │   │
│  │      ⭐ 4.9 (127 reviews)   │   │
│  │      💰 $0 copay (Aetna)    │   │
│  │      🕐 Next: Tomorrow 2pm  │   │
│  │      [Message Dr. Chen]     │   │  ← Warm intro button
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ [Photo]  Jamie Rivera, LCSW │   │
│  │      CBT-I for Insomnia     │   │
│  │      🏆 Firstweeks Vetted   │   │
│  │      ⭐ 4.8 (89 reviews)    │   │
│  │      💰 $25 copay (Aetna)   │   │
│  │      🕐 Next: Today 6pm     │   │
│  │      [Message Jamie]        │   │
│  └─────────────────────────────┘   │
│                                     │
│  [Filter: Insurance, Specialty,    │
│   Availability, Language, Gender]  │
└─────────────────────────────────────┘
```
- **Warm intro**: Pre-fills message with context ("I'm a Firstweeks mom, 3 weeks PP, struggling with sleep...")
- **Filters**: Sticky bottom sheet
- **Badges**: Vetted, virtual, insurance, language, gender

### 3.4 Warm Referral Confirmation
```
┌─────────────────────────────────────┐
│  ✓  Message sent to Dr. Chen        │
│                                     │
│  She usually replies within 4 hrs.  │
│  You'll get a notification.         │
│                                     │
│  In the meantime:                   │
│  • Try the 90-min cycle tip         │
│  • Ask partner for a 4hr shift      │
│  • Text CRISIS to 741741 anytime    │
│                                     │
│  [Back to check-in]  ← Primary      │
│  [View my messages]  ← Secondary    │
└─────────────────────────────────────┘
```
- **Sets expectations**: Response time, next steps
- **Self-help**: Immediate actionable tips
- **Crisis resource**: Always present

---

## 4. PROVIDER MATCHING (Standalone Access)

### 4.1 Provider Directory Entry
```
┌─────────────────────────────────────┐
│  ← Back              Find Support   │
│                                     │
│  What kind of help?                 │
│                                     │
│  ┌─────────┐ ┌─────────┐ ┌────────┐ │
│  │ 😴 Sleep│ │ 😔 Mood │ │ 🤱 Feed│ │  ← Category chips
│  └─────────┘ └─────────┘ └────────┘ │
│  ┌─────────┐ ┌─────────┐ ┌────────┐ │
│  │ 🩹 Body │ │ 👶 Baby │ │ 💊 Meds│ │
│  └─────────┘ └─────────┘ └────────┘ │
│                                     │
│  Filters: [Insurance ▼] [Virtual ▼] │
│           [Language ▼] [Gender ▼]   │
│                                     │
│  Results... (same card as 3.3)      │
└─────────────────────────────────────┘
```

---

## 5. CLINICIAN DASHBOARD (Web)

### 5.1 Escalation Inbox
```
┌─────────────────────────────────────────────────────────────┐
│ Firstweeks Clinician Portal                    Dr. Smith ▼  │
├─────────────────────────────────────────────────────────────┤
│ 🔍 Search patients...    [Filter ▼]  [Sort: Acuity ▼]       │
├─────────────────────────────────────────────────────────────┤
│ ☐ Patient          │ Trigger              │ Trend    │ Act  │
├─────────────────────────────────────────────────────────────┤
│ ☐ Sarah J.         │ Sleep 6d + PHQ-9: 14 │ 📈📉📊  │ ⋯    │
│   3w PP · C-section│ 🔴 PPD risk          │          │      │
├─────────────────────────────────────────────────────────────┤
│ ☐ Maria R.         │ Incision redness     │ 📊       │ ⋯    │
│   2w PP · C-section│ 🟡 Infection watch   │          │      │
├─────────────────────────────────────────────────────────────┤
│ ☐ Priya K.         │ PHQ-9: 17 × 2wks    │ 📉📉     │ ⋯    │
│   9w PP · Vaginal  │ 🔴 PPD risk          │          │      │
├─────────────────────────────────────────────────────────────┤
│ ☐ Jenna L.         │ Feeding pain 9/10    │ 📈       │ ⋯    │
│   1w PP · Vaginal  │ 🟡 Mastitis risk     │          │      │
└─────────────────────────────────────────────────────────────┘
```
- **Columns**: Checkbox (bulk actions), Patient (name, key context), Trigger (concise), Trend (sparklines), Action (menu)
- **Risk badges**: Red/Amber/Green, color + icon for colorblind
- **Row click**: Opens detail drawer (right side)

### 5.2 Patient Detail Drawer
```
┌─────────────────────────────────────────────────────────────┐
│ Sarah Johnson, 32    3w PP · C-section · EBF · Anxiety hx  │
├─────────────────────────────────────────────────────────────┤
│ ESCALATIONS                    TRENDS (14 days)             │
│ 🔴 Sleep 6d + PHQ-9: 14        Sleep  ████░░░░░░░░ 35%     │
│    Started Day 16               Mood   ████████░░  65%     │
│                                 Feeding ████████████ 95%    │
│ PATIENT VOICE                  Physical ████████░░  70%    │
│ "Exhausted but can't sleep      │                             │
│  even when baby does. Intrusive │  [Expand charts]          │
│  thoughts about baby breathing."│                             │
├─────────────────────────────────────────────────────────────┤
│ CHECK-IN HISTORY                                         │
│ Day 22  ████ Sleep 3h · Mood 3/10 · Feed OK · Pain 2/10   │
│ Day 21  ████ Sleep 4h · Mood 4/10 · Feed OK · Pain 2/10   │
│ Day 20  ████ Sleep 5h · Mood 5/10 · Feed OK · Pain 3/10   │
│ ...                                                       │
├─────────────────────────────────────────────────────────────┤
│ [Message Patient]  [Schedule Visit]  [Refer to Specialist]  │
│ [Add Clinical Note]  [Dismiss Escalation]                   │
└─────────────────────────────────────────────────────────────┘
```
- **Layout**: Split view, scrollable
- **Trends**: Mini sparklines, click to expand
- **Patient voice**: Free-text quotes, humanizes data
- **Actions**: Primary clinical actions, one-click

---

## 6. PARTNER / SUPPORTER VIEW

### 6.1 Support Dashboard
```
┌─────────────────────────────────────┐
│  Supporting Sarah            🔔     │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ Today: Sleep's been tough   │   │  ← Status card (Yellow)
│  │ She'd love a night shift    │   │
│  │                             │   │
│  │ [I'll take tonight]         │   │  ← Action button
│  └─────────────────────────────┘   │
│                                     │
│  How to help today:                 │
│                                     │
│  1. 🍼  Handle 10pm-2am feed        │
│  2. 💧  Refill water station        │
│  3. 💬  Ask: "How's your mood?"    │
│                                     │
│  Quick guides:                      │
│  [Incision care] [Burping] [PPD]    │
│                                     │
│  [Message Sarah]  [Call Sarah]      │
└─────────────────────────────────────┘
```
- **No raw data**: Only actionable insights mom chooses to share
- **Specific actions**: Concrete, time-bound
- **Education**: Just-in-time guides

---

## 7. SETTINGS & PROFILE

### 7.1 Settings
```
┌─────────────────────────────────────┐
│  ← Back                    Settings │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ Profile                     │   │
│  │ Delivery, feeding, mental   │   │  → Edit profile
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ Check-in Preferences        │   │
│  │ Time: 8am · Questions: 5    │   │  → Customize
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ Notifications               │   │
│  │ Check-in: On · Escalations: On│   │  → Toggle
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ Privacy & Data              │   │
│  │ Export · Delete · Share     │   │  → Detail
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ Support                     │   │
│  │ Help · Feedback · Crisis    │   │
│  └─────────────────────────────┘   │
│                                     │
│  Version 1.0.0  Build 2024.01.15   │
└─────────────────────────────────────┘
```

---

## 8. CRISIS RESOURCES (Always Accessible)

### 8.1 Crisis Bottom Sheet (From Any Screen)
```
┌─────────────────────────────────────┐
│  🆘  Need help right now?           │
│                                     │
│  If you or baby are in danger:      │
│  📞  911  (US)  /  999  (UK)        │
│                                     │
│  Mental health crisis:              │
│  📞  988  Suicide & Crisis Lifeline │
│  💬  Text HOME to 741741            │
│  💬  Postpartum Support Intl:       │
│       1-800-944-4773                │
│                                     │
│  Domestic violence:                 │
│  📞  1-800-799-7233                 │
│                                     │
│  Your provider:                     │
│  📞  [Provider on-call number]      │
│                                     │
│  [Close]                            │
└─────────────────────────────────────┘
```
- **Trigger**: Floating button, shake gesture, "crisis" voice command
- **Location-aware**: Shows local numbers when permission granted
- **No tracking**: Opens without logging user identity

---

## Responsive Breakpoints

| Breakpoint | Width | Layout Changes |
|------------|-------|----------------|
| Mobile | 320-480px | Single column, bottom nav, 16px padding |
| Large Mobile | 480-640px | Same, larger type scale |
| Tablet | 640-1024px | Two-column where appropriate, side nav |
| Desktop | 1024px+ | Clinician dashboard only, multi-pane |

---

## State Matrix (Per Component)

| Component | Default | Focus | Hover | Active | Disabled | Loading | Error | Success |
|-----------|---------|-------|-------|--------|----------|---------|-------|---------|
| Button | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | N/A | ✅ |
| Input | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Card | ✅ | ✅ | ✅ | N/A | N/A | ✅ | ✅ | N/A |
| Slider | ✅ | ✅ | ✅ | ✅ | ✅ | N/A | N/A | N/A |
| Radio | ✅ | ✅ | ✅ | ✅ | ✅ | N/A | N/A | ✅ |
| Chip | ✅ | ✅ | ✅ | ✅ | ✅ | N/A | N/A | ✅ |
| Tab | ✅ | ✅ | ✅ | ✅ | ✅ | N/A | N/A | N/A |
| Banner | ✅ | N/A | N/A | N/A | N/A | N/A | N/A | N/A |

---

## Developer Handoff Checklist

- [ ] All components have TypeScript interfaces
- [ ] Design tokens exported as JSON + Figma variables
- [ ] Storybook stories for each component variant/state
- [ ] Accessibility tests (axe-core) in CI
- [ ] Visual regression tests (Chromatic/Percy)
- [ ] RTL support verified
- [ ] Dark mode tokens defined (future)
- [ ] Animation tokens respect `prefers-reduced-motion`