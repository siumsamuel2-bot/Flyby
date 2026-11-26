# Firstweeks — Card Sorting Exercise: Daily Check-in Questions

**Method**: Remote open card sort (OptimalSort / Maze / UXtweak)  
**Participants**: 8-10 first-time mothers (2-8 weeks PP)  
**Duration**: 15-20 minutes  
**Incentive**: $25 gift card

---

## Card Set: 35 Potential Check-in Questions

Each card = one question. Participants sort into categories they create, then name categories.

### Sleep & Energy (6 cards)
| Card ID | Question Text | Input Type |
|---------|---------------|------------|
| S1 | How many hours of sleep did you get total? (count naps) | Slider 0-12+ |
| S2 | How many times did you wake up? | Stepper 0-10+ |
| S3 | How rested do you feel right now? | 5-point: Exhausted → Refreshed |
| S4 | Longest single sleep stretch last night? | Slider 0-8+ hrs |
| S5 | Did you nap today? | Yes / No / Tried but couldn't |
| S6 | Energy level right now? | 5-point: Drained → Energized |

### Mood & Mental Health (8 cards)
| Card ID | Question Text | Input Type |
|---------|---------------|------------|
| M1 | How has your mood been overall today? | 5 faces: 😣 Really hard → 😊 Great |
| M2 | Little interest or pleasure in doing things? | PHQ-2: Not at all → Nearly every day |
| M3 | Feeling down, depressed, or hopeless? | PHQ-2: Not at all → Nearly every day |
| M4 | Feeling nervous, anxious, or on edge? | GAD-2: Not at all → Nearly every day |
| M5 | Not able to stop or control worrying? | GAD-2: Not at all → Nearly every day |
| M6 | Intrusive thoughts or images about baby? | Yes / No / Prefer not to say |
| M7 | Feeling overwhelmed by motherhood? | 5-point: Not at all → Extremely |
| M8 | What's hardest emotionally right now? | Free text (optional) |

### Feeding (7 cards)
| Card ID | Question Text | Input Type |
|---------|---------------|------------|
| F1 | How's feeding going overall? | 5-point: Really hard → Going well |
| F2 | Breast/nipple pain with feeding? | 0-10 slider + N/A |
| F3 | How many times did baby eat? | Stepper 0-15+ |
| F4 | Baby wet diapers today? | Stepper 0-12+ |
| F5 | Baby dirty diapers today? | Stepper 0-10+ |
| F6 | Pumping output (if pumping)? | Oz/ml per session |
| F7 | Supplementing with formula? | Oz per day / Not supplementing |

### Physical Recovery (7 cards)
| Card ID | Question Text | Input Type |
|---------|---------------|------------|
| P1 | Incision/perineal pain level? | 0-10 slider + N/A |
| P2 | Vaginal bleeding amount? | Spotting / Light / Moderate / Heavy / Clots |
| P3 | Bowel movement today? | Yes, comfortable / Yes, uncomfortable / No / Constipated |
| P4 | Urinary issues? (leaking, pain, urgency) | Yes / No |
| P5 | Breast issues? (engorgement, lumps, redness) | Yes / No |
| P6 | Headaches? | None / Mild / Moderate / Severe |
| P7 | Overall physical recovery feeling? | 5-point: Very slow → Right on track |

### Baby & Practical (5 cards)
| Card ID | Question Text | Input Type |
|---------|---------------|------------|
| B1 | Baby's fussiness today? | 5-point: Very fussy → Very content |
| B2 | Baby weight concern? | Gaining well / Slow / Losing / Don't know |
| B3 | Support today? (partner, family, paid help) | Hours of help: 0 / 1-3 / 4-8 / 8+ |
| B4 | Time for yourself today? | 0 min / 1-30 / 30-60 / 60+ |
| B5 | One thing that went well today? | Free text (optional) |

### Social & Environmental (2 cards)
| Card ID | Question Text | Input Type |
|---------|---------------|------------|
| E1 | Feeling supported by partner/family? | 5-point: Not at all → Very supported |
| E2 | Anything else you want your care team to know? | Free text (optional) |

---

## Sorting Instructions (Participant View)

> **Welcome!** We're designing a daily 2-minute check-in for a postpartum app. Below are 35 questions we *could* ask. Help us figure out which belong together and what to prioritize.
>
> **Instructions:**
> 1. Drag each card into a group that makes sense to you
> 2. Create as many or as few groups as you want
> 3. Name each group whatever feels right
> 4. There are no wrong answers — this is *your* mental model
> 5. After sorting, you'll rate each question: "Would you answer this daily? Weekly? Never?"

---

## Post-Sort Rating (Per Card)

After sorting, participant rates each card:

| Frequency | Label | Use Case |
|-----------|-------|----------|
| Daily | "Every day" | Core check-in (target: 3-5 questions) |
| Every few days | "2-3x/week" | Rotating module (e.g., mood Mon/Wed/Fri) |
| Weekly | "Once a week" | Deeper screen (PHQ-9, GAD-7) |
| As needed | "When relevant" | Triggered by profile (e.g., incision pain only for C-section) |
| Never | "Wouldn't answer" | Cut or make optional |

---

## Analysis Plan

### 1. Similarity Matrix
- Co-occurrence: How often do two cards appear in same group?
- Cluster analysis → natural question families

### 2. Category Naming Analysis
- Participant-generated category names → our section labels
- e.g., "Body stuff" → Physical Recovery; "Baby care" → Feeding + Baby

### 3. Frequency Rating Aggregation
- Mean rating per card → priority ranking
- Cross-tab by persona (delivery type, feeding, mental health history)

### 4. Persona-Specific Question Sets
| Persona | Daily Core (3-5) | Rotating (2-3) | Weekly (1-2) | Profile-Triggered |
|---------|------------------|----------------|--------------|-------------------|
| Vaginal + EBF + Anxiety | S1, M1, F2, F4, M8 | M2, M3, P3 | M4, M5, M6 | P1 (if tear), P5 |
| C-section + Combo | S1, P1, P3, F1, M1 | S3, F4, P2 | M2, M3 | P4, P6 |
| Formula + High-functioning | S1, S3, M1, B3, B4 | M2, M3, P7 | M4, M5, M6 | P1 (N/A), P5 (N/A) |
| Struggling BF + Young | F1, F2, F4, F5, M1 | S1, B1, E1 | M2, M3 | P5, F6 |

---

## Tool Setup (OptimalSort Example)

```
Study Name: Firstweeks Daily Check-in Card Sort
Welcome Message: [Above instructions]
Cards: 35 cards (randomized order)
Categories: Open (participant creates)
Post-Sort Questions:
  - "How would you describe this check-in to a friend?" (free text)
  - "What's missing?" (free text)
  - "Max questions you'd answer daily?" (number input)
Demographics: Weeks PP, Delivery type, Feeding method, Mental health history
```

---

## Pilot Test Checklist
- [ ] Cards randomized per participant
- [ ] Mobile-responsive (test on phone)
- [ ] "N/A" option clear for irrelevant questions (e.g., incision pain for vaginal)
- [ ] Free-text cards marked optional
- [ ] Crisis resource link in footer
- [ ] Completion time < 20 min
- [ ] Data export: CSV with participant ID, groups, card assignments, ratings

---

## Expected Outputs

1. **Dendrogram** — hierarchical clustering of questions
2. **Similarity matrix heatmap** — card co-occurrence
3. **Category standardization map** — participant names → our taxonomy
4. **Priority-ranked question list** — by mean frequency rating
5. **Persona-specific question frameworks** — ready for prototype
6. **Cut list** — questions rated "Never" by >60% → remove or make optional