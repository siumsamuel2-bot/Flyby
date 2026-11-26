# Firstweeks — Escalation UI Preference Test Stimuli (Figma Build Spec)

**Source**: `ux-research/escalation-preference-test.md`
**Purpose**: Build 4 static escalation banner variants in Figma for unmoderated preference testing
**Fidelity**: High-fidelity visual design (using design system colors, typography, components)
**Testing**: Maze unmoderated test + 5 moderated follow-ups

---

## Figma File Setup

### Location
```
Firstweeks Design System (Team Library) → Pages/Prototype/Escalation Preference Test/
├── Variant A: Clinical Alert
├── Variant B: Supportive Normalization (Target)
├── Variant C: Action-Oriented Toolkit
├── Variant D: Minimal Nudge
├── Mobile Frames (393×852) × 4
├── Desktop Frames (1440×900) × 4
└── Comparison Grid (for forced choice screen)
```

### Design System References
- **Colors**: Primary, Warm, Semantic (Warning, Error, Success), Crisis
- **Typography**: H2, H3, Body, Body-sm, Caption, Button
- **Components**: Button (Primary, Secondary, Ghost), Card (Inset, Alert), Icon
- **Spacing**: space-4 (16px), space-6 (24px), space-8 (32px)
- **Radius**: radius-lg (12px), radius-md (8px)
- **Shadows**: shadow-sm, shadow-md

---

## Variant A: Clinical Alert (Control — What We're Avoiding)

### Visual Spec
```
┌─────────────────────────────────────────────────────────────┐
│  ⚠️  HEALTH ALERT                                           │
│                                                             │
│  Sleep Deprivation + Low Mood                               │
│  Detected                                                   │
│                                                             │
│  You've reported <4 hours sleep                             │
│  for 5 consecutive days and                                 │
│  mood scores indicating moderate                            │
│  depressive symptoms (PHQ-2 ≥3).                            │
│                                                             │
│  This pattern is associated with                            │
│  increased risk for postpartum                              │
│  depression.                                                │
│                                                             │
│  [Contact Provider Now]  ← Primary (Error-500)             │
│  [View Resources]       ← Secondary (Outline, Error-500)   │
│  [Dismiss]              ← Ghost (Error-500)                │
└─────────────────────────────────────────────────────────────┘
```

### Figma Frame Spec
- **Frame**: 393×852 (iPhone 14 Pro), name "Variant A - Clinical Alert - Mobile"
- **Background**: Error-50 (`#fef2f2`)
- **Border**: Error-300 (`#fca5a5`), 2px, radius-lg (12px)
- **Padding**: 24px (space-6)
- **Icon**: ⚠️ Warning triangle, 24px, Error-500
- **Headline**: "HEALTH ALERT" — H2 (22px, weight 600), Error-700, letter-spacing 0.5px, uppercase
- **Body**: 
  - "Sleep Deprivation + Low Mood Detected" — H3 (18px, weight 500), Error-700
  - Paragraph text — Body (16px, 1.5), Error-600
  - "PHQ-2 ≥3" — Body, Error-600, monospace
  - Risk statement — Body, Error-600
- **Button Group**: Horizontal, 12px gap, wrap on mobile
  - Primary: "Contact Provider Now" — Button/Primary/Lg, Error-500 bg
  - Secondary: "View Resources" — Button/Outline/Lg, Error-500 border/text
  - Ghost: "Dismiss" — Button/Ghost/Lg, Error-500 text
- **Shadow**: shadow-md

### Desktop Variant (1440×900)
- **Frame**: "Variant A - Clinical Alert - Desktop"
- **Width**: 560px max, centered
- **Layout**: Same, buttons horizontal with 16px gap
- **Hover states**: Defined for all buttons

---

## Variant B: Supportive Normalization (Firstweeks Target)

### Visual Spec
```
┌─────────────────────────────────────────────────────────────┐
│  🌙  Sleep's been rough lately                              │
│                                                             │
│  You're not alone — many moms                               │
│  hit this wall around week 3.                               │
│                                                             │
│  5 nights under 4 hours is a lot                            │
│  to carry. Want to talk about it?                           │
│                                                             │
│  [See what helps]       ← Primary (Primary-600)            │
│  [Find a specialist]    ← Secondary (Outline, Primary-600) │
│  [Not now]              ← Ghost (Primary-600)              │
└─────────────────────────────────────────────────────────────┘
```

### Figma Frame Spec
- **Frame**: 393×852, name "Variant B - Supportive Normalization - Mobile"
- **Background**: Warm-50 (`#fefaf6`)
- **Border**: Warning-300 (`#fde68a`), 2px, radius-lg (12px)
- **Padding**: 24px (space-6)
- **Icon**: 🌙 Moon, 24px, Warning-500 (`#f59e0b`)
- **Headline**: "Sleep's been rough lately" — H2 (22px, weight 600), Warm-900
- **Body**: 
  - "You're not alone — many moms hit this wall around week 3." — Body-lg (18px, 1.5), Warm-700
  - "5 nights under 4 hours is a lot to carry. Want to talk about it?" — Body (16px, 1.5), Warm-600
- **Button Group**: Horizontal, 12px gap, wrap on mobile
  - Primary: "See what helps" — Button/Primary/Lg, Primary-600 bg
  - Secondary: "Find a specialist" — Button/Outline/Lg, Primary-600 border/text
  - Ghost: "Not now" — Button/Ghost/Lg, Primary-600 text
- **Shadow**: shadow-md
- **Subtle Pulse**: On mount, 1x pulse (Warning-500, 300ms) — respects `prefers-reduced-motion`

### Desktop Variant
- **Frame**: "Variant B - Supportive Normalization - Desktop"
- **Width**: 560px max, centered
- **Hover states**: All buttons

---

## Variant C: Action-Oriented Toolkit (Practical)

### Visual Spec
```
┌─────────────────────────────────────────────────────────────┐
│  💤  5 nights of rough sleep                                │
│                                                             │
│  Here's what helps other moms:                              │
│                                                             │
│  • 90-min sleep cycles (wake at                            │
│    cycle end, not middle)                                   │
│  • Partner shift: 10pm-2am / 2-6am                          │
│  • Safe co-sleeping guidelines                              │
│                                                             │
│  [Try a tip]            ← Primary (Success-500)            │
│  [Match me with a       ← Secondary (Outline, Success-500) │
│   sleep coach]                                                │
│  [Remind me tomorrow]   ← Ghost (Success-500)              │
└─────────────────────────────────────────────────────────────┘
```

### Figma Frame Spec
- **Frame**: 393×852, name "Variant C - Action Toolkit - Mobile"
- **Background**: Success-50 (`#f0fdf4`)
- **Border**: Success-300 (`#86efac`), 2px, radius-lg (12px)
- **Padding**: 24px (space-6)
- **Icon**: 💤 Sleep/zzz, 24px, Success-500 (`#10b981`)
- **Headline**: "5 nights of rough sleep" — H2 (22px, weight 600), Success-700
- **Body**: 
  - "Here's what helps other moms:" — Body (16px, 1.5), Success-600
  - Tip list: 3 bullets, Body-sm (14px, 1.5), Success-600
    - Bullet icon: • (Success-400), 8px left margin
    - Text indent: 16px
- **Button Group**: Horizontal, 12px gap, wrap on mobile
  - Primary: "Try a tip" — Button/Primary/Lg, Success-500 bg
  - Secondary: "Match me with a sleep coach" — Button/Outline/Lg, Success-500 border/text
  - Ghost: "Remind me tomorrow" — Button/Ghost/Lg, Success-500 text
- **Shadow**: shadow-md

### Desktop Variant
- **Frame**: "Variant C - Action Toolkit - Desktop"
- **Width**: 560px max, centered
- **Tip list**: 3 columns on desktop, vertical on mobile

---

## Variant D: Minimal Nudge (Lowest Friction)

### Visual Spec
```
┌─────────────────────────────────────────────────────────────┐
│  💭  Noticed sleep's been tough                             │
│                                                             │
│  [Tap for ideas]  [Not now]                                 │
└─────────────────────────────────────────────────────────────┘
```

### Figma Frame Spec
- **Frame**: 393×852, name "Variant D - Minimal Nudge - Mobile"
- **Background**: Primary-50 (`#eff6ff`)
- **Border**: Primary-200 (`#bfdbfe`), 1px, radius-md (8px)
- **Padding**: 16px horizontal, 12px vertical (space-4, space-3)
- **Icon**: 💭 Thought bubble, 20px, Primary-400
- **Headline**: "Noticed sleep's been tough" — H3 (18px, weight 500), Primary-700
- **Inline**: No body text, compact
- **Button Group**: Inline, horizontal, 8px gap
  - Primary (compact): "Tap for ideas" — Button/Primary/Sm, Primary-600 bg
  - Ghost (compact): "Not now" — Button/Ghost/Sm, Primary-600 text
- **Shadow**: shadow-sm
- **Expand Interaction**: On "Tap for ideas" → expands to Variant B content (annotate only)

### Desktop Variant
- **Frame**: "Variant D - Minimal Nudge - Desktop"
- **Width**: 400px max
- **Inline buttons**: Same, 12px gap

---

## Comparison Grid (Forced Choice Screen)

### Figma Frame Spec
- **Frame**: 393×852, name "Comparison Grid - Forced Choice"
- **Layout**: 2×2 grid, equal spacing
- **Each Cell**: 
  - Thumbnail: 160×200px (scaled down variant)
  - Label: Variant name (A/B/C/D) — Caption, Primary-600
  - Radio button: Below thumbnail
- **Instruction**: "You can only keep ONE. Which would you want in your app?" — H2, centered
- **Submit**: Primary button "Continue" at bottom, disabled until selection

### Thumbnail Generation
Each variant thumbnail = scaled screenshot (0.5x) of mobile frame:
1. Variant A: Red banner, "HEALTH ALERT" visible
2. Variant B: Amber banner, moon icon, "Sleep's been rough"
3. Variant C: Green banner, sleep icon, bullet tips
4. Variant D: Blue banner, compact, "Noticed sleep's been tough"

---

## Element Rating Screen (Screen 7)

### Figma Frame Spec
- **Frame**: 393×852, name "Element Ratings"
- **Layout**: Vertical list, 5 sections
- **Each Section**:
  - Label: "Icon", "Headline", "Body tone", "Primary action", "Dismiss option" — H3, Primary-700
  - 4-5 options as horizontal radio cards (Chip/Selected variant)
  - Rating: 1-5 stars below (RatingStars component)

### Element Options

#### Icon
1. ⚠️ Warning triangle (Error-500)
2. 🌙 Moon (Warning-500)
3. 💤 Sleep/zzz (Success-500)
4. 💭 Thought bubble (Primary-400)

#### Headline
1. "HEALTH ALERT" (Error-700, uppercase)
2. "Sleep's been rough lately" (Warm-900)
3. "5 nights of rough sleep" (Success-700)
4. "Noticed sleep's been tough" (Primary-700)

#### Body Tone
1. Clinical risk paragraph (Error-600)
2. "Many moms hit this wall..." (Warm-700)
3. Bullet tip preview (Success-600)
4. Minimal / none

#### Primary Action
1. "Contact Provider Now" (Error-500 bg)
2. "See what helps" (Primary-600 bg)
3. "Try a tip" (Success-500 bg)
4. "Tap for ideas" (Primary-600 bg, Sm)

#### Dismiss Option
1. "Dismiss" (Ghost, Error-500)
2. "Not now" (Ghost, Primary-600)
3. "Remind me tomorrow" (Ghost, Success-500)
4. "Not now" (Inline, Primary-600)

---

## Clinical Context Comfort Screen (Screen 8)

### Figma Frame Spec
- **Frame**: 393×852, name "Clinical Context Comfort"
- **Layout**: Vertical radio list, 5 options
- **Each Option**: Radio card (Inset variant), full-width
  - Radio left, label right
  - Label: Option name — H3
  - Description: Body-sm, muted

### Options
1. **Minimal** — "Sleep's been rough"
2. **Pattern Summary** — "5 nights under 4 hours"
3. **Pattern + Mood** — "5 nights under 4 hours + mood struggling 3 days"
4. **Pattern + Clinical** — "5 nights <4hr sleep, PHQ-2 elevated, moderate PPD risk"
4. **Full Transparency** — All above + "This pattern associated with..."

---

## Accessibility Annotations (Per Variant)

| Element | Variant A | Variant B | Variant C | Variant D |
|---------|-----------|-----------|-----------|-----------|
| **ARIA Role** | `alert` | `status` | `region` | `status` |
| **ARIA Live** | `assertive` | `polite` | `polite` | `polite` |
| **Focus Order** | Headline → Body → Buttons | Headline → Body → Buttons | Headline → Tips → Buttons | Headline → Buttons |
| **Color Contrast** | 7:1 (Error-500 on Error-50) | 4.5:1 (Warning-500 on Warm-50) | 4.5:1 (Success-500 on Success-50) | 4.5:1 (Primary-500 on Primary-50) |
| **Touch Targets** | 48×48px all buttons | 48×48px all buttons | 48×48px all buttons | 48×48px (compact 44×44) |
| **Reduced Motion** | No animation | Pulse disabled | No animation | Expand animated (250ms) |
| **Screen Reader** | "Health alert: Sleep deprivation..." | "Sleep support notice: 5 days..." | "Sleep tips: 5 nights rough sleep..." | "Sleep nudge: Noticed sleep's been tough" |

---

## Export Assets for Maze

### Static Images (PNG, 2x)
- `variant-a-mobile.png` (786×1704)
- `variant-b-mobile.png` (786×1704)
- `variant-c-mobile.png` (786×1704)
- `variant-d-mobile.png` (786×1704)
- `variant-a-desktop.png` (1120×1800)
- `variant-b-desktop.png` (1120×1800)
- `variant-c-desktop.png` (1120×1800)
- `variant-d-desktop.png` (1120×1800)
- `comparison-grid.png` (786×1704)
- `element-ratings.png` (786×1704)
- `clinical-context.png` (786×1704)

### Figma Prototype Links (for moderated sessions)
- Share link: "Anyone with link can view prototype"
- Password: Set per IRB requirement
- Comments: Enabled

---

## Build Checklist

### Per Variant (×4)
- [ ] Mobile frame created with correct naming
- [ ] Desktop frame created with correct naming
- [ ] Design system component instances used (no overrides)
- [ ] Colors reference design system variables
- [ ] Typography uses text styles
- [ ] Spacing uses space tokens
- [ ] Radius uses radius tokens
- [ ] Shadows use shadow tokens
- [ ] Icons from design system icon set
- [ ] Button variants correct (Primary/Outline/Ghost)
- [ ] Button sizes correct (Lg for mobile, Md for desktop)
- [ ] Hover states defined (desktop)
- [ ] Focus states defined (all)
- [ ] Accessibility annotations added (Figma plugin or comments)
- [ ] Pulse animation specified (Variant B only)

### Comparison Grid
- [ ] 2×2 grid layout
- [ ] Thumbnails generated from variant frames
- [ ] Radio selection interaction
- [ ] Submit button enabled on selection

### Element Ratings
- [ ] 5 sections created
- [ ] Radio card options for each
- [ ] RatingStars component for 1-5

### Clinical Context
- [ ] 5 radio card options
- [ ] Descriptions truncated correctly

### Export
- [ ] All 12 PNGs exported at 2x
- [ ] Figma prototype links generated
- [ ] Password protection enabled
- [ ] Stakeholder review scheduled

---

## Maze Programming Notes

### Study Structure (Maze Blocks)
1. **Mission Block**: Context setting (Screen 1)
2. **Image Block ×4**: Variant exposure (Screens 2-5), randomized order
   - Each: 5-sec minimum view time
   - Follow-up: Opinion Scale (feeling), Multiple Choice (action intent), Opinion Scales ×4 (perception), Open Text (one word)
3. **Multiple Choice Block**: Forced choice (Screen 6) — comparison grid image
4. **Multiple Choice Blocks ×5**: Element ratings (Screen 7) — one per element
5. **Multiple Choice Block**: Clinical context (Screen 8)
6. **Thank You Block**: Completion

### Randomization
- Variant exposure order: Randomized per participant
- Element rating order: Fixed (Icon → Headline → Body → Action → Dismiss)

### Metrics Collected
- Time per screen
- Click heatmaps (on static images)
- Quantitative ratings
- Qualitative responses

---

## Moderated Follow-up Script (Reference)

See `ux-research/escalation-preference-test.md` → "Moderated Follow-up (5 Participants, 15 min each)"

**Key Probes**:
1. Re-play forced choice, think aloud
2. Variant A anxiety probe: "Point to the word that caused anxiety"
3. Variant B trust probe: "'Many moms hit this wall' — validating or dismissive?"
4. Variant C action probe: "Why 'Try a tip' over 'Match me with a specialist'?"
5. Personalization: "If it said 'Since your C-section...' — better?"
6. Escalation ladder: "Day 3? Day 7? Day 14?"
7. Clinician share: "If it said 'Your OB will see this' — changes anything?"

---

## Timeline

| Week | Activity |
|------|----------|
| 3.1 | Build 4 variant frames in Figma (mobile + desktop) |
| 3.1 | Build comparison grid + element ratings + clinical context screens |
| 3.2 | Internal pilot (2 team members) |
| 3.2 | Export PNGs for Maze |
| 3.2 | Program Maze study, test links |
| 3.3 | Launch unmoderated (target 48hr completion) |
| 3.4 | Analyze, recruit 5 for moderated |
| 3.5 | Moderated sessions |
| 3.6 | Synthesis → design decision log |

---

## Budget

| Item | Cost |
|------|------|
| Figma (included in team plan) | $0 |
| Maze plan (1 month) | $99 |
| Incentives (10 × $25 + 5 × $50) | $500 |
| Moderated session time | $500 |
| Analysis & report | $1,500 |
| **Total** | **~$2,600** |