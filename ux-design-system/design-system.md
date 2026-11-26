# Firstweeks Design System

## Brand Identity

### Core Values → Visual Language
| Value | Visual Expression |
|-------|-------------------|
| **Safety** | Soft rounded corners, ample whitespace, no harsh contrasts |
| **Trust** | Clinical blues + warm neutrals, consistent patterns, no surprises |
| **Calm** | Reduced motion, gentle animations, breathing room |
| **Empowerment** | Clear hierarchy, user control, no dark patterns |
| **Inclusivity** | WCAG AAA, diverse imagery, scalable text, voice-first |

---

## Color System

### Primary Palette
```css
/* Clinical Trust - Primary Actions */
--color-primary-50:  #eff6ff;   /* Lightest - backgrounds */
--color-primary-100: #dbeafe;
--color-primary-200: #bfdbfe;
--color-primary-300: #93c5fd;
--color-primary-400: #60a5fa;
--color-primary-500: #3b82f6;   /* Main brand */
--color-primary-600: #2563eb;   /* Primary buttons */
--color-primary-700: #1d4ed8;   /* Hover */
--color-primary-800: #1e40af;   /* Pressed */
--color-primary-900: #1e3a8a;   /* Text on light */

/* Warm Neutral - Backgrounds, Text */
--color-warm-50:   #fefaf6;     /* App background */
--color-warm-100:  #fdf6ee;
--color-warm-200:  #faebd7;
--color-warm-300:  #f5ddc0;
--color-warm-400:  #e8c5a0;
--color-warm-500:  #d4a87a;     /* Secondary accents */
--color-warm-600:  #c49262;
--color-warm-700:  #a6784d;
--color-warm-800:  #855d3d;
--color-warm-900:  #6b4831;     /* Body text */

/* Semantic Colors */
--color-success-500: #16a34a;   /* Green - positive trends */
--color-warning-500: #f59e0b;   /* Amber - attention needed */
--color-error-500:   #dc2626;   /* Red - urgent/clinical alert */
--color-info-500:    #0ea5e9;   /* Sky - informational */

/* Crisis Access (Always Visible) */
--color-crisis: #dc2626;        /* Red 500 - persistent button */
```

### Dark Mode (Future)
- Invert warm neutrals, keep semantic colors accessible
- Primary shifts to 400 for backgrounds, 300 for text

---

## Typography

### Font Stack
```css
/* System font stack for performance + familiarity */
--font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 
             'Helvetica Neue', Arial, sans-serif;
--font-mono: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, monospace;
```

### Type Scale (Mobile-First)
| Token | Size | Line Height | Weight | Use Case |
|-------|------|-------------|--------|----------|
| --text-display | 32px | 1.2 | 600 | Onboarding hero, empty states |
| --text-h1 | 28px | 1.3 | 600 | Screen titles |
| --text-h2 | 22px | 1.3 | 600 | Section headers |
| --text-h3 | 18px | 1.4 | 500 | Card titles |
| --text-body-lg | 18px | 1.5 | 400 | Primary body (accessible default) |
| --text-body | 16px | 1.5 | 400 | Standard body |
| --text-body-sm | 14px | 1.5 | 400 | Secondary info, timestamps |
| --text-caption | 12px | 1.4 | 400 | Labels, helper text |
| --text-button | 16px | 1.0 | 600 | Button labels |

### Responsive Scaling
- Base: 16px (user agent default)
- User can scale 100% → 150% via system settings
- All sizes in `rem` for relative scaling

---

## Spacing System

### Base Unit: 4px
```css
--space-1: 4px;   /* 4px */
--space-2: 8px;   /* 8px */
--space-3: 12px;  /* 12px */
--space-4: 16px;  /* 16px - default container padding */
--space-5: 20px;
--space-6: 24px;  /* Section spacing */
--space-8: 32px;  /* Major section */
--space-10: 40px;
--space-12: 48px;
--space-16: 64px;
```

### Layout Constraints
- **Max content width**: 480px (mobile), 768px (tablet), 1200px (desktop)
- **Container padding**: 16px mobile, 24px tablet, 32px desktop
- **Touch target minimum**: 48×48px (WCAG AAA)

---

## Border Radius
```css
--radius-none: 0;
--radius-sm: 4px;     /* Inputs, badges */
--radius-md: 8px;     /* Cards, buttons */
--radius-lg: 12px;    /* Modals, sheets */
--radius-xl: 16px;    /* Hero cards */
--radius-full: 9999px; /* Pills, avatars */
```

---

## Shadows & Elevation
```css
--shadow-none: none;
--shadow-sm: 0 1px 2px rgba(0,0,0,0.05);      /* Cards */
--shadow-md: 0 4px 6px rgba(0,0,0,0.07);      /* Elevated cards */
--shadow-lg: 0 10px 15px rgba(0,0,0,0.1);     /* Modals, sheets */
--shadow-xl: 0 20px 25px rgba(0,0,0,0.15);    /* Full-screen modals */
--shadow-focus: 0 0 0 3px var(--color-primary-200); /* Focus ring */
```

---

## Component Library

### 1. Button
```tsx
// Variants
<Button variant="primary">Primary Action</Button>      // Primary 600, white text
<Button variant="secondary">Secondary</Button>         // Warm 100 bg, Warm 900 text
<Button variant="outline">Outline</Button>             // Primary 600 border, Primary 600 text
<Button variant="ghost">Ghost</Button>                 // Transparent, Primary 600 text
<Button variant="crisis">Need help now?</Button>       // Error 500, persistent fixed

// Sizes
<Button size="lg" />   // 48px height, text-lg, px-6
<Button size="md" />   // 44px height, text-button, px-4 (default)
<Button size="sm" />   // 36px height, text-sm, px-3

// States
- Default, Hover, Active, Disabled, Loading
- Focus-visible: shadow-focus ring
```

### 2. Card
```tsx
<Card variant="default">      // White bg, shadow-sm, radius-lg
<Card variant="elevated">     // White bg, shadow-md, radius-lg
<Card variant="inset">        // Warm-50 bg, border warm-200, radius-lg
<Card variant="alert">        // Error-50 bg, border error-200, radius-lg
```

### 3. Input Fields
```tsx
<TextField 
  label="How many hours of sleep?"
  helperText="Count fragmented sleep too"
  error={errors.sleep}
  inputMode="numeric"
/>

<SelectField
  label="Feeding method"
  options={[{value: 'ebf', label: 'Exclusive breastfeeding'}, ...]}
  placeholder="Select one"
/>

<RadioGroup
  label="Mood today"
  options={['Great', 'Okay', 'Struggling', 'Really hard']}
  layout="horizontal" // or vertical
/>

<Slider
  label="Pain level"
  min={0} max={10}
  labels={{0: 'None', 5: 'Moderate', 10: 'Worst'}}
/>
```

### 4. Check-in Question Card
```tsx
<QuestionCard
  question="How many hours of sleep did you get?"
  input={<Slider />}  // or any input component
  whyWeAsk="Sleep deprivation affects mood and recovery"
  optional={false}
  progress={2}  // 2 of 5
/>
```

### 5. Escalation Banner
```tsx
<EscalationBanner
  type="sleep"  // sleep | mood | feeding | physical
  message="You've mentioned tough sleep 5 days in a row."
  actions={[
    {label: 'See tips', variant: 'secondary'},
    {label: 'Find a specialist', variant: 'primary'},
    {label: 'Not now', variant: 'ghost'}
  ]}
  dismissible
/>
```

### 6. Provider Card
```tsx
<ProviderCard
  name="Dr. Sarah Chen"
  credentials="PMHNP, Perinatal Specialist"
  photo="/providers/chen.jpg"
  badges={['Firstweeks Vetted', 'Virtual visits', 'In-network: Aetna, Cigna']}
  nextAvailable="Tomorrow 2pm"
  rating={4.9}
  reviewCount={127}
  onWarmIntro={() => {}}
/>
```

### 7. Progress/Onboarding Stepper
```tsx
<Stepper
  steps={['Profile', 'Feeding', 'Mental Health', 'Preview']}
  currentStep={2}
  showProgress={true}
/>
```

### 8. Crisis Button (Persistent)
```tsx
<CrisisButton
  position="fixed-bottom-right"
  label="Need help now?"
  onPress={() => openCrisisResources()}
/>
// Always visible, never dismissed, high contrast
```

### 9. Empty State
```tsx
<EmptyState
  illustration="/illustrations/first-checkin.svg"
  title="Ready for your first check-in?"
  description="Takes 2 minutes. We'll ask about sleep, mood, and feeding."
  action={<Button>Start check-in</Button>}
/>
```

### 10. Bottom Sheet (Modal Alternative)
```tsx
<BottomSheet
  snapPoints={[0.4, 0.7, 1.0]}
  handleIndicator={true}
  onClose={}
/>
```

---

## Icon System
- **Style**: Outlined, 24×24px base, 2px stroke
- **Set**: Custom perinatal set + Lucide React for common
- **Key custom icons**: breast-pump, c-section, pelvic-floor, latch, diaper, contraction, incubator

---

## Animation & Motion

### Principles
- **Respect prefers-reduced-motion**: Disable all non-essential motion
- **Duration**: 150ms micro, 300ms standard, 500ms major
- **Easing**: `cubic-bezier(0.4, 0, 0.2, 1)` (Material standard)

### Key Animations
```css
/* Check-in card entrance */
@keyframes slideUpFade {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Escalation banner pulse (subtle) */
@keyframes gentlePulse {
  0%, 100% { box-shadow: 0 0 0 0 var(--color-warning-500); }
  50% { box-shadow: 0 0 0 8px transparent; }
}

/* Button press */
@keyframes press {
  0% { transform: scale(1); }
  50% { transform: scale(0.98); }
  100% { transform: scale(1); }
}
```

---

## Accessibility Checklist (WCAG 2.1 AA Minimum, AAA Target)

- [ ] Color contrast: 4.5:1 text, 3:1 UI components (AA) / 7:1 / 4.5:1 (AAA)
- [ ] Focus indicators: Visible, 3px minimum, high contrast
- [ ] Touch targets: 48×48px minimum
- [ ] Text scaling: Works at 200% zoom, no horizontal scroll
- [ ] Screen readers: Semantic HTML, ARIA labels, live regions for dynamic content
- [ ] Voice control: All interactive elements have accessible names
- [ ] Reduced motion: Respects `prefers-reduced-motion`
- [ ] Language: `lang` attribute, simple language (6th grade reading level)
- [ ] Error handling: Identified, described, suggested fix
- [ ] Crisis button: Always accessible, screen reader announced

---

## Implementation Tokens (Figma → Code)

### Figma File Structure
```
Firstweeks Design System
├── 01 Foundations
│   ├── Colors
│   ├── Typography
│   ├── Spacing
│   ├── Shadows
│   └── Border Radius
├── 02 Components
│   ├── Buttons
│   ├── Cards
│   ├── Inputs
│   ├── Check-in Cards
│   ├── Escalation
│   ├── Provider
│   ├── Navigation
│   └── Feedback
├── 03 Patterns
│   ├── Onboarding Flow
│   ├── Daily Check-in
│   ├── Escalation Flow
│   ├── Provider Matching
│   └── Clinician Dashboard
├── 04 Illustrations
│   ├── Empty States
│   ├── Onboarding
│   └── Educational
└── 05 Prototypes
    ├── Mobile App
    ├── Clinician Dashboard
    └── Partner View
```

### Developer Handoff (JSON Tokens)
```json
{
  "color": { "primary": { "500": "#3b82f6", "600": "#2563eb" }, ... },
  "typography": { "body": { "fontSize": "1rem", "lineHeight": 1.5 }, ... },
  "spacing": { "4": "1rem", "6": "1.5rem" },
  "borderRadius": { "md": "0.5rem", "lg": "0.75rem" },
  "shadows": { "md": "0 4px 6px rgba(0,0,0,0.07)" }
}
```

---

## Component Status Tracking

| Component | Design | Figma | React Native | Web | Docs | Tests |
|-----------|--------|-------|--------------|-----|------|-------|
| Button | ✅ | 🟡 | ⬜ | ⬜ | ⬜ | ⬜ |
| Card | ✅ | 🟡 | ⬜ | ⬜ | ⬜ | ⬜ |
| TextField | ✅ | 🟡 | ⬜ | ⬜ | ⬜ | ⬜ |
| SelectField | ✅ | 🟡 | ⬜ | ⬜ | ⬜ | ⬜ |
| RadioGroup | ✅ | 🟡 | ⬜ | ⬜ | ⬜ | ⬜ |
| Slider | ✅ | 🟡 | ⬜ | ⬜ | ⬜ | ⬜ |
| QuestionCard | ✅ | 🟡 | ⬜ | ⬜ | ⬜ | ⬜ |
| EscalationBanner | ✅ | 🟡 | ⬜ | ⬜ | ⬜ | ⬜ |
| ProviderCard | ✅ | 🟡 | ⬜ | ⬜ | ⬜ | ⬜ |
| Stepper | ✅ | 🟡 | ⬜ | ⬜ | ⬜ | ⬜ |
| CrisisButton | ✅ | 🟡 | ⬜ | ⬜ | ⬜ | ⬜ |
| EmptyState | ✅ | 🟡 | ⬜ | ⬜ | ⬜ | ⬜ |
| BottomSheet | ✅ | 🟡 | ⬜ | ⬜ | ⬜ | ⬜ |
| Stepper | ✅ | 🟡 | ⬜ | ⬜ | ⬜ | ⬜ |

Legend: ✅ Done, 🟡 In Progress, ⬜ Not Started