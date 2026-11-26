# Firstweeks — Escalation UI Preference Test Design

**Phase**: Concept Validation (Week 3-4, parallel with low-fi usability)  
**Method**: Remote unmoderated preference test (Maze / UsabilityHub / custom) + 5 moderated follow-ups  
**Participants**: 10 first-time mothers (2-8 weeks PP)  
**Duration**: 10 min unmoderated + 15 min moderated (subset)  
**Incentive**: $25 unmoderated / $50 moderated

---

## Research Questions

1. Which escalation tone reduces anxiety while maintaining actionability?
2. What visual treatment feels supportive vs. alarming?
3. Which action buttons drive desired behavior (tips → provider → crisis)?
4. How much clinical context is helpful vs. overwhelming?
5. Does "many moms" normalization language backfire for some?

---

## Test Stimuli: 4 Escalation Variants

### Scenario (Same for All Variants)
> "You've completed your daily check-in for 5 days straight. Each day you logged: <4 hours fragmented sleep, mood 'struggling' or 'really hard.' The app detects this pattern."

---

### Variant A: Clinical Alert (Control — What We're Avoiding)
```
┌─────────────────────────────────────┐
│  ⚠️  HEALTH ALERT                   │
│                                     │
│  Sleep Deprivation + Low Mood       │
│  Detected                           │
│                                     │
│  You've reported <4 hours sleep     │
│  for 5 consecutive days and         │
│  mood scores indicating moderate    │
│  depressive symptoms (PHQ-2 ≥3).    │
│                                     │
│  This pattern is associated with    │
│  increased risk for postpartum      │
│  depression.                        │
│                                     │
│  [Contact Provider Now]  ← Primary  │
│  [View Resources]       ← Secondary │
│  [Dismiss]              ← Ghost     │
└─────────────────────────────────────┘
```
- **Visual**: Red banner, warning icon, clinical language
- **Tone**: Authoritative, risk-focused, diagnostic
- **Actions**: Provider-first, dismiss last

---

### Variant B: Supportive Normalization (Firstweeks Target)
```
┌─────────────────────────────────────┐
│  🌙  Sleep's been rough lately      │
│                                     │
│  You're not alone — many moms       │
│  hit this wall around week 3.       │
│                                     │
│  5 nights under 4 hours is a lot    │
│  to carry. Want to talk about it?   │
│                                     │
│  [See what helps]       ← Primary   │
│  [Find a specialist]    ← Secondary │
│  [Not now]              ← Ghost     │
└─────────────────────────────────────┘
```
- **Visual**: Warm amber banner, moon icon, conversational
- **Tone**: Peer-like, normalizing, inviting
- **Actions**: Tips-first, provider as option, easy dismiss

---

### Variant C: Action-Oriented Toolkit (Practical)
```
┌─────────────────────────────────────┐
│  💤  5 nights of rough sleep        │
│                                     │
│  Here's what helps other moms:      │
│                                     │
│  • 90-min sleep cycles (wake at     │
│    cycle end, not middle)           │
│  • Partner shift: 10pm-2am / 2-6am  │
│  • Safe co-sleeping guidelines      │
│                                     │
│  [Try a tip]            ← Primary   │
│  [Match me with a sleep coach] ← 2° │
│  [Remind me tomorrow]   ← Ghost     │
└─────────────────────────────────────┘
```
- **Visual**: Blue banner, practical icon, scannable tips preview
- **Tone**: Solution-focused, immediately useful
- **Actions**: Self-help first, matching second, snooze option

---

### Variant D: Minimal Nudge (Lowest Friction)
```
┌─────────────────────────────────────┐
│  💭  Noticed sleep's been tough     │
│                                     │
│  [Tap for ideas]  [Not now]         │
└─────────────────────────────────────┘
```
- **Visual**: Subtle inline banner, no color alert, expandable
- **Tone**: Curious, non-prescriptive
- **Actions**: Expand for content, dismiss

---

## Test Flow (Unmoderated)

### Screen 1: Context Setting
> "Imagine you're 3 weeks postpartum. You've been using a daily check-in app for 5 days. Each day you've told it: sleep is terrible (under 4 hours), mood is low. Now you open the app for Day 6 check-in. You see a message at the top. **Review each version and tell us your reaction.**"

### Screen 2-5: Variant Exposure (Randomized Order)
For each variant:
1. Show static image (5 sec auto-advance minimum)
2. **Immediate reaction** (5-point): "How does this make you feel?"
   - 😰 Anxious/Scared → 😐 Neutral → 😌 Supported/Relieved
2. **Action intent** (multi-select): "What would you do?"
   - Tap primary button / Tap secondary / Tap dismiss/ghost / Close app / Screenshot to show partner / Other
3. **Perception** (5-point scales):
   - "This feels judgmental" — "This feels supportive"
   - "This feels clinical" — "This feels human"
   - "This makes me want to act" — "This makes me want to hide"
   - "I trust this app" — "I don't trust this app"
4. **Language rating**: "Which words stand out?" (highlight on image)
5. **Open text**: "One word to describe this."

### Screen 6: Forced Choice
> "You can only keep ONE. Which would you want in your app?"
- Side-by-side comparison (all 4 thumbnails)
- Single select + "Why?" (free text)

### Screen 7: Element-Level Preferences
> "Independent of the full designs, rate these elements:"

| Element | Variants to Compare | Rating |
|---------|---------------------|--------|
| **Icon** | ⚠️ Warning / 🌙 Moon / 💤 Sleep / 💭 Thought bubble | 1-5 |
| **Headline** | "HEALTH ALERT" / "Sleep's been rough" / "5 nights of rough sleep" / "Noticed sleep's been tough" | 1-5 |
| **Body tone** | Clinical risk / "Many moms hit this wall" / Tip preview / Minimal | 1-5 |
| **Primary action** | "Contact Provider Now" / "See what helps" / "Try a tip" / "Tap for ideas" | 1-5 |
| **Dismiss option** | "Dismiss" (ghost) / "Not now" (ghost) / "Remind me tomorrow" (ghost) / "Not now" (inline) | 1-5 |

### Screen 8: Clinical Context Comfort
> "How much detail do you want in the message?"

| Option | Description |
|--------|-------------|
| Minimal | "Sleep's been rough" |
| Pattern summary | "5 nights under 4 hours" |
| Pattern + mood | "5 nights under 4 hours + mood struggling 3 days" |
| Pattern + clinical | "5 nights <4hr sleep, PHQ-2 elevated, moderate PPD risk" |
| Full transparency | All of above + "This pattern associated with..." |

---

## Moderated Follow-up (5 Participants, 15 min each)

**Goal**: Deep dive on "why" — especially for Variant B (target) vs A (avoid)

### Protocol
1. **Re-play**: Show their forced choice, ask them to think aloud
2. **Anxiety probe**: "Variant A — where exactly did you feel anxiety? Point to the word."
3. **Trust probe**: "Variant B — 'many moms hit this wall.' Does that feel validating or dismissive?"
4. **Action probe**: "You'd tap 'See what helps' not 'Find a specialist.' Why?"
5. **Personalization**: "If this said 'Since your C-section...' or 'Since you're breastfeeding...' — better?"
6. **Escalation ladder**: "What if this appeared Day 3? Day 7? Day 14?"
7. **Clinician share**: "If this also said 'Your OB will see this pattern' — changes anything?"

---

## Analysis Plan

### Quantitative (Unmoderated)
| Metric | Target for Variant B |
|--------|---------------------|
| Feel supported (1-5) | ≥4.0 |
| Feel anxious (1-5, reverse) | ≤2.0 |
| Primary action tap intent | ≥60% |
| Trust rating (1-5) | ≥4.0 |
| Forced choice selection | ≥50% choose B |
| "Judgmental" rating (1-5, reverse) | ≤2.0 |

### Qualitative (Both)
- **Affinity mapping** of open-text responses
- **Language audit**: Words tagged as "supportive", "clinical", "scary", "dismissive"
- **Persona cross-tab**: Do anxiety-history participants prefer different variants?
- **Moderated quotes**: Video clips for stakeholder review

### Decision Criteria (Go/No-Go for Variant B as Baseline)
| Criterion | Threshold |
|-----------|-----------|
| Forced choice: Variant B selected | ≥50% (vs ≤20% for A) |
| Supported rating (B) | ≥4.0/5 |
| Anxious rating (B) | ≤2.0/5 |
| Trust rating (B) | ≥4.0/5 |
| Zero participants: "Variant A made me feel safer" | Required |

---

## Accessibility Variants (Test Separately)
- Screen reader simulation: Does "Warning alert" vs "Sleep's been rough" announce differently?
- Color blindness: Red banner vs amber vs blue — distinguishable?
- Reduced motion: Any animation in expand/collapse?
- Text scaling: 200% zoom — still readable, actions reachable?

---

## Implementation Notes for Prototype

### Variant B Component Specs (For Handoff)
```tsx
<EscalationBanner
  variant="supportive"        // clinical | supportive | action | minimal
  trigger="sleep"             // sleep | mood | feeding | physical | compound
  pattern={5}                 // days meeting threshold
  message="Sleep's been rough lately. You're not alone — many moms hit this wall around week 3."
  actions={[
    {label: 'See what helps', variant: 'primary', href: '/sleep-tips'},
    {label: 'Find a specialist', variant: 'secondary', href: '/providers?specialty=sleep'},
    {label: 'Not now', variant: 'ghost', onPress: dismiss}
  ]}
  dismissible={true}
  showAgainAfterDays={1}      // reappear next session if pattern continues
  accessibilityLabel="Sleep support notice: 5 days of limited sleep detected. Tap for tips or to find a specialist."
/>
```

### Animation Spec
- **Entrance**: Slide down from top (300ms, ease-out)
- **Pulse**: Subtle 1x on mount (no loop) — `prefers-reduced-motion: reduce` disables
- **Dismiss**: Slide up + fade (200ms)
- **Expand (minimal variant)**: Height auto, 250ms spring

---

## Recruitment & Logistics

| Channel | Target |
|---------|--------|
| Interview participants (opt-in) | 6 |
| Social media (IRB-approved) | 4 |
| **Total** | **10** |

**Screening**: Same as interview criteria + "Has experienced 3+ nights poor sleep in past week"

**Platform**: Maze (unmoderated) + Zoom (moderated)
**IRB**: Expedited (minimal risk, existing interview consent covers)

---

## Timeline
| Week | Activity |
|------|----------|
| 3.1 | Build stimuli in Figma (4 variants × mobile/desktop) |
| 3.2 | Program in Maze, pilot with 2 internal |
| 3.3 | Launch unmoderated (target 48hr completion) |
| 3.4 | Analyze, recruit 5 for moderated |
| 3.5 | Moderated sessions |
| 3.6 | Synthesis → design decision log |

---

## Budget
| Item | Cost |
|------|------|
| Maze plan (1 month) | $99 |
| Incentives (10 × $25 + 5 × $50) | $500 |
| Moderated session time (5 × 15 min) | $500 |
| Analysis & report | $1,500 |
| **Total** | **~$2,600** |