# Firstweeks — Low-Fidelity Prototype Specifications

**Purpose**: Clickable Figma prototypes for concept validation (Phase 2 research)  
**Fidelity**: Wireframe-level (grayscale + primary color only)  
**Scope**: 3 core flows — Onboarding, Daily Check-in, Escalation  
**Testing**: 5 users per persona (20 total), 45-min remote sessions

---

## Prototype Architecture

### Flow 1: Onboarding (4-5 screens)
```
Welcome → Delivery Type → Feeding Method → Mental Health Baseline → Preview/Confirm → Day 1 Check-in
```

### Flow 2: Daily Check-in (Home + 5 questions + Completion)
```
Home/Today → Q1 Sleep → Q2 Mood → Q3 Feeding → Q4 Physical → Q5 Free Text → Insight → Home
```

### Flow 3: Escalation (Trigger → Support → Provider Match → Confirmation)
```
Check-in with Banner → Sleep Support Screen → Provider Results → Warm Intro Confirmation → Back to Check-in
```

---

## Flow 1: Onboarding Prototype

### Screen 1.1: Welcome / Splash
```
┌─────────────────────────────────────┐
│                                     │
│           [Firstweeks Logo]         │  ← 80px, centered
│                                     │
│     Postpartum recovery,            │  ← H1, centered
│     personalized for you.           │
│                                     │
│     ┌─────────────────────────┐     │
│     │      Get Started        │     │  ← Primary Button, full width
│     └─────────────────────────┘     │
│                                     │
│     Already have an account?        │
│     [Sign in]                       │  ← Ghost Button
│                                     │
│     🆘 Need help now?               │  ← Crisis Button (fixed bottom-right)
└─────────────────────────────────────┘
```

**Interactions**:
- `Get Started` → Screen 1.2
- `Sign in` → (external - not prototyped)
- Crisis button → Crisis bottom sheet

**Annotations**:
- Logo: Fade in 300ms on load
- No onboarding carousel — direct to value prop
- Crisis button visible immediately (trust signal)

---

### Screen 1.2: Delivery Type Selection
```
┌─────────────────────────────────────┐
│  ← Back                     1 of 4  │  ← Stepper (Profile → Feeding → Mental Health → Preview)
│                                     │
│  How did you deliver?               │  ← H2
│  This helps us ask the right        │  ← Body, muted
│  questions for your recovery.       │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ ○  Vaginal birth            │   │  ← Radio Card (Inset variant)
│  │     Includes assisted       │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ ○  C-section                │   │
│  │     Planned or emergency    │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ ○  Adoption / Surrogacy     │   │
│  │     Different recovery      │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │  ← Disabled state
│  │      Continue               │   │
│  └─────────────────────────────┘   │
│                                     │
│  🆘 Need help now?                  │
└─────────────────────────────────────┘
```

**Interactions**:
- Tap card → selects radio, enables Continue
- `Continue` → Screen 1.3
- `Back` → Screen 1.1
- Radio card selected state: Primary border + Primary-50 background

**Branching Logic** (for prototype):
- Vaginal → Screen 1.3 (Feeding)
- C-section → Screen 1.3 (Feeding) + flag for incision questions
- Adoption → Screen 1.3 (Feeding) + flag for different recovery questions

---

### Screen 1.3: Feeding Method
```
┌─────────────────────────────────────┐
│  ← Back                     2 of 4  │
│                                     │
│  How is feeding going?              │  ← H2
│  No judgment—just helps us          │  ← Body, muted
│  tailor your check-ins.             │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ ○  Exclusive breastfeeding  │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ ○  Combo (breast + formula) │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ ○  Exclusive formula        │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ ○  Pumping / Bottle feeding │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │      Continue               │   │
│  └─────────────────────────────┘   │
│                                     │
│  Struggling with feeding?           │
│  [Talk to a lactation consultant]   │  ← Ghost, opens provider matching (not prototyped)
│                                     │
│  🆘 Need help now?                  │
└─────────────────────────────────────┘
```

**Interactions**:
- Tap card → selects, enables Continue
- `Continue` → Screen 1.4
- `Back` → Screen 1.2
- Helper link → (not prototyped, show toast "Opens provider directory")

---

### Screen 1.4: Mental Health Baseline (PHQ-2 + GAD-2)
```
┌─────────────────────────────────────┐
│  ← Back                     3 of 4  │
│                                     │
│  How have you been feeling?         │  ← H2
│  This stays private. We use it to   │  ← Body, muted
│  personalize—not to diagnose.       │
│                                     │
│  Over the past 2 weeks:             │  ← H3
│                                     │
│  Little interest or pleasure        │
│  in doing things?                   │  ← Question
│  ○ Not at all  ○ Several days       │  ← Radio Group (horizontal)
│  ○ More than half  ○ Nearly daily   │
│                                     │
│  Feeling down, depressed,           │
│  or hopeless?                       │
│  ○ Not at all  ○ Several days       │
│  ○ More than half  ○ Nearly daily   │
│                                     │
│  Feeling nervous, anxious,          │
│  or on edge?                        │
│  ○ Not at all  ○ Several days       │
│  ○ More than half  ○ Nearly daily   │
│                                     │
│  Not able to stop or control        │
│  worrying?                          │
│  ○ Not at all  ○ Several days       │
│  ○ More than half  ○ Nearly daily   │
│                                     │
│  ┌─────────────────────────────┐   │  ← Info Card (Warm-100 bg)
│  │ ℹ️  Many moms feel this way. │   │
│  │     You're not alone.        │   │
│  │     [Resources]              │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │      Continue               │   │  ← Primary
│  └─────────────────────────────┘   │
│  [Skip for now]                     │  ← Ghost, below fold
│                                     │
│  🆘 Need help now?                  │
└─────────────────────────────────────┘
```

**Interactions**:
- Radio groups: single select per question
- `Continue` → Screen 1.5 (validates at least 1 answered or Skip tapped)
- `Skip for now` → Screen 1.5 (sets flag for later gentle prompt)
- `Resources` link → Crisis bottom sheet
- `Back` → Screen 1.3

**Validation**:
- If all 4 skipped + "Skip for now" not tapped → show inline error "Please answer at least one or tap Skip for now"

---

### Screen 1.5: Preview / Confirmation
```
┌─────────────────────────────────────┐
│  ← Back                     4 of 4  │
│                                     │
│  Your personalized check-ins        │  ← H2
│                                     │
│  ✓  Incision healing (C-section)    │  ← List with check icons
│  ✓  Feeding & latch comfort         │
│  ✓  Sleep & energy                  │
│  ✓  Mood check (weekly)             │
│  ✓  Bowel function & pain           │
│                                     │
│  Takes ~2 minutes daily.            │  ← Body, muted
│  Adjust anytime in Settings.        │
│                                     │
│  ┌─────────────────────────────┐   │
│  │  Start Day 1 Check-in       │   │  ← Primary, full width
│  └─────────────────────────────┘   │
│                                     │
│  🆘 Need help now?                  │
└─────────────────────────────────────┘
```

**Dynamic Content** (based on previous answers):
| Profile | Shows |
|---------|-------|
| C-section | "Incision healing", "Bowel function & pain", "Pain medication tracking" |
| Vaginal + tear | "Perineal healing", "Bowel function", "Sitting comfort" |
| Breastfeeding | "Feeding & latch comfort", "Breast health", "Milk supply" |
| Formula | "Feeding amounts", "Bottle prep", "Formula tolerance" |
| Anxiety history | "Mood check (weekly)", "Anxiety check-ins", "Sleep quality" |
| No MH history | "Mood check (bi-weekly)", "General wellbeing" |

**Interactions**:
- `Start Day 1 Check-in` → Flow 2 Screen 2.1 (Home)
- `Back` → Screen 1.4
- Each line: Pencil icon → (not prototyped, show toast "Editable in Settings")

---

## Flow 2: Daily Check-in Prototype

### Screen 2.1: Home / Today
```
┌─────────────────────────────────────┐
│  Firstweeks                    🔔 3 │  ← Header with notification badge
│                                     │
│  Good morning, Sarah          Day 22│
│                                     │
│  ┌─────────────────────────────┐   │  ← Elevated Card
│  │ Today's Check-in            │   │
│  │ 5 questions · ~2 min        │   │
│  │                             │   │
│  │ [Start Check-in]            │   │  ← Primary Button
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │  ← Inset Card
│  │ Your Recovery Snapshot      │   │
│  │                             │   │
│  │ Sleep      ████████░░  72%  │   │  ← Progress bars
│  │ Mood       ██████░░░░  60%  │   │
│  │ Feeding    █████████░  90%  │   │
│  │ Physical   ███████░░░  70%  │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ 📈  Trends    📋  History   │   │  ← Tab Bar (fixed bottom)
│  │ 👥  Support   ⚙️  Settings  │   │
│  └─────────────────────────────┘   │
│                                     │
│  🆘 Need help now?                  │  ← Crisis Button (fixed)
└─────────────────────────────────────┘
```

**Interactions**:
- `Start Check-in` → Screen 2.2 (Q1)
- Tab bar: `Trends` → (not prototyped), `History` → (not prototyped), `Support` → (not prototyped), `Settings` → (not prototyped)
- Notification bell → (not prototyped, show toast "3 unread messages")
- Crisis button → Crisis bottom sheet

---

### Screen 2.2-2.6: Question Carousel (5 Questions)

**Template** (same chrome, different content):
```
┌─────────────────────────────────────┐
│  ← Back                     2 of 5  │  ← Stepper
│                                     │
│  How many hours of sleep            │  ← H3 (Question Text)
│  did you get total?                 │
│                                     │
│  Count fragmented sleep too.        │  ← Helper Text (Body-sm, muted)
│  [Why we ask]                       │  ← Tooltip Trigger (Primary-600)
│                                     │
│  ┌─────────────────────────────┐   │
│  │  0    2    4    6    8   10+│   │  ← Slider (0-12+)
│  │  ████████████████░░░░░░░░░  │   │
│  │         5 hrs               │   │  ← Value Display
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │      Not today              │   │  ← Ghost Button
│  └─────────────────────────────┘   │
│  ┌─────────────────────────────┐   │
│  │      Next →                 │   │  ← Primary Button
│  └─────────────────────────────┘   │
│                                     │
│  🆘 Need help now?                  │
└─────────────────────────────────────┘
```

**Question Sequence** (adaptive based on onboarding):

| Step | C-section Profile | Vaginal + EBF Profile | Formula Profile |
|------|-------------------|----------------------|-----------------|
| 1 | Sleep hours (Slider) | Sleep hours (Slider) | Sleep hours (Slider) |
| 2 | Incision pain (0-10 Slider) | Mood (5-face Radio) | Mood (5-face Radio) |
| 3 | Bowel movement (Radio) | Feeding pain (0-10 Slider) | Baby wet diapers (Stepper) |
| 4 | Mood (5-face Radio) | Baby wet diapers (Stepper) | Energy level (5-point Radio) |
| 5 | Free text "What's hardest?" | Free text "What's hardest?" | Free text "What's hardest?" |

**Interactions per Question**:
- Input → enables `Next` (unless optional + skipped)
- `Not today` → logs skip, advances
- `Back` → previous question (preserves answer)
- `Why we ask` → Tooltip (show on tap/hold)
- Stepper tap → jump to that question (if answered)

**Tooltip Content Examples**:
- Sleep: "Sleep deprivation affects mood, healing, and milk supply. We ask daily to catch patterns early."
- Mood: "Perinatal mood changes affect 1 in 5 moms. Weekly check-ins help you and your provider spot trends."
- Feeding pain: "Pain isn't normal. Tracking helps identify latch issues, thrush, or mastitis early."
- Incision: "Increasing pain or redness can signal infection. Daily tracking catches changes between visits."

---

### Screen 2.7: Completion + Insight
```
┌─────────────────────────────────────┐
│  ✓  Check-in complete!              │  ← Success state
│                                     │
│  ┌─────────────────────────────┐   │  ← Insight Card (Elevated)
│  │ Your insight for today:     │   │
│  │                             │   │
│  │ "Sleep's been under 5 hrs   │   │  ← Dynamic based on answers
│  │  for 4 days. That's tough.  │   │
│  │  Want tips or support?"     │   │
│  │                             │   │
│  │ [See sleep tips] [Find help]│   │  ← Secondary + Primary
│  └─────────────────────────────┘   │
│                                     │
│  Next check-in: Tomorrow 8am        │  ← Body, muted
│                                     │
│  ┌─────────────────────────────┐   │
│  │          Done               │   │  ← Primary, closes flow
│  └─────────────────────────────┘   │
│                                     │
│  🆘 Need help now?                  │
└─────────────────────────────────────┘
```

**Insight Variations** (prototype 3 versions):
| Pattern | Insight Text | Actions |
|---------|--------------|---------|
| Sleep 4+ days <5hr | "Sleep's been under 5 hrs for 4 days. That's tough. Want tips or support?" | [See sleep tips] [Find help] |
| Mood struggling 3+ days | "You've had a few heavy days. You're not alone. Want to talk about it?" | [See mood resources] [Find a therapist] |
| Feeding pain 2+ days | "Feeding pain 2 days straight. Let's figure this out." | [Latch tips] [Find lactation help] |
| All good | "Today looks steady. Keep listening to your body." | [View trends] [Done] |

**Interactions**:
- `See sleep tips` → Flow 3 Screen 3.2 (Support Screen)
- `Find help` → Flow 3 Screen 3.3 (Provider Matching)
- `Done` → Screen 2.1 (Home)

---

## Flow 3: Escalation Prototype

### Screen 3.1: In-Check-in Escalation Banner
```
┌─────────────────────────────────────┐
│  ← Back                     2 of 5  │
│                                     │
│  ┌─────────────────────────────┐   │  ← Warning Banner (Warm-50 bg, Warning-300 border)
│  │ 🌙  Sleep's been rough      │   │
│  │     lately. You're not      │   │
│  │     alone—many moms hit     │   │
│  │     this wall around week 3.│   │
│  │                             │   │
│  │ [Talk about sleep] [Not now]│   │  ← Primary + Ghost
│  └─────────────────────────────┘   │
│                                     │
│  (Rest of check-in question...)     │  ← Question Card continues below
└─────────────────────────────────────┘
```

**Interactions**:
- `Talk about sleep` → Screen 3.2 (Support Screen)
- `Not now` → Dismisses banner, continues check-in
- Banner auto-reappears next session if pattern continues

---

### Screen 3.2: Sleep Support Screen
```
┌─────────────────────────────────────┐
│  ← Back                    Sleep    │
│                                     │
│  Sleep deprivation is real.         │  ← H2
│  Here are things that help:         │  ← Body
│                                     │
│  ┌─────────────────────────────┐   │  ← Accordion Cards
│  │ 💤  90-minute cycles        │   │
│  │     Wake at cycle end, not  │   │
│  │     middle. Try 4.5 or 6h.  │   │
│  │     [Read more]             │   │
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
│  │     [Read more]             │   │
│  └─────────────────────────────┘   │
│                                     │
│  Want personalized help?            │  ← H3
│                                     │
│  ┌─────────────────────────────┐   │
│  │ [Find a sleep specialist]   │   │  ← Primary Button
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ [Back to check-in]          │   │  ← Ghost Button
│  └─────────────────────────────┘   │
│                                     │
│  🆘 Need help now?                  │
└─────────────────────────────────────┘
```

**Interactions**:
- Accordion tap → expands/collapses (animate 250ms)
- `Find a sleep specialist` → Screen 3.3
- `Back to check-in` → Returns to check-in question (Screen 2.x)

---

### Screen 3.3: Provider Matching Results
```
┌─────────────────────────────────────┐
│  ← Back              Sleep Specialists
│                                     │
│  Showing 4 virtual providers        │  ← Body, muted
│  accepting Aetna, available this week│
│                                     │
│  ┌─────────────────────────────┐   │
│  │ [👩]  Dr. Sarah Chen        │   │  ← Provider Card
│  │      PMHNP · Perinatal      │   │
│  │      🏆 Firstweeks Vetted   │   │
│  │      ⭐ 4.9 (127 reviews)   │   │
│  │      💰 $0 copay (Aetna)    │   │
│  │      🕐 Next: Tomorrow 2pm  │   │
│  │      [Message Dr. Chen]     │   │  ← Warm Intro Button (Primary)
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ [👩]  Jamie Rivera, LCSW    │   │
│  │      CBT-I for Insomnia     │   │
│  │      🏆 Firstweeks Vetted   │   │
│  │      ⭐ 4.8 (89 reviews)    │   │
│  │      💰 $25 copay (Aetna)   │   │
│  │      🕐 Next: Today 6pm     │   │
│  │      [Message Jamie]        │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │  ← 2 more cards (scrollable)
│  │ ...                         │   │
│  └─────────────────────────────┘   │
│                                     │
│  [Filter: Insurance ▼] [Virtual ▼] │  ← Filter Chips (sticky bottom)
│  [Language ▼] [Gender ▼]           │
│                                     │
│  🆘 Need help now?                  │
└─────────────────────────────────────┘
```

**Interactions**:
- `Message Dr. Chen` → Screen 3.4 (Warm Intro Confirmation)
- Filter chips → Bottom Sheet (not prototyped, show toast "Filters applied")
- Scroll → More providers
- `Back` → Screen 3.2

---

### Screen 3.4: Warm Referral Confirmation
```
┌─────────────────────────────────────┐
│  ✓  Message sent to Dr. Chen        │  ← Success State
│                                     │
│  She usually replies within 4 hrs.  │  ← Body
│  You'll get a notification.         │
│                                     │
│  In the meantime:                   │  ← H3
│  • Try the 90-min cycle tip         │  ← Bullet List
│  • Ask partner for a 4hr shift      │
│  • Text CRISIS to 741741 anytime    │
│                                     │
│  ┌─────────────────────────────┐   │
│  │      Back to check-in       │   │  ← Primary
│  └─────────────────────────────┘   │
│  ┌─────────────────────────────┐   │
│  │      View my messages       │   │  ← Secondary
│  └─────────────────────────────┘   │
│                                     │
│  🆘 Need help now?                  │
└─────────────────────────────────────┘
```

**Interactions**:
- `Back to check-in` → Returns to check-in flow (Screen 2.x)
- `View my messages` → (Not prototyped, show toast "Opens Messages")

---

## Prototype Navigation Map

```
ONBOARDING                          DAILY CHECK-IN                    ESCALATION
┌─────────────┐                     ┌─────────────┐                   ┌─────────────┐
│ 1.1 Welcome │──Get Started──▶│ 1.2 Delivery  │──Continue──▶│ 1.3 Feeding   │
└─────────────┘                  └─────────────┘                 └─────────────┘
                                                          │
                                                          ▼
┌─────────────┐                     ┌─────────────┐        ┌─────────────┐
│ 1.5 Preview │◀──Continue────│ 1.4 Mental    │◀Continue──│ (Branch)    │
│  (Confirm)  │                  │  Health       │          │             │
└─────────────┘                  └─────────────┘          └─────────────┘
       │                                                          
       ▼                                                          
┌─────────────┐                     ┌─────────────┐                 
│ 2.1 Home    │──Start Check-in──▶│ 2.2 Q1      │──Next──▶│ 2.3 Q2     │
│  (Today)    │                     │  (Sleep)    │         │  (Mood)    │
└─────────────┘                     └─────────────┘          └─────────────┘
                                                          │
                                                          ▼ (5 days poor sleep + low mood)
┌─────────────┐                     ┌─────────────┐        ┌─────────────┐
│ 2.7 Done    │◀──Done────────│ 2.6 Complete  │◀Next────│ 2.4-2.5 Q3-5│
│  (Home)     │                  │  + Insight    │         │             │
└─────────────┘                  └─────────────┘          └─────────────┘
       ▲                                                          
       │         ┌─────────────┐                  ┌─────────────┐
       └─────────│ 3.1 Banner  │──Talk about──▶│ 3.2 Support │
                 │ (in Q2)     │   sleep       │  (Sleep)    │
                 └─────────────┘                └─────────────┘
                          ▲                           │
                          │                           ▼
                 ┌─────────────┐                ┌─────────────┐
                 │ 3.4 Confirm │◀Message──────│ 3.3 Providers│
                 │             │                │  (Results)  │
                 └─────────────┘                └─────────────┘
```

---

## Prototype Interaction Specs (Figma Prototype Settings)

### Transitions
| Interaction | Transition | Duration | Easing |
|-------------|------------|----------|--------|
| Forward (Next/Continue) | Slide Left | 300ms | Standard |
| Backward (Back) | Slide Right | 300ms | Standard |
| Modal/Bottom Sheet | Slide Up | 300ms | Decelerate |
| Dismiss Modal | Slide Down | 250ms | Accelerate |
| Accordion Expand | Height Auto | 250ms | Standard |
| Tooltip Show | Fade + Scale | 150ms | Standard |
| Button Press | Scale 0.98 | 100ms | Standard |

### Fixed Elements (All Screens)
- Crisis Button: Fixed bottom-right, z-index 1000
- Tab Bar: Fixed bottom (Home flow only)
- Header: Fixed top (Home flow only)

### Device Frame
- iPhone 14 Pro (393x852) — primary
- iPhone SE (375x667) — test small screen
- Pixel 7 (412x915) — test Android

### Accessibility in Prototype
- [ ] Tab order logical
- [ ] Focus visible on all interactive elements
- [ ] Screen reader labels on all buttons/inputs
- [ ] Color not sole indicator (icons + text)
- [ ] Reduced motion: disable slide transitions

---

## Testing Script (For Moderator)

### Task 1: Onboarding (5 min)
> "You've just downloaded Firstweeks. Set up your profile as if you're 3 weeks postpartum, had a C-section, are combo feeding, and have a history of anxiety."
**Observe**: Hesitation points, Skip usage, tone reaction to MH questions

### Task 2: First Check-in (5 min)
> "Complete today's check-in. Take your time, think aloud."
**Observe**: Question comprehension, input ease, "Why we ask" usage, skip behavior

### Task 3: Escalation (5 min)
> "Imagine you've had terrible sleep for 5 nights and mood's been low. You open the app and see a banner. Show me what you'd do."
**Observe**: Banner reaction, action choice, support screen engagement, provider card trust signals

### Task 4: Provider Matching (3 min)
> "You decide to message a sleep specialist. Pick one and send a message."
**Observe**: Filter usage, card comparison, warm intro understanding

### Post-Task Questions (per task)
1. "How did that feel?" (1-5: Very stressful → Very easy)
2. "What was clear? What was confusing?"
3. "Would you trust this with your health data?"
4. "What would you change?"

---

## Figma Prototype Setup Checklist

- [ ] All screens created in "Pages/Prototype/Mobile App Prototype"
- [ ] Component instances used (not detached frames)
- [ ] Prototype connections set (no broken links)
- [ ] Fixed elements configured (crisis button, tab bar, header)
- [ ] Overflow scrolling on long screens (Support, Providers)
- [ ] Tooltip interactions (on tap/hold)
- [ ] Accordion interactions (on tap)
- [ ] Radio/Checkbox state changes
- [ ] Slider drag + value update
- [ ] Stepper tap navigation
- [ ] Success/error states on buttons
- [ ] Loading states (optional for low-fi)
- [ ] Device frame: iPhone 14 Pro
- [ ] Share link: "Anyone with link can view prototype"
- [ ] Password protected (if required by IRB)
- [ ] Comments enabled for team feedback

---

## Prototype Validation Checklist (Pre-Testing)

| Check | Status |
|-------|--------|
| All 3 flows connect end-to-end | ⬜ |
| No dead ends (every screen has forward/back) | ⬜ |
| Crisis button accessible from every screen | ⬜ |
| Skip paths work (Not today, Skip for now) | ⬜ |
| Dynamic content placeholders noted | ⬜ |
| Branching logic documented (not all prototyped) | ⬜ |
| Toast messages for non-prototyped actions | ⬜ |
| Tested on iPhone 14 Pro + SE frames | ⬜ |
| Accessibility audit passed | ⬜ |
| Stakeholder review complete | ⬜ |