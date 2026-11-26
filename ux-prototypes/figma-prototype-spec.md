# Firstweeks — Figma Prototype Build Specification

**Source**: Wireframes (`ux-wireframes/wireframes.md`) + Low-Fi Prototype Specs (`ux-prototypes/low-fi-prototypes.md`) + Design System (`ux-design-system/design-system.md` + `figma-file-structure.md`)

**Purpose**: Single source of truth for building the clickable Figma prototype for Phase 2 usability testing

**Fidelity**: Low-fi (grayscale + primary color only) using design system components

---

## Figma File Setup

### File Structure
```
Firstweeks Design System (Team Library) → PUBLISHED
├── Foundations (Colors, Typography, Spacing, Shadows, Radius, Motion, Breakpoints, Z-Index)
├── Atoms (Button, Input, Radio, Checkbox, Slider, Stepper, Chip, Badge, Avatar, Tooltip, Divider, Spinner, Icon)
├── Molecules (Card, QuestionCard, EscalationBanner, ProviderCard, ProgressStepper, BottomSheet, Modal, Toast, EmptyState, ListItem, Accordion, TabBar, NavBar, SearchField, FilterChips, RatingStars, CrisisButton)
├── Organisms (OnboardingFlow, DailyCheckInFlow, EscalationFlow, ProviderDirectory, ClinicianDashboard, SettingsProfile, CrisisResources)
├── Templates (MobileAppShell, MobileOnboardingShell, MobileCheckInShell, WebDashboardShell, WebDetailDrawerShell, ErrorOfflineShell)
└── Pages
    ├── Mobile App Prototype ← BUILD HERE
    ├── Clinician Dashboard Prototype
    ├── Partner View Prototype
    └── Accessibility Annotations
```

### Prototype Settings
- **Device Frame**: iPhone 14 Pro (393×852) — primary
- **Also test**: iPhone SE (375×667), Pixel 7 (412×915)
- **Background**: Warm-50 (`#fefaf6`)
- **Transitions**: 
  - Forward: Slide Left 300ms Standard
  - Backward: Slide Right 300ms Standard
  - Modal/Bottom Sheet: Slide Up 300ms Decelerate
  - Dismiss: Slide Down 250ms Accelerate

---

## Component Library Mapping

### Atoms (Use Instances from Team Library)

| Component | Variants Needed | States Needed |
|-----------|-----------------|---------------|
| **Button** | Primary, Secondary, Outline, Ghost, Crisis | Default, Hover, Active, Disabled, Loading, Focus |
| **Input** | Text, Numeric, Multiline | Default, Focus, Filled, Error, Disabled |
| **RadioGroup** | Horizontal, Vertical | Default, Selected, Disabled, Error |
| **Checkbox** | Single, Group | Default, Checked, Indeterminate, Disabled |
| **Slider** | 0-10, 0-12+, Custom labels | Default, Focus, Active, Disabled |
| **Stepper** | Default | Default, Disabled |
| **Chip** | Filter, Category | Default, Selected, Disabled |
| **Badge** | Status (Vetted, Virtual, Insurance, etc.) | Default |
| **Avatar** | Photo, Initials, Fallback | Default |
| **Tooltip** | Top, Bottom | Default |
| **Icon** | Custom perinatal + Lucide | Default |
| **Divider** | Horizontal | Default |
| **Spinner** | Small, Medium | Default |

### Molecules (Use Instances from Team Library)

| Component | Variants Needed | Key Props |
|-----------|-----------------|-----------|
| **Card** | Default, Elevated, Inset, Alert | — |
| **QuestionCard** | — | question, helperText, whyWeAsk, input, progress, optional, onNext, onSkip, onBack, isLast |
| **EscalationBanner** | Sleep, Mood, Feeding, Physical, Compound | variant, headline, body, actions[], dismissible, onDismiss |
| **ProviderCard** | — | provider{}, onWarmIntro, onSave, onShare |
| **ProgressStepper** | — | steps[], currentStep, showProgress |
| **BottomSheet** | — | snapPoints, handleIndicator, onClose |
| **Modal** | — | — |
| **TabBar** | — | items[], selectedIndex, onSelect |
| **NavBar** | — | title, leading, trailing |
| **FilterChips** | — | groups[], onChange |
| **CrisisButton** | — | position, label, onPress |

---

## Screen Build Checklist

### Flow 1: Onboarding (5 screens)

#### Screen 1.1: Welcome / Splash
- [ ] Frame: iPhone 14 Pro, Warm-50 bg
- [ ] Logo: 80px, centered, fade-in 300ms
- [ ] Text: "Postpartum recovery, personalized for you." (H1 + Body-lg, Warm-900)
- [ ] Button: Primary, full-width, "Get Started" → Screen 1.2
- [ ] Button: Ghost, "Sign in" → (external)
- [ ] CrisisButton: Fixed bottom-right, "Need help now?" → Crisis bottom sheet

#### Screen 1.2: Delivery Type Selection
- [ ] Frame: iPhone 14 Pro, Warm-50 bg
- [ ] NavBar: Back (←) + Stepper "1 of 4" (Profile → Feeding → Mental Health → Preview)
- [ ] Heading: "How did you deliver?" (H2)
- [ ] Subtext: "This helps us ask the right questions for your recovery." (Body, muted)
- [ ] Radio Cards (3): Inset variant, full-width, 12px gap
  - Vaginal birth (includes assisted)
  - C-section (planned or emergency)
  - Adoption / Surrogacy (different recovery)
- [ ] Button: Primary, "Continue" → disabled until selection → Screen 1.3
- [ ] CrisisButton: Fixed bottom-right

#### Screen 1.3: Feeding Method
- [ ] NavBar: Back + Stepper "2 of 4"
- [ ] Heading: "How is feeding going?" (H2)
- [ ] Subtext: "No judgment—just helps us tailor your check-ins." (Body, muted)
- [ ] Radio Cards (4): Inset variant
  - Exclusive breastfeeding
  - Combo (breast + formula)
  - Exclusive formula
  - Pumping / Bottle feeding
- [ ] Button: Primary, "Continue" → Screen 1.4
- [ ] Ghost Button: "Talk to a lactation consultant" → toast "Opens provider directory"
- [ ] CrisisButton: Fixed bottom-right

#### Screen 1.4: Mental Health Baseline (PHQ-2 + GAD-2)
- [ ] NavBar: Back + Stepper "3 of 4"
- [ ] Heading: "How have you been feeling?" (H2)
- [ ] Subtext: "This stays private. We use it to personalize—not to diagnose." (Body, muted)
- [ ] Section: "Over the past 2 weeks:" (H3)
- [ ] Radio Groups (4 questions, horizontal):
  1. Little interest or pleasure in doing things?
  2. Feeling down, depressed, or hopeless?
  3. Feeling nervous, anxious, or on edge?
  4. Not able to stop or control worrying?
- [ ] Options per group: "Not at all", "Several days", "More than half", "Nearly daily"
- [ ] Info Card: Warm-100 bg, "Many moms feel this way. You're not alone. [Resources]"
- [ ] Button: Primary, "Continue" → validates ≥1 answered or Skip tapped → Screen 1.5
- [ ] Ghost Button: "Skip for now" → sets flag → Screen 1.5
- [ ] CrisisButton: Fixed bottom-right

#### Screen 1.5: Preview / Confirmation
- [ ] NavBar: Back + Stepper "4 of 4"
- [ ] Heading: "Your personalized check-ins" (H2)
- [ ] Dynamic List (check icons): Based on profile branching
  - C-section → Incision healing, Bowel function & pain, Pain medication tracking
  - Vaginal + tear → Perineal healing, Bowel function, Sitting comfort
  - Breastfeeding → Feeding & latch comfort, Breast health, Milk supply
  - Formula → Feeding amounts, Bottle prep, Formula tolerance
  - Anxiety history → Mood check (weekly), Anxiety check-ins, Sleep quality
  - No MH history → Mood check (bi-weekly), General wellbeing
- [ ] Text: "Takes ~2 minutes daily. Adjust anytime in Settings." (Body, muted)
- [ ] Button: Primary, full-width, "Start Day 1 Check-in" → Flow 2 Screen 2.1
- [ ] CrisisButton: Fixed bottom-right

---

### Flow 2: Daily Check-in (7 screens)

#### Screen 2.1: Home / Today
- [ ] Frame: iPhone 14 Pro, Warm-50 bg
- [ ] Header: "Firstweeks" + Notification Bell (badge "3") + Tab Bar
- [ ] Greeting: "Good morning, Sarah" + "Day 22"
- [ ] Elevated Card: "Today's Check-in" + "5 questions · ~2 min" + Primary Button "Start Check-in" → Screen 2.2
- [ ] Inset Card: "Your Recovery Snapshot" with 4 progress bars:
  - Sleep 72% (green)
  - Mood 60% (amber)
  - Feeding 90% (green)
  - Physical 70% (green)
- [ ] Tab Bar (fixed bottom): Trends, History, Support, Settings
- [ ] CrisisButton: Fixed bottom-right

#### Screens 2.2-2.6: Question Carousel (5 questions)
**Template** (duplicate 5x, swap content):
- [ ] NavBar: Back + Stepper "X of 5"
- [ ] Question Text (H3): e.g., "How many hours of sleep did you get total?"
- [ ] Helper Text (Body-sm, muted): e.g., "Count fragmented sleep too."
- [ ] Tooltip Trigger: "Why we ask" (Primary-600) → Tooltip with clinical rationale
- [ ] Input Component (varies by question):
  - Q1 Sleep: Slider 0-12+, labels 0/2/4/6/8/10+, value display
  - Q2 Mood: Radio Group horizontal, 5 faces + labels (Great → Really hard)
  - Q3 Feeding: Slider 0-10 + "N/A" option
  - Q4 Physical: Radio Group vertical (Yes/No/Uncomfortable)
  - Q5 Free Text: Expanding Textarea, placeholder "What's hardest?"
- [ ] Button Group: Ghost "Not today" (logs skip) + Primary "Next →" (enabled on input)
- [ ] CrisisButton: Fixed bottom-right

**Adaptive Question Sets** (per persona):
| Step | C-section | Vaginal + EBF | Formula |
|------|-----------|---------------|---------|
| 1 | Sleep hours | Sleep hours | Sleep hours |
| 2 | Incision pain (0-10) | Mood (5-face) | Mood (5-face) |
| 3 | Bowel movement (Radio) | Feeding pain (0-10) | Baby wet diapers (Stepper) |
| 4 | Mood (5-face) | Baby wet diapers (Stepper) | Energy level (5-point) |
| 5 | Free text | Free text | Free text |

#### Screen 2.7: Completion + Insight
- [ ] Success state: Checkmark + "Check-in complete!"
- [ ] Insight Card (Elevated): Dynamic based on answers
  - Sleep 4+ days <5hr: "Sleep's been under 5 hrs for 4 days. That's tough. Want tips or support?" + [See sleep tips] [Find help]
  - Mood struggling 3+ days: "You've had a few heavy days. You're not alone. Want to talk about it?" + [See mood resources] [Find a therapist]
  - Feeding pain 2+ days: "Feeding pain 2 days straight. Let's figure this out." + [Latch tips] [Find lactation help]
  - All good: "Today looks steady. Keep listening to your body." + [View trends] [Done]
- [ ] Text: "Next check-in: Tomorrow 8am" (Body, muted)
- [ ] Button: Primary "Done" → Screen 2.1
- [ ] CrisisButton: Fixed bottom-right

---

### Flow 3: Escalation (4 screens)

#### Screen 3.1: In-Check-in Escalation Banner
- [ ] Appears at top of Question Card (Screen 2.x) when pattern detected
- [ ] Banner: Warning-50 bg, Warning-300 border, Moon icon
- [ ] Text: "Sleep's been rough lately. You're not alone—many moms hit this wall around week 3."
- [ ] Actions: Primary "Talk about sleep" → Screen 3.2, Ghost "Not now" → dismisses, continues check-in
- [ ] Auto-reappears next session if pattern continues

#### Screen 3.2: Sleep Support Screen
- [ ] NavBar: Back + "Sleep" title
- [ ] Heading: "Sleep deprivation is real." (H2)
- [ ] Subtext: "Here are things that help:" (Body)
- [ ] Accordion Cards (3):
  1. "90-minute cycles" → "Wake at cycle end, not middle. Try 4.5 or 6h. [Read more]"
  2. "Safe co-sleeping" → "AAP guidelines if you bed-share. [Read more]"
  3. "Partner/shift plan" → "You take 10pm-2am, I'll take 2am-6am. [Read more]"
- [ ] Button: Primary "Find a sleep specialist" → Screen 3.3
- [ ] Button: Ghost "Back to check-in" → returns to check-in question
- [ ] CrisisButton: Fixed bottom-right

#### Screen 3.3: Provider Matching Results
- [ ] NavBar: Back + "Sleep Specialists"
- [ ] Subtext: "Showing 4 virtual providers accepting Aetna, available this week"
- [ ] Provider Cards (4, scrollable):
  - Avatar, Name, Credentials, Specialty
  - Badges: Firstweeks Vetted, Virtual visits, In-network: Aetna
  - Rating: 4.9 (127 reviews)
  - Cost: $0 copay (Aetna)
  - Availability: "Next: Tomorrow 2pm"
  - Button: Primary "Message Dr. Chen" → Screen 3.4
- [ ] Filter Chips (sticky bottom): Insurance, Virtual, Language, Gender
- [ ] CrisisButton: Fixed bottom-right

#### Screen 3.4: Warm Referral Confirmation
- [ ] Success state: Checkmark + "Message sent to Dr. Chen"
- [ ] Text: "She usually replies within 4 hrs. You'll get a notification."
- [ ] Tips List: "Try the 90-min cycle tip", "Ask partner for a 4hr shift", "Text CRISIS to 741741 anytime"
- [ ] Button: Primary "Back to check-in" → Flow 2 Screen 2.x
- [ ] Button: Secondary "View my messages" → toast "Opens Messages"
- [ ] CrisisButton: Fixed bottom-right

---

## Crisis Resources Bottom Sheet (Global)

**Trigger**: CrisisButton (fixed bottom-right), shake gesture, "crisis" voice command

- [ ] Bottom Sheet: Snap points [0.4, 0.7, 1.0], handle indicator
- [ ] Heading: "Need help right now?" (🆘)
- [ ] Sections:
  - **Danger**: 911 (US) / 999 (UK)
  - **Mental Health**: 988, Text HOME to 741741, Postpartum Support Intl 1-800-944-4773
  - **Domestic Violence**: 1-800-799-7233
  - **Your Provider**: [Dynamic on-call number]
- [ ] Button: "Close" → dismisses sheet
- [ ] No tracking on open

---

## Prototype Navigation Connections

```
ONBOARDING                          DAILY CHECK-IN                    ESCALATION
1.1 Welcome ──Get Started──▶ 1.2 Delivery ──Continue──▶ 1.3 Feeding ──Continue──▶ 1.4 Mental Health
                                                                                      │
                                                                                      ▼ (branch)
1.5 Preview ◀──Continue──── 1.4 Mental Health ◀Continue── (Branch)
    │
    ▼ Start Day 1 Check-in
2.1 Home ──Start Check-in──▶ 2.2 Q1 Sleep ──Next──▶ 2.3 Q2 Mood ──Next──▶ 2.4 Q3 Feeding
                                                                          │
                                                                          ▼ (5 days poor sleep + low mood)
2.7 Done ◀──Done──────── 2.6 Complete + Insight ◀Next──── 2.4-2.5 Q3-5
    ▲
    │         3.1 Banner (in Q2) ──Talk about sleep──▶ 3.2 Support Sleep
    │                           ▲                           │
    │                           │                           ▼
    └─────────────────────────── 3.4 Confirm ◀Message──── 3.3 Providers Results
```

---

## Dynamic Content Logic (For Prototype)

### Onboarding Branching Flags
```javascript
const profile = {
  deliveryType: 'vaginal' | 'c-section' | 'adoption',
  feedingMethod: 'ebf' | 'combo' | 'formula' | 'pumping',
  mentalHealth: {
    phq2: number, // 0-6
    gad2: number, // 0-6
    skipped: boolean
  }
}

// Question set selection
function getQuestionSet(profile, day) {
  if (profile.deliveryType === 'c-section') return C_SECTION_SET[day];
  if (profile.feedingMethod === 'ebf' && profile.mentalHealth.phq2 >= 3) return ANXIETY_BF_SET[day];
  if (profile.feedingMethod === 'formula') return FORMULA_SET[day];
  return DEFAULT_SET[day];
}
```

### Escalation Triggers (Check After Each Check-in)
```javascript
const triggers = {
  sleep: (history) => history.filter(d => d.sleepHours < 4).length >= 5,
  mood: (history) => history.filter(d => d.moodScore >= 3).length >= 3, // PHQ-2 ≥3
  feeding: (history) => history.filter(d => d.feedingPain >= 8).length >= 2,
  physical: (history) => history.some(d => d.incisionRedness || d.fever || d.heavyBleeding)
};
```

### Insight Generation
```javascript
function generateInsight(answers, history) {
  if (triggers.sleep(history)) return SLEEP_INSIGHT;
  if (triggers.mood(history)) return MOOD_INSIGHT;
  if (triggers.feeding(history)) return FEEDING_INSIGHT;
  return GOOD_INSIGHT;
}
```

---

## Accessibility Annotations (Per Screen)

| Screen | Focus Order | ARIA Labels | Color Contrast | Touch Targets | Reduced Motion |
|--------|-------------|-------------|----------------|---------------|----------------|
| All | Logical (top→bottom) | All buttons/inputs | 4.5:1 text, 3:1 UI | 48×48px min | Disable slide transitions |
| Crisis Button | Last in tab order | "Emergency resources" | 7:1 (AAA) | 48×48px | No pulse animation |
| Question Card | Question → Input → Why we ask → Not today → Next | Input: aria-describedby helper | 4.5:1 | Slider thumb 48px | No slide on stepper tap |
| Escalation Banner | Banner first in check-in | "Sleep support notice..." | 4.5:1 | Buttons 48px | No entrance pulse |
| Provider Card | Photo → Name → Badges → Actions | "Message Dr. Sarah Chen" | 4.5:1 | Message button 48px | — |

---

## Handoff Checklist (Pre-Testing)

| Check | Status |
|-------|--------|
| All screens use design system component instances | ⬜ |
| No detached frames / overridden component properties | ⬜ |
| Prototype connections set (no broken links) | ⬜ |
| Fixed elements configured (crisis button, tab bar, header) | ⬜ |
| Overflow scrolling on long screens (Support, Providers) | ⬜ |
| Tooltip interactions (on tap/hold) | ⬜ |
| Accordion interactions (on tap) | ⬜ |
| Radio/Checkbox state changes | ⬜ |
| Slider drag + value update | ⬜ |
| Stepper tap navigation | ⬜ |
| Success/error states on buttons | ⬜ |
| Device frame: iPhone 14 Pro | ⬜ |
| Share link: "Anyone with link can view prototype" | ⬜ |
| Password protected (IRB requirement) | ⬜ |
| Comments enabled for team feedback | ⬜ |
| Tested on iPhone 14 Pro + SE frames | ⬜ |
| Accessibility audit passed | ⬜ |
| Stakeholder review complete | ⬜ |

---

## File Naming Convention (Figma Pages)

```
Pages/Prototype/Mobile App Prototype/
├── 1.1 Welcome
├── 1.2 Delivery Type
├── 1.3 Feeding Method
├── 1.4 Mental Health Baseline
├── 1.5 Preview Confirmation
├── 2.1 Home Today
├── 2.2 Q1 Sleep
├── 2.3 Q2 Mood
├── 2.4 Q3 Feeding
├── 2.5 Q4 Physical
├── 2.6 Q5 Free Text
├── 2.7 Completion Insight
├── 3.1 Escalation Banner (overlay on 2.x)
├── 3.2 Sleep Support
├── 3.3 Provider Matching
├── 3.4 Warm Referral Confirmation
├── Crisis Bottom Sheet
└── Crisis Button (global component)
```

---

## Testing Script Reference (For Moderator)

See `ux-prototypes/low-fi-prototypes.md` → "Testing Script (For Moderator)" section for full task scripts and observation points.

**Key Tasks**:
1. Onboarding (5 min) — C-section, combo feeding, anxiety history
2. First Check-in (5 min) — Think aloud
3. Escalation (5 min) — 5 days poor sleep + low mood
4. Provider Matching (3 min) — Pick and message specialist

**Post-Task Questions**:
1. "How did that feel?" (1-5)
2. "What was clear? What was confusing?"
3. "Would you trust this with your health data?"
4. "What would you change?"

---

## Next Steps After Prototype Build

1. **Internal pilot** — 2 team members complete all 4 tasks
2. **Fix broken links / interaction bugs**
3. **Accessibility audit** — VoiceOver, keyboard, contrast, touch targets
4. **Stakeholder review** — CEO, CTO, CMO walkthrough
5. **IRB submission** — Include prototype link for review
6. **Recruit participants** — Begin scheduling Week 3-4 sessions