# Firstweeks — High-Fidelity Prototype Specification (React Native/Expo)

**Purpose**: Production-ready specification for Phase 3 high-fidelity prototype (Weeks 5-6)
**Platform**: React Native + Expo SDK 50+ (iOS 15+, Android 12+)
**Architecture**: Expo Router (file-based), React Native Reanimated 3, React Query v5, Zustand
**Target**: 20 mothers (5 per persona) × 60-min usability + 3 clinicians dashboard test

---

## 📱 App Architecture

### Tech Stack
| Layer | Technology | Version | Purpose |
|-------|------------|---------|---------|
| **Framework** | Expo | 50+ | Managed workflow, OTA updates |
| **Routing** | Expo Router | 3+ | File-based, type-safe navigation |
| **State** | Zustand | 4+ | Global UI state (auth, profile, sync) |
| **Server State** | TanStack Query | 5+ | Caching, mutations, offline queue |
| **Forms** | React Hook Form | 7+ | Validation, controlled inputs |
| **Animation** | Reanimated 3 | 3+ | 60fps gestures, shared transitions |
| **Storage** | Expo SQLite / MMKV | Latest | Offline-first persistence |
| **Notifications** | Expo Notifications | Latest | Local + push (EAS) |
| **Analytics** | PostHog / Amplitude | Latest | Event tracking, funnel analysis |

### Project Structure (Expo Router)
```
app/
├── _layout.tsx                 # Root layout, providers, crisis button
├── (auth)/
│   ├── welcome.tsx             # Screen 1.1
│   ├── delivery.tsx            # Screen 1.2
│   ├── feeding.tsx             # Screen 1.3
│   ├── mental-health.tsx       # Screen 1.4
│   ├── preview.tsx             # Screen 1.5
│   └── _layout.tsx             # Auth stack, no tabs
├── (app)/
│   ├── _layout.tsx             # Tab layout + crisis button
│   ├── index.tsx               # Screen 2.1 Home/Today
│   ├── checkin/
│   │   ├── [questionId].tsx    # Dynamic question screens (2.2-2.6)
│   │   └── complete.tsx        # Screen 2.7
│   ├── trends.tsx              # Trends tab
│   ├── history.tsx             # History tab
│   ├── support.tsx             # Support tab (providers, resources)
│   ├── settings.tsx            # Settings tab
│   └── profile.tsx             # Profile editor
├── escalation/
│   ├── sleep-support.tsx       # Screen 3.2
│   ├── providers.tsx           # Screen 3.3
│   └── confirmation.tsx        # Screen 3.4
├── crisis.tsx                  # Crisis bottom sheet (modal)
├── clinician/                  # Web-only (separate entry)
│   ├── _layout.tsx
│   ├── inbox.tsx               # Escalation inbox
│   └── patient/[id].tsx        # Patient detail drawer
└── +not-found.tsx
```

### Navigation Flow
```
Auth Stack (stack)          App Stack (tabs)           Escalation Stack (modal)
├─ welcome                    ├─ Home (today)             ├─ sleep-support
├─ delivery                   ├─ Trends                   ├─ providers
├─ feeding                    ├─ History                  └─ confirmation
├─ mental-health              ├─ Support
├─ preview                    └─ Settings
                              └─ Profile (modal)
```

---

## 🎨 Design System Integration

### Theme Provider (`providers/ThemeProvider.tsx`)
```typescript
// Maps design tokens to React Native StyleSheet / Reanimated
export const theme = {
  colors: {
    primary: { 50: '#eff6ff', ..., 900: '#1e3a8a' },
    warm: { 50: '#fefaf6', ..., 900: '#6b4831' },
    semantic: { success: '#10b981', warning: '#f59e0b', error: '#ef4444', info: '#0ea5e9' },
    crisis: '#ef4444',
    background: '#fefaf6',
    surface: '#ffffff',
    text: { primary: '#6b4831', secondary: '#855d3d', tertiary: '#a6784d', inverse: '#ffffff' },
    border: { default: '#f5ddc0', focus: '#3b82f6', error: '#ef4444' },
  },
  spacing: { 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40, 12: 48, 16: 64 },
  radius: { none: 0, sm: 4, md: 8, lg: 12, xl: 16, full: 9999 },
  typography: {
    display: { fontSize: 32, lineHeight: 38, fontWeight: '600', letterSpacing: -0.5 },
    h1: { fontSize: 28, lineHeight: 36, fontWeight: '600', letterSpacing: -0.25 },
    h2: { fontSize: 22, lineHeight: 30, fontWeight: '600' },
    h3: { fontSize: 18, lineHeight: 26, fontWeight: '500' },
    bodyLg: { fontSize: 18, lineHeight: 27, fontWeight: '400' },
    body: { fontSize: 16, lineHeight: 24, fontWeight: '400' },
    bodySm: { fontSize: 14, lineHeight: 21, fontWeight: '400' },
    caption: { fontSize: 12, lineHeight: 17, fontWeight: '400', letterSpacing: 0.25 },
    button: { fontSize: 16, lineHeight: 24, fontWeight: '600', letterSpacing: 0.25 },
    overline: { fontSize: 11, lineHeight: 16, fontWeight: '500', letterSpacing: 1, textTransform: 'uppercase' },
  },
  shadows: {
    sm: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 1 },
    md: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.07, shadowRadius: 6, elevation: 3 },
    lg: { shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.1, shadowRadius: 15, elevation: 5 },
    xl: { shadowColor: '#000', shadowOffset: { width: 0, height: 20 }, shadowOpacity: 0.15, shadowRadius: 25, elevation: 8 },
  },
  motion: {
    duration: { instant: 0, fast: 150, normal: 300, slow: 500 },
    easing: { standard: 'cubic-bezier(0.4, 0, 0.2, 1)', emphasized: 'cubic-bezier(0.4, 0, 0.2, 1)', decelerate: 'cubic-bezier(0, 0, 0.2, 1)', accelerate: 'cubic-bezier(0.4, 0, 1, 1)' },
  },
  breakpoints: { mobile: 320, mobileLg: 480, tablet: 640, desktop: 1024 },
  zIndex: { base: 0, dropdown: 100, sticky: 200, bottomSheet: 300, modal: 400, toast: 500, tooltip: 600, crisisButton: 1000 },
} as const;
```

### Component Library (`components/`)
Each component implements design system spec with:
- TypeScript interfaces matching Figma spec
- All variants/states (default, hover, active, focus, disabled, loading, error, success)
- Reanimated 3 animations (respects `useReducedMotion`)
- Accessibility props (accessibilityRole, accessibilityState, accessibilityLabel, accessibilityHint)
- RTL support (I18nManager)
- Dark mode ready (color scheme detection)

#### Key Components (Priority Build Order)
1. **Button** — All 6 variants × 5 sizes × 8 states
2. **InputField** — 6 variants × 7 states, native keyboard types
3. **QuestionCard** — Dynamic input rendering, progress stepper, skip logic
4. **EscalationBanner** — 5 variants, dismissible, re-trigger logic
5. **ProviderCard** — Badge system, warm intro action, filter integration
6. **CrisisButton** — Fixed position, pulse animation, shake gesture, voice command
5. **TabBar** — 4 tabs, badge support, safe area handling
6. **BottomSheet** — 3 snap points, handle indicator, swipe dismiss
7. **Card** — 4 variants, pressable, accessible
8. **Slider** — 0-10/0-12+, labels, haptic feedback
9. **RadioGroup** — Horizontal/vertical, emoji support
10. **Stepper** — Min/max/step, long press acceleration

---

## 🔄 State Management

### Global Store (`stores/`)
```typescript
// authStore.ts — Authentication & profile
interface AuthState {
  user: User | null;
  profile: Profile | null;
  isOnboarding: boolean;
  onboardingStep: number;
  setUser: (user: User) => void;
  setProfile: (profile: Profile) => void;
  completeOnboarding: () => void;
}

// checkinStore.ts — Daily check-in flow
interface CheckinState {
  currentCheckin: CheckinResponse | null;
  questionQueue: Question[];
  currentQuestionIndex: number;
  answers: Record<string, any>;
  skippedQuestions: string[];
  startCheckin: (questions: Question[]) => void;
  answerQuestion: (id: string, value: any) => void;
  skipQuestion: (id: string) => void;
  goBack: () => void;
  completeCheckin: () => Promise<void>;
}

// escalationStore.ts — Escalation state
interface EscalationState {
  activeBanner: EscalationBanner | null;
  dismissedBanners: string[];
  showBanner: (banner: EscalationBanner) => void;
  dismissBanner: (id: string) => void;
  shouldShowBanner: (trigger: EscalationTrigger) => boolean;
}

// syncStore.ts — Offline-first sync
interface SyncState {
  pendingMutations: Mutation[];
  lastSync: Date | null;
  isOnline: boolean;
  queueMutation: (mutation: Mutation) => void;
  processQueue: () => Promise<void>;
}
```

### Server State (TanStack Query)
```typescript
// Query keys factory
export const queryKeys = {
  profile: () => ['profile'] as const,
  checkinHistory: (days: number) => ['checkins', 'history', days] as const,
  trends: (days: number) => ['trends', days] as const,
  providers: (filters: ProviderFilters) => ['providers', filters] as const,
  providerDetail: (id: string) => ['provider', id] as const,
  escalations: () => ['escalations'] as const,
  clinicianPatients: () => ['clinician', 'patients'] as const,
  clinicianPatient: (id: string) => ['clinician', 'patient', id] as const,
};

// Mutations with offline queue
export const useCompleteCheckin = () => useMutation({
  mutationFn: submitCheckin,
  onMutate: async (newCheckin) => {
    await queryClient.cancelQueries({ queryKey: queryKeys.checkinHistory(30) });
    const previous = queryClient.getQueryData(queryKeys.checkinHistory(30));
    queryClient.setQueryData(queryKeys.checkinHistory(30), (old) => [newCheckin, ...(old || [])]);
    return { previous };
  },
  onError: (err, newCheckin, context) => {
    queryClient.setQueryData(queryKeys.checkinHistory(30), context?.previous);
    syncStore.getState().queueMutation({ type: 'CHECKIN', payload: newCheckin });
  },
  onSettled: () => queryClient.invalidateQueries({ queryKey: ['checkins'] }),
});
```

---

## 💾 Offline-First Architecture

### Data Layer (`lib/db/`)
```typescript
// SQLite schema (expo-sqlite)
export const SCHEMA = `
  CREATE TABLE IF NOT EXISTS profile (
    id TEXT PRIMARY KEY,
    data TEXT NOT NULL,
    updated_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS checkins (
    id TEXT PRIMARY KEY,
    date TEXT NOT NULL,
    answers TEXT NOT NULL,
    insight TEXT,
    synced INTEGER DEFAULT 0,
    created_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS escalations (
    id TEXT PRIMARY KEY,
    trigger_type TEXT NOT NULL,
    pattern_days INTEGER NOT NULL,
    triggered_at INTEGER NOT NULL,
    dismissed INTEGER DEFAULT 0,
    action_taken TEXT
  );
  CREATE TABLE IF NOT EXISTS pending_mutations (
    id TEXT PRIMARY KEY,
    type TEXT NOT NULL,
    payload TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    retry_count INTEGER DEFAULT 0
  );
`;

// Repository pattern
export const CheckinRepository = {
  save: async (checkin: CheckinResponse) => { /* SQLite insert */ },
  getHistory: async (days: number) => { /* SQLite select */ },
  markSynced: async (id: string) => { /* SQLite update */ },
  getPendingSync: async () => { /* Select unsynced */ },
};
```

### Sync Engine (`lib/sync/`)
- **Queue**: Persistent mutation queue (SQLite)
- **Retry**: Exponential backoff (max 3 retries)
- **Conflict Resolution**: Server wins for profile, client wins for check-ins (append-only)
- **Background Sync**: `expo-background-fetch` + `expo-task-manager` (15-min interval)
- **Network Detection**: `@react-native-community/netinfo` listener

---

## 🔔 Notifications & Background

### Local Notifications
```typescript
// Check-in reminder (configurable time)
export const scheduleCheckinReminder = async (time: string, days: number[]) => {
  const trigger = { hour, minute, repeats: true, weekdays: days };
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Time for your check-in",
      body: "Takes 2 minutes. How are you feeling today?",
      data: { type: 'CHECKIN_REMINDER' },
      sound: 'default',
    },
    trigger,
  });
};

// Escalation notification (immediate)
export const sendEscalationNotification = async (trigger: EscalationTrigger) => {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Firstweeks noticed something",
      body: getEscalationMessage(trigger),
      data: { type: 'ESCALATION', trigger },
    },
    trigger: null, // immediate
  });
};
```

### Push Notifications (EAS)
- **Token Registration**: On app start, register with backend
- **Categories**: `CHECKIN_REMINDER`, `ESCALATION`, `PROVIDER_MESSAGE`, `CLINICIAN_MESSAGE`
- **Deep Linking**: `firstweeks://checkin`, `firstweeks://escalation/sleep`, `firstweeks://messages`

---

## ♿ Accessibility Implementation

### Screen Reader Support
```typescript
// Every interactive component
<Button
  accessibilityRole="button"
  accessibilityState={{ disabled: loading, selected: false }}
  accessibilityLabel={accessibilityLabel || children}
  accessibilityHint={hint}
  onPress={onPress}
/>

// Dynamic announcements
import { AccessibilityInfo } from 'react-native';
AccessibilityInfo.announceForAccessibility(
  'Sleep support notice: 5 days of limited sleep detected. Tap for tips or to find a specialist.'
);
```

### Reduced Motion
```typescript
const { reduceMotion } = useReducedMotion();
const duration = reduceMotion ? 0 : theme.motion.duration.normal;

<Animated.View
  entering={FadeIn.duration(duration)}
  exiting={FadeOut.duration(duration)}
/>
```

### Touch Targets
- All interactive: `minHeight: 48`, `minWidth: 48`
- HitSlop: `{ top: 8, bottom: 8, left: 12, right: 12 }` for small icons

### Voice Input
```typescript
<TextInput
  onPressIn={() => Voice.start('en-US')}
  onPressOut={() => Voice.stop()}
  placeholder="Tap and hold to dictate..."
/>
```

---

## 📊 Analytics & Event Tracking

### Event Schema (`lib/analytics/events.ts`)
```typescript
interface BaseEvent {
  event: string;
  timestamp: number;
  user_id: string;
  session_id: string;
  platform: 'ios' | 'android';
  app_version: string;
}

export const Events = {
  // Onboarding
  ONBOARDING_STARTED: { event: 'onboarding_started' },
  ONBOARDING_STEP_COMPLETED: { event: 'onboarding_step_completed', step: number, step_name: string },
  ONBOARDING_SKIPPED: { event: 'onboarding_skipped', step: number },
  ONBOARDING_COMPLETED: { event: 'onboarding_completed', profile: ProfileType },

  // Check-in
  CHECKIN_STARTED: { event: 'checkin_started', day: number, question_count: number },
  QUESTION_ANSWERED: { event: 'question_answered', question_id: string, input_type: string, time_ms: number },
  QUESTION_SKIPPED: { event: 'question_skipped', question_id: string },
  CHECKIN_COMPLETED: { event: 'checkin_completed', day: number, duration_ms: number, questions_answered: number },

  // Escalation
  ESCALATION_TRIGGERED: { event: 'escalation_triggered', type: string, pattern_days: number },
  ESCALATION_BANNER_SHOWN: { event: 'escalation_banner_shown', variant: string },
  ESCALATION_ACTION_TAKEN: { event: 'escalation_action_taken', action: 'tips' | 'provider' | 'dismiss', type: string },
  ESCALATION_BANNER_DISMISSED: { event: 'escalation_banner_dismissed', type: string },

  // Provider Matching
  PROVIDER_SEARCH: { event: 'provider_search', specialty: string, filters: object },
  PROVIDER_CARD_VIEWED: { event: 'provider_card_viewed', provider_id: string },
  WARM_INTRO_INITIATED: { event: 'warm_intro_initiated', provider_id: string, specialty: string },

  // Crisis
  CRISIS_BUTTON_OPENED: { event: 'crisis_button_opened', trigger: 'button' | 'shake' | 'voice' },
  CRISIS_RESOURCE_VIEWED: { event: 'crisis_resource_viewed', resource: string },

  // Engagement
  SESSION_START: { event: 'session_start', entry_point: string },
  SESSION_END: { event: 'session_end', duration_ms: number },
  FEATURE_USED: { event: 'feature_used', feature: string },
  SETTINGS_CHANGED: { event: 'settings_changed', setting: string, value: any },

  // Errors
  ERROR_OCCURRED: { event: 'error_occurred', error_code: string, context: string, fatal: boolean },
};
```

### Tracking Implementation
```typescript
// PostHog / Amplitude provider
export const track = (event: BaseEvent) => {
  if (__DEV__) console.log('[Analytics]', event.event, event);
  posthog?.capture(event.event, event);
  amplitude?.track(event.event, event);
};

// Automatic session tracking
useEffect(() => {
  const sessionId = uuidv4();
  track({ ...Events.SESSION_START, session_id: sessionId, entry_point: 'app_launch' });
  return () => track({ ...Events.SESSION_END, session_id: sessionId, duration_ms: Date.now() - startTime });
}, []);
```

---

## 🚀 Performance Requirements

### Metrics Targets
| Metric | Target | Measurement |
|--------|--------|-------------|
| App Launch (Cold) | < 2s | `expo-startup-time` |
| Screen Transition | < 300ms | Reanimated shared transitions |
| Check-in Question Load | < 100ms | Lazy-loaded components |
| Offline Check-in Save | < 50ms | SQLite write |
| Sync Queue Processing | < 2s/100 items | Background task |
| Bundle Size (JS) | < 2MB gzipped | `expo export --dump-assetmap` |
| Memory Usage | < 150MB | Xcode Instruments / Android Studio Profiler |
| Crash Rate | < 0.1% | Sentry / Crashlytics |

### Optimization Strategies
- **Code Splitting**: Expo Router automatic route lazy loading
- **Image Optimization**: `expo-image` with WebP, lazy loading, blur placeholders
- **Font Loading**: `expo-font` preload, `Font.loadAsync` in splash
- **Bundle Analysis**: `expo export --dump-assetmap` + `webpack-bundle-analyzer`
- **Hermes**: Enabled (default in Expo 50+)
- **Reanimated Worklets**: All animations on UI thread

---

## 🧪 Testing Strategy (Prototype)

### Unit Tests (Jest + React Native Testing Library)
- Components: Render, variants, states, accessibility
- Hooks: `useCheckin`, `useEscalation`, `useSync`
- Stores: Actions, persistence, selectors
- Utils: Date formatting, validation, scoring

### Integration Tests (Detox)
- Onboarding flow completion (all 4 branches)
- Check-in completion (all 3 adaptive paths)
- Escalation trigger → banner → provider → confirmation
- Offline check-in → online sync
- Crisis button → bottom sheet → resource tap

### Accessibility Tests
- `jest-axe` + `react-native-testing-library` for axe-core rules
- Manual: VoiceOver (iOS), TalkBack (Android)
- Automated: `axe-core/react` in CI

### Visual Regression (Chromatic)
- Storybook stories for all component variants
- Snapshots per theme (light), size (mobile/tablet), platform
- PR gate: No visual changes without approval

---

## 📦 Build & Deployment (Expo EAS)

### EAS Build Profiles
```json
// eas.json
{
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "ios": { "simulator": true },
      "android": { "buildType": "apk" }
    },
    "preview": {
      "distribution": "internal",
      "ios": { "enterprise": true },
      "android": { "buildType": "aab" }
    },
    "production": {
      "distribution": "store",
      "ios": { "enterprise": false },
      "android": { "buildType": "aab" }
    }
  },
  "submit": {
    "production": { "ios": { "appleId": "..." }, "android": { "serviceAccountKeyPath": "..." } }
  }
}
```

### OTA Updates (Expo Updates)
- **Channel**: `preview` (TestFlight/Firebase), `production` (App Store/Play Store)
- **Runtime Version**: `expo-version` (auto from `app.json`)
- **Rollout**: 10% → 50% → 100% over 48h
- **Rollback**: `eas update:rollback`

---

## 📋 Developer Handoff Checklist

| Item | Status | Location |
|------|--------|----------|
| Design Tokens (JSON) | ✅ | `design-tokens.json` |
| Figma Library Published | ✅ | Team Library v1.0 |
| Component Storybook | 🟡 | `storybook/` |
| TypeScript Interfaces | ✅ | `types/` |
| API Contracts (OpenAPI) | 🟡 | `api/openapi.yaml` |
| Database Schema (SQLite) | ✅ | `lib/db/schema.sql` |
| API Mock Server (MSW) | 🟡 | `mocks/handlers.ts` |
| EAS Build Config | ✅ | `eas.json` |
| Environment Config | ✅ | `app.config.ts` |
| CI/CD Pipeline | 🟡 | `.github/workflows/` |
| Analytics Events Doc | ✅ | `lib/analytics/events.ts` |
| Accessibility Audit Report | 🟡 | `a11y/audit.md` |

---

## 📅 Phase 3 Timeline (Weeks 5-6)

| Week | Milestone |
|------|-----------|
| 5.1 | Project init: `npx create-expo-app@latest -t with-router` + dependencies |
| 5.2 | Theme provider + design system components (Buttons, Inputs, Cards) |
| 5.3 | Auth stack + onboarding flow (5 screens) + profile persistence |
| 5.4 | App stack + Home + Check-in flow (dynamic questions) + offline save |
| 5.5 | Escalation flow + provider matching + crisis resources |
| 6.1 | Trends/History/Support/Settings tabs + clinician dashboard (web) |
| 6.2 | Notifications + background sync + offline queue |
| 6.3 | Accessibility audit + performance profiling + bug bash |
| 6.4 | Internal pilot (5 team members) → fixes → stakeholder demo |
| 6.5 | Build preview (EAS) → TestFlight / Firebase App Distribution |
| 6.6 | Usability testing (20 moms) + clinician dashboard test (3) |

---

## 📦 Final Deliverables (Phase 3)

| Deliverable | Format | Audience |
|-------------|--------|----------|
| High-Fi Prototype (iOS/Android) | TestFlight / Firebase App Distribution | Usability participants |
| Clinician Dashboard (Web) | Vercel Preview URL | Clinician testers |
| Source Code | GitHub (private repo) | Engineering team |
| Design Tokens | JSON + Figma Variables | Engineering, Design |
| Component Library | Storybook (Chromatic) | Engineering, QA |
| API Contracts | OpenAPI 3.0 | Backend team |
| Analytics Spec | Markdown + TypeScript | Analytics, Product |
| Accessibility Report | PDF + Jira tickets | Compliance, Engineering |
| Test Results | Dovetail + Spreadsheet | Product, CEO |
| Build Artifacts | EAS Build URLs | QA, App Store submission |

---

## 🎯 Success Criteria (Phase 3 Go/No-Go)

| Criterion | Threshold |
|-----------|-----------|
| Task Success Rate (usability) | ≥90% |
| SUS Score | ≥80 |
| One-Handed Completion | 100% of tasks |
| Voice Input Works | ≥80% of participants |
| Offline → Online Sync | 100% data integrity |
| Crash-Free Sessions | 100% |
| Accessibility (axe-core) | 0 violations AA |
| Clinician Dashboard Usability | ≥4/5 "would use" |
| Zero Safety Incidents | Required |

---

**Next Step**: Begin implementation Week 5.1 with `npx create-expo-app@latest firstweeks -t with-router --typescript`