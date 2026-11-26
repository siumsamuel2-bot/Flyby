# Firstweeks — Figma File Structure & Component Library Spec

**Purpose**: Single source of truth for design ↔ engineering handoff  
**Platform**: Figma (Professional/Organization plan)  
**Libraries**: Published as team library for multi-file consumption

---

## File Architecture

```
Firstweeks Design System (Team Library)
├── 🎨 Foundations
│   ├── 01 Color Primitives
│   ├── 02 Color Semantic
│   ├── 03 Typography
│   ├── 04 Spacing & Layout
│   ├── 05 Border Radius
│   ├── 06 Shadows & Elevation
│   ├── 07 Motion Tokens
│   ├── 08 Breakpoints
│   └── 09 Z-Index Scale
│
├── 🧱 Atoms (Primitive Components)
│   ├── Button
│   ├── Icon
│   ├── Typography (Text styles as components)
│   ├── Input Field
│   ├── Select / Dropdown
│   ├── Radio Group
│   ├── Checkbox
│   ├── Slider
│   ├── Switch / Toggle
│   ├── Stepper
│   ├── Chip / Tag
│   ├── Badge
│   ├── Avatar
│   ├── Tooltip
│   ├── Divider
│   └── Spinner / Skeleton
│
├── 🧩 Molecules (Composite Components)
│   ├── Card
│   ├── Question Card
│   ├── Escalation Banner
│   ├── Provider Card
│   ├── Progress Stepper
│   ├── Bottom Sheet
│   ├── Modal
│   ├── Toast / Snackbar
│   ├── Empty State
│   ├── List Item
│   ├── Accordion
│   ├── Tab Bar
│   ├── Navigation Bar
│   ├── Search Field
│   ├── Filter Chips
│   ├── Rating Stars
│   └── Crisis Button
│
├── 🏗️ Organisms (Complex Sections)
│   ├── Onboarding Flow
│   │   ├── Welcome Screen
│   │   ├── Delivery Type Selector
│   │   ├── Feeding Method Selector
│   │   ├── Mental Health Baseline
│   │   └── Preview / Confirmation
│   ├── Daily Check-in
│   │   ├── Home / Today Screen
│   │   ├── Question Carousel
│   │   ├── Completion + Insight
│   │   └── History / Trends View
│   ├── Escalation Flow
│   │   ├── In-Check-in Banner
│   │   ├── Support Screen
│   │   ├── Provider Matching Results
│   │   └── Warm Referral Confirmation
│   ├── Provider Directory
│   │   ├── Category Selector
│   │   ├── Filtered Results
│   │   └── Provider Detail
│   ├── Clinician Dashboard
│   │   ├── Escalation Inbox (Table)
│   │   ├── Patient Detail Drawer
│   │   ├── Trend Charts
│   │   └── Action Bar
│   ├── Settings & Profile
│   │   ├── Profile Editor
│   │   ├── Check-in Preferences
│   │   ├── Notification Settings
│   │   └── Privacy & Data
│   └── Crisis Resources
│       ├── Floating Button
│       └── Bottom Sheet
│
├── 📱 Templates (Page-Level Layouts)
│   ├── Mobile App Shell
│   ├── Mobile Onboarding Shell
│   ├── Mobile Check-in Shell
│   ├── Web Dashboard Shell
│   ├── Web Detail Drawer Shell
│   └── Error / Offline Shell
│
├── 📄 Pages (Complete Screens - for Prototyping)
│   ├── Mobile App Prototype
│   ├── Clinician Dashboard Prototype
│   ├── Partner View Prototype
│   └── Accessibility Annotations
│
└── 🧪 Playground / Examples
    ├── Component States Matrix
    ├── Responsive Behavior
    ├── Dark Mode Exploration
    └── Animation Specs
```

---

## Naming Conventions

### Component Names
```
[Category]/[Component]/[Variant]/[State]/[Size]
```

Examples:
- `Button/Primary/Default/Lg`
- `Button/Primary/Hover/Lg`
- `Button/Primary/Disabled/Lg`
- `Button/Secondary/Default/Md`
- `Card/Default/Default`
- `Card/Elevated/Hover`
- `Input/Text/Default/Md`
- `Input/Text/Error/Md`
- `Input/Text/Disabled/Md`

### Variants (Standardized)
| Variant | Use Case |
|---------|----------|
| `Default` | Base state |
| `Hover` | Mouse hover (desktop) |
| `Active` / `Pressed` | Mouse down / touch active |
| `Focus` | Keyboard focus (visible ring) |
| `Disabled` | Non-interactive |
| `Loading` | Async action in progress |
| `Error` | Validation error |
| `Success` | Completion confirmation |
| `Selected` | Toggled on / chosen |
| `Dragging` | Drag-and-drop active |

### Sizes (Standardized)
| Size | Token | Use Case |
|------|-------|----------|
| `Xs` | 32px height | Compact spaces, chips |
| `Sm` | 36px height | Secondary actions, dense UIs |
| `Md` | 44px height | **Default** — most buttons, inputs |
| `Lg` | 48px height | Primary CTAs, hero actions |
| `Xl` | 56px height | Full-width mobile primary |

---

## Component Specifications

### 1. Button

**Anatomy**
```
┌─────────────────────────────────┐
│ [Icon] Label [Icon]             │  ← Content (centered)
└─────────────────────────────────┘
   ↑                              ↑
 12px (Md)                       12px (Md)
 16px (Lg)                       16px (Lg)
```

**Variants**
| Variant | Background | Text | Border | Use Case |
|---------|------------|------|--------|----------|
| Primary | `Primary-600` | `White` | None | Main CTAs |
| Primary-Subtle | `Primary-50` | `Primary-700` | None | Secondary emphasis |
| Secondary | `Warm-100` | `Warm-900` | None | Alternative actions |
| Outline | `Transparent` | `Primary-600` | `Primary-600` (2px) | Tertiary actions |
| Ghost | `Transparent` | `Primary-600` | None | Low emphasis, inline |
| Crisis | `Error-500` | `White` | None | **Always visible** emergency |

**States** (All variants)
| State | Visual Change |
|-------|---------------|
| Default | Base |
| Hover | Background darkens 10% (Primary: `Primary-700`) |
| Active | Background darkens 20% (Primary: `Primary-800`), scale 0.98 |
| Focus | `Focus-ring` (3px `Primary-200`) |
| Disabled | Opacity 0.4, cursor not-allowed |
| Loading | Spinner replaces label, width locked |

**Sizes**
| Size | Height | Padding (H) | Font | Icon |
|------|--------|-------------|------|------|
| Xs | 32px | 8px | Caption | 14px |
| Sm | 36px | 12px | Body-sm | 16px |
| Md | 44px | 16px | Button | 20px |
| Lg | 48px | 24px | Button | 24px |
| Xl | 56px | 32px | H3 | 28px |

**Props (React Native / Web)**
```typescript
interface ButtonProps {
  variant: 'primary' | 'primary-subtle' | 'secondary' | 'outline' | 'ghost' | 'crisis';
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  onPress: () => void;
  accessibilityLabel?: string;
  testID?: string;
}
```

---

### 2. Input Field

**Anatomy**
```
┌─────────────────────────────────┐
│ Label                           │  ← 8px gap
├─────────────────────────────────┤  ← Container
│ [Prefix] Value [Suffix] [Clear] │  ← 12px padding
├─────────────────────────────────┤
│ Helper text / Error message     │  ← 6px gap
└─────────────────────────────────┘
```

**Variants**
| Variant | Use Case |
|---------|----------|
| Text | General text input |
| Numeric | Keyboard: number-pad |
| Phone | Keyboard: phone-pad |
| Email | Keyboard: email-address |
| Multiline | Textarea, auto-grow |
| OTP | 4-6 digit code, auto-advance |

**States**
| State | Border | Label | Helper |
|-------|--------|-------|--------|
| Default | `Warm-300` | `Warm-700` | `Warm-600` |
| Hover | `Warm-400` | `Warm-700` | `Warm-600` |
| Focus | `Primary-500` (2px) | `Primary-600` | `Warm-600` |
| Filled | `Warm-300` | `Warm-700` | `Warm-600` |
| Error | `Error-500` (2px) | `Error-600` | `Error-600` (error msg) |
| Disabled | `Warm-200` | `Warm-400` | `Warm-400` |
| Success | `Success-500` (2px) | `Success-600` | `Success-600` |

**Props**
```typescript
interface InputFieldProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  variant?: 'text' | 'numeric' | 'phone' | 'email' | 'multiline' | 'otp';
  placeholder?: string;
  helperText?: string;
  error?: string;
  prefix?: React.ReactNode;    // e.g., "$"
  suffix?: React.ReactNode;    // e.g., "hrs"
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode; // e.g., eye for password
  clearable?: boolean;
  required?: boolean;
  disabled?: boolean;
  maxLength?: number;
  autoComplete?: string;
  inputMode?: 'none' | 'text' | 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url';
  accessibilityLabel?: string;
}
```

---

### 3. Question Card (Check-in Core Component)

**Anatomy**
```
┌─────────────────────────────────┐
│ Progress: 2 of 5                │  ← Stepper (optional)
├─────────────────────────────────┤
│                                 │
│  Question Text                  │  ← H3, Warm-900
│  Helper text (optional)         │  ← Body-sm, Warm-600
│                                 │
│  [Input Component]              │  ← Varies by question type
│                                 │
│  [Why we ask] ← Tooltip trigger │  ← Caption, Primary-600
│                                 │
├─────────────────────────────────┤
│ [Not today]         [Next →]    │  ← Button group
│ Ghost               Primary     │
└─────────────────────────────────┘
```

**Question Types → Input Mapping**
| Question Type | Input Component | Config |
|---------------|----------------|--------|
| Single choice | Radio Group (vertical) | 2-5 options |
| Single choice (compact) | Segmented Control | 2-3 short options |
| Multiple choice | Checkbox Group | 2-6 options |
| Scale 0-10 | Slider | Labels at 0, 5, 10 |
| Scale 1-5 | Radio Group (horizontal) | Emoji + label |
| Numeric | Stepper or Numeric Input | Min/max/step |
| Free text | Textarea (auto-grow) | Placeholder, max 500 chars |
| Time | Time Picker (native) | 12hr/24hr |
| Date | Date Picker (native) | Min/max date |

**Props**
```typescript
interface QuestionCardProps {
  questionId: string;
  questionText: string;
  helperText?: string;
  whyWeAsk?: string;           // Tooltip content
  input: React.ReactNode;      // Any input component
  progress?: { current: number; total: number };
  optional?: boolean;          // Shows "Optional" badge
  onNext: (value: any) => void;
  onSkip?: () => void;
  onBack?: () => void;
  isLast?: boolean;            // Changes "Next" to "Complete"
}
```

---

### 4. Escalation Banner

**Anatomy**
```
┌─────────────────────────────────┐
│ [Icon]  Headline                │  ← 12px padding
│      Body text (2-3 lines)      │
│                                 │
│  [Primary] [Secondary] [Ghost]  │  ← Button group, wraps on mobile
└─────────────────────────────────┘
   ↑ 4px radius, shadow-sm
```

**Variants**
| Variant | Background | Border | Icon | Use Case |
|---------|------------|--------|------|----------|
| Sleep | `Warm-50` | `Warning-300` | 🌙 Moon | Sleep pattern |
| Mood | `Primary-50` | `Primary-300` | 💙 Heart | Mood pattern |
| Feeding | `Success-50` | `Success-300` | 🤱 Baby | Feeding concern |
| Physical | `Error-50` | `Error-300` | 🩹 Bandage | Physical symptom |
| Compound | `Purple-50` | `Purple-300` | ⚡ Bolt | Multi-domain |

**Props**
```typescript
interface EscalationBannerProps {
  variant: 'sleep' | 'mood' | 'feeding' | 'physical' | 'compound';
  headline: string;
  body: string;
  actions: Array<{
    label: string;
    variant: 'primary' | 'secondary' | 'ghost';
    onPress: () => void;
  }>;
  dismissible?: boolean;
  onDismiss?: () => void;
  showAgainAfterDays?: number;  // Re-trigger threshold
}
```

---

### 5. Provider Card

**Anatomy**
```
┌─────────────────────────────────┐
│ [Avatar]  Name, Credentials     │
│        Specialty · Badge        │
│        ⭐ 4.9 (127)  💰 $0 copay │
│        🕐 Next: Tomorrow 2pm    │
├─────────────────────────────────┤
│ [Message]  [Save]  [Share]      │  ← Button group
└─────────────────────────────────┘
```

**Badges** (Standardized)
| Badge | Visual | Criteria |
|-------|--------|----------|
| Firstweeks Vetted | `Primary-100` bg, `Primary-700` text | Clinical review passed |
| Virtual Visits | `Success-100` bg, `Success-700` text | Offers telehealth |
| In-Network: [Insurance] | `Warm-100` bg, `Warm-700` text | Verified insurance match |
| Evening/Weekend | `Purple-100` bg, `Purple-700` text | Available outside 9-5 |
| Language: [Lang] | `Teal-100` bg, `Teal-700` text | Non-English fluent |
| Sliding Scale | `Orange-100` bg, `Orange-700` text | Income-based pricing |

**Props**
```typescript
interface ProviderCardProps {
  provider: {
    id: string;
    name: string;
    credentials: string;
    photoUrl?: string;
    specialty: string;
    badges: string[];
    rating: number;
    reviewCount: number;
    insurance: string[];        // ['Aetna', 'Cigna', 'Medicaid']
    nextAvailable: string;      // ISO datetime
    copay?: number;             // null = unknown
    offersVirtual: boolean;
    languages: string[];
    slidingScale: boolean;
  };
  onWarmIntro: (providerId: string) => void;
  onSave: (providerId: string) => void;
  onShare: (providerId: string) => void;
}
```

---

### 6. Crisis Button (Persistent)

**Anatomy**
```
┌─────────────────────┐
│ 🆘 Need help now?   │  ← Fixed bottom-right (mobile)
└─────────────────────┘     Fixed bottom bar (web)
   ↑ 48x48 touch target
   ↑ Error-500 bg, White text
   ↑ Shadow-lg, z-index: 1000
   ↑ Pulse animation (respects reduced-motion)
```

**Behavior**
- Always visible on all app screens
- Opens Crisis Resources bottom sheet
- Never dismissed, never hidden
- Announces to screen readers on mount
- Shake gesture (mobile) → opens sheet
- Voice command "crisis" / "help" → opens sheet

**Bottom Sheet Content**
```
┌─────────────────────────────────┐
│ 🆘  Need help right now?        │
│                                 │
│ If you or baby are in danger:   │
│ 📞  911 (US) / 999 (UK)         │
│                                 │
│ Mental health crisis:           │
│ 📞  988  Suicide & Crisis Line  │
│ 💬  Text HOME to 741741         │
│ 💬  Postpartum Support: 1-800-944-4773 │
│                                 │
│ Domestic violence:              │
│ 📞  1-800-799-7233              │
│                                 │
│ Your provider on-call:          │
│ 📞  [Dynamic from profile]      │
│                                 │
│ [Close]                         │
└─────────────────────────────────┘
```

---

## Design Tokens (Figma Variables)

### Color Primitives (Raw Values)
```json
{
  "color/blue/50": "#eff6ff",
  "color/blue/100": "#dbeafe",
  "color/blue/200": "#bfdbfe",
  "color/blue/300": "#93c5fd",
  "color/blue/400": "#60a5fa",
  "color/blue/500": "#3b82f6",
  "color/blue/600": "#2563eb",
  "color/blue/700": "#1d4ed8",
  "color/blue/800": "#1e40af",
  "color/blue/900": "#1e3a8a",
  "color/warm/50": "#fefaf6",
  "color/warm/100": "#fdf6ee",
  "color/warm/200": "#faebd7",
  "color/warm/300": "#f5ddc0",
  "color/warm/400": "#e8c5a0",
  "color/warm/500": "#d4a87a",
  "color/warm/600": "#c49262",
  "color/warm/700": "#a6784d",
  "color/warm/800": "#855d3d",
  "color/warm/900": "#6b4831",
  "color/emerald/500": "#10b981",
  "color/amber/500": "#f59e0b",
  "color/red/500": "#ef4444",
  "color/sky/500": "#0ea5e9"
}
```

### Color Semantic (Mapped to Purpose)
```json
{
  "color/primary/50": "{color/blue/50}",
  "color/primary/100": "{color/blue/100}",
  "color/primary/500": "{color/blue/500}",
  "color/primary/600": "{color/blue/600}",
  "color/primary/700": "{color/blue/700}",
  "color/background/primary": "{color/warm/50}",
  "color/background/secondary": "{color/warm/100}",
  "color/background/tertiary": "{color/warm/200}",
  "color/text/primary": "{color/warm/900}",
  "color/text/secondary": "{color/warm/700}",
  "color/text/tertiary": "{color/warm/500}",
  "color/text/inverse": "{color/white}",
  "color/border/default": "{color/warm/300}",
  "color/border/focus": "{color/primary/500}",
  "color/border/error": "{color/red/500}",
  "color/semantic/success": "{color/emerald/500}",
  "color/semantic/warning": "{color/amber/500}",
  "color/semantic/error": "{color/red/500}",
  "color/semantic/info": "{color/sky/500}",
  "color/crisis": "{color/red/500}"
}
```

### Typography (Text Styles)
```json
{
  "text/display": { "fontSize": 32, "lineHeight": 38, "fontWeight": 600, "letterSpacing": -0.5 },
  "text/h1": { "fontSize": 28, "lineHeight": 36, "fontWeight": 600, "letterSpacing": -0.25 },
  "text/h2": { "fontSize": 22, "lineHeight": 30, "fontWeight": 600, "letterSpacing": 0 },
  "text/h3": { "fontSize": 18, "lineHeight": 26, "fontWeight": 500, "letterSpacing": 0 },
  "text/body-lg": { "fontSize": 18, "lineHeight": 27, "fontWeight": 400, "letterSpacing": 0 },
  "text/body": { "fontSize": 16, "lineHeight": 24, "fontWeight": 400, "letterSpacing": 0 },
  "text/body-sm": { "fontSize": 14, "lineHeight": 21, "fontWeight": 400, "letterSpacing": 0 },
  "text/caption": { "fontSize": 12, "lineHeight": 17, "fontWeight": 400, "letterSpacing": 0.25 },
  "text/button": { "fontSize": 16, "lineHeight": 24, "fontWeight": 600, "letterSpacing": 0.25 },
  "text/overline": { "fontSize": 11, "lineHeight": 16, "fontWeight": 500, "letterSpacing": 1, "textTransform": "uppercase" }
}
```

### Spacing
```json
{
  "space/1": 4,
  "space/2": 8,
  "space/3": 12,
  "space/4": 16,
  "space/5": 20,
  "space/6": 24,
  "space/8": 32,
  "space/10": 40,
  "space/12": 48,
  "space/16": 64
}
```

### Border Radius
```json
{
  "radius/none": 0,
  "radius/sm": 4,
  "radius/md": 8,
  "radius/lg": 12,
  "radius/xl": 16,
  "radius/full": 9999
}
```

### Shadows
```json
{
  "shadow/none": "none",
  "shadow/sm": "0 1px 2px rgba(0,0,0,0.05)",
  "shadow/md": "0 4px 6px rgba(0,0,0,0.07)",
  "shadow/lg": "0 10px 15px rgba(0,0,0,0.1)",
  "shadow/xl": "0 20px 25px rgba(0,0,0,0.15)",
  "shadow/focus": "0 0 0 3px {color/primary/200}"
}
```

### Motion
```json
{
  "motion/duration/instant": 0,
  "motion/duration/fast": 150,
  "motion/duration/normal": 300,
  "motion/duration/slow": 500,
  "motion/easing/standard": "cubic-bezier(0.4, 0, 0.2, 1)",
  "motion/easing/emphasized": "cubic-bezier(0.4, 0, 0.2, 1)",
  "motion/easing/decelerate": "cubic-bezier(0, 0, 0.2, 1)",
  "motion/easing/accelerate": "cubic-bezier(0.4, 0, 1, 1)"
}
```

### Breakpoints
```json
{
  "breakpoint/mobile": 320,
  "breakpoint/mobile-lg": 480,
  "breakpoint/tablet": 640,
  "breakpoint/desktop": 1024,
  "breakpoint/desktop-lg": 1440
}
```

### Z-Index
```json
{
  "z-index/base": 0,
  "z-index/dropdown": 100,
  "z-index/sticky": 200,
  "z-index/bottom-sheet": 300,
  "z-index/modal": 400,
  "z-index/toast": 500,
  "z-index/tooltip": 600,
  "z-index/crisis-button": 1000
}
```

---

## Responsive Behavior Rules

### Mobile (320-480px)
- Single column layouts
- Bottom tab bar navigation
- Full-width buttons (Lg/Xl)
- Bottom sheets instead of modals
- 16px screen padding
- 44px minimum touch targets

### Large Mobile (480-640px)
- Same as mobile, larger type scale
- Two-column cards where appropriate
- 20px screen padding

### Tablet (640-1024px)
- Two-column layouts (sidebar + content)
- Side navigation rail
- Modal dialogs (centered)
- 24px screen padding
- Md button size default

### Desktop (1024px+)
- Multi-pane layouts (clinician dashboard)
- Persistent side navigation
- Hover states active
- Keyboard shortcuts visible
- 32px screen padding
- Density toggle (comfortable/cozy)

---

## Accessibility Annotations (Per Component)

### Required for Every Component
- [ ] **Name**: Accessible name (label, aria-label, or text content)
- [ ] **Role**: Native HTML role or ARIA role
- [ ] **State**: aria-pressed, aria-expanded, aria-selected, aria-disabled
- [ ] **Focus Order**: Logical tab sequence
- [ ] **Focus Visible**: 3px focus ring, never outline: none
- [ ] **Color Contrast**: 4.5:1 text, 3:1 UI (AA) / 7:1, 4.5:1 (AAA)
- [ ] **Touch Target**: 48x48px minimum
- [ ] **Text Scaling**: Works at 200% zoom, no horizontal scroll
- [ ] **Reduced Motion**: Respects `prefers-reduced-motion`
- [ ] **Screen Reader**: Tested with VoiceOver / TalkBack
- [ ] **Language**: `lang` attribute, simple language (6th grade)

### Component-Specific
| Component | Additional Requirements |
|-----------|------------------------|
| Button | `aria-disabled` when loading/disabled, `aria-busy` when loading |
| Input | `aria-invalid`, `aria-describedby` for helper/error, `aria-required` |
| Slider | `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-orientation` |
| Radio Group | `role="radiogroup"`, `aria-labelledby`, each radio `role="radio"` |
| Tabs | `role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls` |
| Modal | `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, trap focus |
| Bottom Sheet | `role="dialog"`, `aria-label`, swipe-to-dismiss announced |
| Progress Stepper | `aria-current="step"` on active, `aria-disabled` on incomplete |
| Crisis Button | `aria-live="assertive"` on mount, persistent landmark |

---

## Developer Handoff Checklist (Per Component)

- [ ] Figma component published to library
- [ ] All variants/states documented
- [ ] Design tokens mapped (no hardcoded values)
- [ ] TypeScript interface defined
- [ ] Storybook story created (all variants)
- [ ] Unit tests: render, interactions, accessibility
- [ ] Visual regression test baseline
- [ ] RTL support verified
- [ ] Dark mode tokens defined (future)
- [ ] Animation specs documented (duration, easing, reduced-motion)
- [ ] Platform-specific notes (iOS/Android/Web differences)

---

## Version Control & Release Process

### Figma Branching
```
main (production-ready)
├── release/v1.0.0
├── feature/onboarding-redesign
├── feature/clinician-dashboard
└── experiment/dark-mode
```

### Release Checklist
- [ ] All components reviewed by design lead
- [ ] Accessibility audit passed
- [ ] Token changes documented in CHANGELOG
- [ ] Breaking changes flagged (major version)
- [ ] Library published with version tag
- [ ] Engineering notified via Slack + release notes
- [ ] Storybook updated to match

---

## File Permissions

| Role | Access |
|------|--------|
| Design Lead | Admin (can edit, publish, manage permissions) |
| Designers | Can edit (assigned files) |
| Engineers | Can view + inspect + copy code (all files) |
| Product | Can view + comment (all files) |
| Researchers | Can view + comment (Pages, Playground) |
| External (auditors) | Can view (Pages only) |

---

## Migration Checklist (Design → Code)

| Component | Figma Ready | Tokens Mapped | TS Interface | Storybook | Tests | RTL | Dark Mode | Status |
|-----------|-------------|---------------|--------------|-----------|-------|-----|-----------|--------|
| Button | ✅ | ✅ | ✅ | ⬜ | ⬜ | ⬜ | ⬜ | Design Done |
| Input Field | ✅ | ✅ | ✅ | ⬜ | ⬜ | ⬜ | ⬜ | Design Done |
| Question Card | ✅ | ✅ | ✅ | ⬜ | ⬜ | ⬜ | ⬜ | Design Done |
| Escalation Banner | ✅ | ✅ | ✅ | ⬜ | ⬜ | ⬜ | ⬜ | Design Done |
| Provider Card | ✅ | ✅ | ✅ | ⬜ | ⬜ | ⬜ | ⬜ | Design Done |
| Crisis Button | ✅ | ✅ | ✅ | ⬜ | ⬜ | ⬜ | ⬜ | Design Done |
| Card | ✅ | ✅ | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | Design Done |
| Radio Group | ✅ | ✅ | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | Design Done |
| Slider | ✅ | ✅ | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | Design Done |
| Stepper | ✅ | ✅ | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | Design Done |
| Bottom Sheet | ✅ | ✅ | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | Design Done |
| Modal | ✅ | ✅ | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | Design Done |
| Tab Bar | ✅ | ✅ | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | Design Done |
| Avatar | ✅ | ✅ | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | Design Done |
| Badge | ✅ | ✅ | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | Design Done |
| Chip | ✅ | ✅ | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | Design Done |
| Tooltip | ✅ | ✅ | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | Design Done |
| Spinner | ✅ | ✅ | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | Design Done |
| Empty State | ✅ | ✅ | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | Design Done |