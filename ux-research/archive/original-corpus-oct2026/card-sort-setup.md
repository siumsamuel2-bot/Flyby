# Firstweeks — Card Sorting Study Setup (OptimalSort/Maze)

**Study**: Daily Check-in Question Framework
**Method**: Remote open card sort
**Participants**: 8 first-time mothers (2-8 weeks PP)
**Duration**: 15-20 minutes
**Platform**: OptimalSort (preferred) or Maze
**Incentive**: $25 gift card

---

## Study Configuration

### OptimalSort Setup

#### Study Settings
- **Study name**: Firstweeks Daily Check-in Card Sort
- **Study type**: Open card sort
- **Language**: English
- **Welcome message**: See below
- **Thank you message**: See below
- **Incentive**: $25 gift card (manual fulfillment)
- **Estimated time**: 15-20 minutes
- **Device**: Mobile-first (responsive)

#### Cards (30 Total)
**Format**: Each card = one potential check-in question
**Order**: Randomized per participant
**Card content**: Question text only (no input type hints)

| Card ID | Domain | Question Text |
|---------|--------|---------------|
| S1 | Sleep | How many hours of sleep did you get total? |
| S2 | Sleep | How many times did you wake up? |
| S3 | Sleep | How rested do you feel right now? |
| S4 | Sleep | Longest single sleep stretch last night? |
| S5 | Sleep | Did you nap today? |
| S6 | Sleep | Energy level right now? |
| M1 | Mood | How has your mood been overall today? |
| M2 | Mood | Little interest or pleasure in doing things? |
| M3 | Mood | Feeling down, depressed, or hopeless? |
| M4 | Mood | Feeling nervous, anxious, or on edge? |
| M5 | Mood | Not able to stop or control worrying? |
| M6 | Mood | Intrusive thoughts or images about baby? |
| M7 | Mood | Feeling overwhelmed by motherhood? |
| M8 | Mood | What's hardest emotionally right now? |
| F1 | Feeding | How's feeding going overall? |
| F2 | Feeding | Breast/nipple pain with feeding? |
| F3 | Feeding | How many times did baby eat? |
| F4 | Feeding | Baby wet diapers today? |
| F5 | Feeding | Baby dirty diapers today? |
| F6 | Feeding | Pumping output (if pumping)? |
| F7 | Feeding | Supplementing with formula? |
| P1 | Physical | Incision/perineal pain level? |
| P2 | Physical | Vaginal bleeding amount? |
| P3 | Physical | Bowel movement today? |
| P4 | Physical | Urinary issues (leaking, pain, urgency)? |
| P5 | Physical | Breast issues (engorgement, lumps, redness)? |
| P6 | Physical | Headaches? |
| P7 | Physical | Overall physical recovery feeling? |
| B1 | Baby | Baby's fussiness today? |
| B2 | Baby | Baby weight concern? |
| B3 | Baby | Support today (partner, family, paid help)? |
| B4 | Baby | Time for yourself today? |

#### Welcome Message
```
Welcome! Thank you for helping us design Firstweeks — a postpartum recovery app for first-time moms.

We're figuring out what questions belong in a daily 2-minute check-in. Below are 30 questions we *could* ask. Help us organize them in a way that makes sense to YOU.

📋 **Instructions:**
1. Drag each card into a group that feels right
2. Create as many or as few groups as you want
3. Name each group whatever makes sense
4. There are no wrong answers — this is YOUR mental model
5. After sorting, you'll rate each question on how often you'd answer it

⏱️ Takes 15-20 minutes. You can pause and come back.

🆘 **Need support right now?**
• 988 Suicide & Crisis Lifeline (call/text)
• Text HOME to 741741
• Postpartum Support Intl: 1-800-944-4773
```

#### Post-Sort Rating Task
```
Great! Now, for each question, tell us how often you'd be willing to answer it in a daily check-in app:

🔘 **Every day** — Essential, I'd answer daily
🔘 **2-3x per week** — Important but not daily
🔘 **Once a week** — Deeper check-in
🔘 **When relevant** — Only when it applies to me
🔘 **Never** — I wouldn't answer this

[Show each card with 5 radio buttons]
```

#### Final Questions
```
1. How would you describe this check-in to a friend? (free text)
2. What's missing? What would YOU want to be asked? (free text)
3. Maximum questions you'd answer daily? (number input 1-10)
```

#### Thank You Message
```
You're done! Thank you for shaping Firstweeks. Your input directly shapes what questions moms see each day.

💰 Your $25 gift card will be sent within 5 business days.

🆘 **If you ever need support:**
• 988 Suicide & Crisis Lifeline
• Text HOME to 741741
• Postpartum Support Intl: 1-800-944-4773

Questions? Email research@firstweeks.app
```

---

## Maze Alternative Setup

If using Maze instead of OptimalSort:

### Maze Blocks
1. **Welcome Screen** (Mission block)
2. **Card Sort Block** (Open card sort - Maze supports this via "Card Sort" block type)
3. **Rating Questions** (Opinion Scale blocks - one per card, or use "Multiple Choice" with conditional logic)
4. **Final Questions** (Open Text blocks)

### Maze Advantages
- Built-in participant recruitment panel
- Automatic randomization
- Analytics dashboard
- Video/audio recording option

### Maze Limitations
- Card sort less mature than OptimalSort
- Rating 30 cards individually = high burden
- Consider: Rate only top 15 cards per participant (split across participants)

---

## Recruitment for Card Sort

### Source
- Opt-in from Phase 1 interview completers (target: 6)
- Social media recruitment (target: 2)
- Same screening criteria as interviews

### Scheduling
- Send OptimalSort link via email after interview completion
- 1-week completion window
- Reminder at 3 days, 1 day
- $25 gift card on completion

---

## Analysis Plan

### 1. Similarity Matrix (OptimalSort export)
- Co-occurrence percentage for each card pair
- Hierarchical clustering → dendrogram
- Identify natural question families

### 2. Category Standardization
- Participant-generated category names → standardized taxonomy
- Example mapping:
  - "Sleep stuff" → Sleep & Energy
  - "Body things" → Physical Recovery
  - "Baby care" → Feeding + Baby
  - "Mental health" → Mood & Anxiety
  - "Practical" → Support & Logistics

### 3. Frequency Rating Aggregation
| Card | Daily % | Weekly % | When Relevant % | Never % | Mean Score (1-5) |
|------|---------|----------|-----------------|---------|------------------|
| S1 | 85% | 10% | 5% | 0% | 1.2 |
| M1 | 70% | 20% | 10% | 0% | 1.4 |
| ... | ... | ... | ... | ... | ... |

### 4. Persona Cross-Tab (if demographic data collected)
- Compare sort patterns by: delivery type, feeding method, MH history
- Identify persona-specific question priorities

### 5. Deliverables
1. **Question Framework by Profile** (validated by card sort)
2. **Priority-Ranked Question List** (by mean frequency score)
3. **Cut List** — Questions rated "Never" by >60% → remove or make optional
4. **Category Taxonomy** — Standardized section names for check-in UI

---

## Quality Checks

### Pre-Launch
- [ ] All 30 cards entered correctly
- [ ] Randomization enabled
- [ ] Welcome/thank you messages set
- [ ] Crisis resources visible throughout
- [ ] Mobile testing (iPhone + Android)
- [ ] Pilot with 2 internal team members
- [ ] Estimated completion time < 20 min

### During Fielding
- [ ] Daily completion monitoring
- [ ] Reminder emails at day 3 and day 6
- [ ] Partial completion tracking (OptimalSort saves progress)
- [ ] Incentive fulfillment within 5 days

### Post-Fielding
- [ ] Export similarity matrix (CSV)
- [ ] Export category names (CSV)
- [ ] Export ratings (CSV)
- [ ] Affinity mapping in Dovetail
- [ ] Synthesis workshop with team

---

## Budget

| Item | Cost |
|------|------|
| OptimalSort plan (1 month) | $149 |
| Incentives (8 × $25) | $200 |
| Analysis time (4 hrs) | $400 |
| **Total** | **~$750** |

---

## Timeline

| Week | Activity |
|------|----------|
| 2.1 | Build study in OptimalSort, pilot internally |
| 2.2 | Launch to interview completers + social recruitment |
| 2.3 | Reminder emails, monitor completion |
| 2.4 | Close study, export data, begin analysis |
| 2.5 | Synthesis → question framework v1 |