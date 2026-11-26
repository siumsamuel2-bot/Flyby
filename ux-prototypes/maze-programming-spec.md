# Firstweeks — Escalation Preference Test: Maze Programming Spec

**Source**: `ux-research/escalation-preference-test.md` + `ux-prototypes/escalation-test-stimuli.md`
**Platform**: Maze (maze.co)
**Study Type**: Unmoderated preference test + 5 moderated follow-ups
**Participants**: 10 first-time mothers (2-8 weeks PP)

---

## Maze Project Setup

### Project Configuration
- **Project Name**: Firstweeks Escalation UI Preference Test
- **Project Type**: Unmoderated Test
- **Language**: English
- **Estimated Duration**: 10 minutes
- **Device**: Mobile (primary), Desktop (secondary)
- **Password Protection**: Enable (IRB requirement) — password shared via recruitment email
- **Welcome Screen**: Custom (see below)
- **Thank You Screen**: Custom (see below)

### Participant Recruitment
- **Source**: Maze Panel (target: postpartum moms) + Direct Links (from interview completers)
- **Screener Questions** (Maze built-in):
  1. "Are you a first-time mother?" (Yes/No) — Must be Yes
  2. "How many weeks ago did you deliver?" (Number) — Must be 2-8
  3. "Have you experienced 3+ nights of poor sleep in the past week?" (Yes/No) — Must be Yes
- **Incentive**: $25 (Maze handles via Tremendous/Giftbit)
- **Target Completion**: 10 participants
- **Max Duration**: 7 days from launch

---

## Maze Block Structure

### Block 0: Welcome Screen (Mission Block)
**Type**: Mission
**Title**: "Welcome to the Firstweeks Escalation Design Study"
**Description**:
```
Thank you for participating! We're designing how a postpartum app should alert moms when their sleep patterns suggest they need support.

You'll see 4 different versions of an alert message. For each, we'll ask:
• How it makes you feel
• What you'd do
• How trustworthy it feels

Then you'll choose your favorite and rate specific design elements.

⏱️ Takes ~10 minutes
💰 $25 gift card on completion

🆘 **If you need support right now:**
• 988 Suicide & Crisis Lifeline (call/text)
• Text HOME to 741741
• Postpartum Support Intl: 1-800-944-4773
```
**CTA Button**: "Start Study"

---

### Block 1: Context Setting (Mission Block)
**Type**: Mission
**Title**: "Imagine this scenario..."
**Description**:
```
You're 3 weeks postpartum. You've been using a daily check-in app for 5 days. Each day you've told it:
• Sleep: terrible (under 4 hours, fragmented)
• Mood: low ("struggling" or "really hard")

Now you open the app for Day 6 check-in. You see a message at the top of the screen.

**Review each version and tell us your honest reaction.**
```
**CTA Button**: "Continue"

---

### Blocks 2-5: Variant Exposure (4 × Image + Questions)
**Type**: Image + Follow-up Questions
**Randomization**: Enable "Randomize block order" for these 4 blocks

#### Per Variant Block Structure:

**Image Block**:
- **Image**: Upload variant PNG (mobile: 786×1704)
- **Alt Text**: "Escalation banner variant [A/B/C/D]"
- **Minimum View Time**: 5 seconds (enable "Require minimum time")
- **Instruction**: "Take a moment to read this message. Then answer below."

**Follow-up Questions** (Mission blocks with questions):

**Q1: Immediate Reaction** (Opinion Scale)
- **Question**: "How does this message make you feel?"
- **Scale**: 5-point
  - 1: 😰 Anxious/Scared
  - 2: 😟 Uneasy
  - 3: 😐 Neutral
  - 4: 🙂 Reassured
  - 5: 😌 Supported/Relieved
- **Required**: Yes

**Q2: Action Intent** (Multiple Choice - Multi-select)
- **Question**: "What would you do? (Select all that apply)"
- **Options**:
  - Tap the primary button (e.g., "See what helps")
  - Tap the secondary button (e.g., "Find a specialist")
  - Tap dismiss/ghost button ("Not now" / "Dismiss")
  - Close the app
  - Screenshot to show partner/friend
  - Other (free text)
- **Required**: Yes

**Q3: Perception Scales** (4 × Opinion Scale, displayed sequentially)
- **Scale A**: "This feels judgmental" (1) — "This feels supportive" (5)
- **Scale B**: "This feels clinical" (1) — "This feels human" (5)
- **Scale C**: "This makes me want to act" (1) — "This makes me want to hide" (5)
- **Scale D**: "I trust this app" (1) — "I don't trust this app" (5)

**Q4: Language Highlight** (Open Text)
- **Question**: "Which words or phrases stand out to you? (Type them or 'none')"
- **Placeholder**: "e.g., 'HEALTH ALERT', 'many moms', '90-min cycles'"

**Q5: One-Word Description** (Open Text)
- **Question**: "Describe this message in ONE word:"
- **Placeholder**: "e.g., alarming, helpful, clinical, caring"

---

### Block 6: Forced Choice (Mission + Multiple Choice)
**Type**: Mission + Multiple Choice
**Title**: "You can only keep ONE"
**Description**:
```
Which version would you want in YOUR postpartum app?

[Display comparison grid image: comparison-grid.png]
```
**Question**: "Select the version you prefer:"
**Options** (with images as labels):
- Option A: Clinical Alert
- Option B: Supportive Normalization
- Option C: Action-Oriented Toolkit
- Option D: Minimal Nudge
**Format**: Radio buttons with thumbnail images
**Follow-up** (Open Text): "Why did you choose this one?"

---

### Block 7: Element-Level Preferences (5 × Multiple Choice)
**Type**: Multiple Choice (one per element)
**Randomization**: Fixed order (Icon → Headline → Body → Action → Dismiss)

#### Element 1: Icon
**Question**: "Which icon feels most appropriate for a sleep alert?"
**Options** (with icon images):
- ⚠️ Warning triangle (red)
- 🌙 Moon (amber)
- 💤 Sleep/zzz (green)
- 💭 Thought bubble (blue)
**Format**: Image choice

#### Element 2: Headline
**Question**: "Which headline works best?"
**Options**:
- "HEALTH ALERT" (red, uppercase)
- "Sleep's been rough lately" (conversational)
- "5 nights of rough sleep" (specific, factual)
- "Noticed sleep's been tough" (gentle observation)

#### Element 3: Body Tone
**Question**: "How much detail do you want in the message body?"
**Options**:
- Clinical risk explanation ("PHQ-2 ≥3, associated with PPD risk...")
- Normalizing statement ("Many moms hit this wall around week 3")
- Practical tips preview ("90-min cycles, partner shifts, safe co-sleeping")
- Minimal / none (just the headline)

#### Element 4: Primary Action
**Question**: "What should the main button do?"
**Options**:
- "Contact Provider Now" (direct to clinician)
- "See what helps" (tips + resources)
- "Try a tip" (self-help first)
- "Tap for ideas" (expand for more)

#### Element 5: Dismiss Option
**Question**: "How should 'not interested' be presented?"
**Options**:
- "Dismiss" (ghost button, clinical tone)
- "Not now" (ghost button, casual tone)
- "Remind me tomorrow" (snooze option)
- "Not now" (inline, minimal)

---

### Block 8: Clinical Context Comfort (Multiple Choice)
**Type**: Multiple Choice
**Question**: "How much clinical detail do you want in the alert?"
**Options** (Radio):
1. **Minimal** — "Sleep's been rough"
2. **Pattern Summary** — "5 nights under 4 hours"
3. **Pattern + Mood** — "5 nights under 4 hours + mood struggling 3 days"
4. **Pattern + Clinical** — "5 nights <4hr sleep, PHQ-2 elevated, moderate PPD risk"
5. **Full Transparency** — All above + "This pattern associated with..."
**Required**: Yes

---

### Block 9: Demographics (Optional, Multiple Choice)
**Type**: Multiple Choice
**Questions** (shown if not captured in screener):
- Age range: 18-24 / 25-30 / 31-35 / 36-40 / 41+
- Delivery type: Vaginal / C-section / Assisted
- Feeding: Exclusive BF / Combo / Formula / Pumping
- Mental health history: None / Prior / Current treatment

---

### Block 10: Thank You Screen (Mission Block)
**Type**: Mission
**Title**: "You're done! 🎉"
**Description**:
```
Thank you for shaping Firstweeks! Your input directly influences how we alert moms who need support — without causing panic.

💰 Your $25 gift card will arrive via email within 5 business days.

🆘 **If you ever need support:**
• 988 Suicide & Crisis Lifeline (call/text)
• Text HOME to 741741
• Postpartum Support Intl: 1-800-944-4773

**Interested in a 15-min follow-up call?** (Additional $50)
Email research@firstweeks.app with "Follow-up" in subject.
```
**CTA**: "Finish"

---

## Maze Settings Configuration

### Study Settings
- **Language**: English
- **Auto-advance**: Off (participant controls pace)
- **Progress Bar**: Show
- **Question Numbers**: Show
- **Back Button**: Enable (allow revisiting previous variant)
- **Fullscreen**: Enable on mobile

### Data Collection
- **Record Screen**: Off (static images only)
- **Record Audio**: Off
- **Record Video**: Off
- **Collect Metadata**: Browser, device, OS, location (country only)
- **Timestamps**: Auto-captured per block

### Privacy
- **Anonymous**: Yes (no PII in Maze)
- **GDPR/CCPA**: Compliant
- **Data Retention**: 90 days post-study, then auto-delete

---

## Pilot Testing (Internal, 2 Team Members)

### Pilot Checklist
- [ ] All 4 variant images load correctly on mobile
- [ ] Minimum view time enforced (5 sec)
- [ ] Randomization works (different order per pilot)
- [ ] All follow-up questions appear
- [ ] Forced choice shows comparison grid
- [ ] Element ratings display correctly
- [ ] Clinical context options render
- [ ] Thank you screen shows incentive info
- [ ] Completion time ~10 minutes
- [ ] Data exports correctly (CSV)
- [ ] No broken logic jumps

### Pilot Feedback Form (Internal)
1. "Any confusing questions?"
2. "Any technical issues?"
3. "Timing feel right?"
4. "Variant images clear on phone?"
5. "Comparison grid usable on mobile?"

---

## Launch Checklist

### Pre-Launch
- [ ] All 12 PNGs uploaded to Maze
- [ ] All blocks created and linked
- [ ] Randomization enabled for variant blocks
- [ ] Minimum view times set (5 sec)
- [ ] Required questions marked
- [ ] Screener questions configured
- [ ] Incentive ($25) configured in Maze
- [ ] Password protection enabled
- [ ] Welcome/Thank you screens customized
- [ ] Crisis resources visible throughout
- [ ] Pilot completed by 2 team members
- [ ] Stakeholder review of study flow

### Launch
- [ ] Generate study link
- [ ] Send to interview completers (direct links)
- [ ] Launch Maze Panel recruitment (if needed)
- [ ] Monitor completions daily
- [ ] Send reminder at 48 hours (Maze auto-reminder)

### Post-Launch
- [ ] Daily completion monitoring
- [ ] Export data at 10 completions
- [ ] Begin analysis
- [ ] Recruit 5 for moderated follow-ups

---

## Data Export & Analysis

### Export Format (CSV)
Columns per participant:
- Participant ID (Maze generated)
- Completion timestamp
- Duration (seconds)
- Device / Browser / OS
- Variant exposure order (A/B/C/D sequence)
- Q1 Reaction (1-5) per variant
- Q2 Actions (multi-select) per variant
- Q3 Scales (1-5) per variant (4 scales × 4 variants = 16 cols)
- Q4 Language highlights (text) per variant
- Q5 One-word descriptors (text) per variant
- Forced choice selection (A/B/C/D)
- Forced choice reason (text)
- Element ratings (1-5) × 5 elements
- Clinical context choice (1-5)
- Demographics (if collected)

### Analysis in Dovetail/Excel
1. **Quantitative**:
   - Mean reaction score per variant
   - Action intent distribution per variant
   - Perception scale means per variant
   - Forced choice percentages
   - Element rating means
   - Clinical context preference distribution

2. **Qualitative**:
   - Language highlight coding (supportive/clinical/scary/dismissive)
   - One-word descriptor affinity map
   - Forced choice reasons thematic analysis
   - Cross-tab by persona (if demographics collected)

---

## Moderated Follow-up Recruitment

### In Maze: Final Screen Opt-in
- Add checkbox: "I'm interested in a 15-min follow-up call (+$50)"
- Capture email if checked

### Follow-up Scheduling
- Calendly link in thank you email
- 15-min Zoom slots
- $50 incentive (separate from Maze)

### Moderated Protocol
See `ux-research/escalation-preference-test.md` → "Moderated Follow-up Protocol"

---

## Timeline

| Day | Activity |
|-----|----------|
| 1 | Build Maze study, upload images, configure blocks |
| 2 | Internal pilot (2 team members) |
| 3 | Fix issues, stakeholder review |
| 4 | Launch to interview completers + Maze Panel |
| 5-7 | Monitor completions, send reminders |
| 8 | Close at 10 completions, export data |
| 9 | Begin analysis |
| 10 | Recruit 5 for moderated follow-ups |
| 11-12 | Moderated sessions |
| 13 | Synthesis + design decision log |

---

## Budget Tracking

| Item | Budget | Actual |
|------|--------|--------|
| Maze Plan (1 month) | $99 | |
| Incentives (10 × $25) | $250 | |
| Moderated follow-ups (5 × $50) | $250 | |
| Analysis time | $1,500 | |
| **Total** | **~$2,100** | |