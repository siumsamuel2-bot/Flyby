# Firstweeks — Phase 1 Research Execution Summary

**Status**: Ready to execute (IRB submitted, materials prepared)
**Timeline**: Weeks 1-4 post-IRB approval
**Goal**: Validate problem space, question framework, escalation tone, provider matching criteria

---

## Deliverables Completed

### 1. Research Strategy & Planning
| Document | Location | Purpose |
|----------|----------|---------|
| Research Plan | `ux-research/research-plan.md` | 4-phase plan, methods, recruitment, ethics, deliverables |
| User Personas | `ux-research/personas.md` | 4 primary personas + anti-personas + cross-persona principles |
| Journey Maps | `ux-wireframes/journey-maps.md` | 5 journeys: onboarding, check-in, escalation, clinician, partner |

### 2. Research Instruments
| Instrument | Location | Participants | Method |
|------------|----------|--------------|--------|
| Mother Interview Guide | `ux-research/interview-guide-moms.md` | 8-10 moms | 60-min semi-structured |
| Clinician Interview Guide | `ux-research/interview-guide-clinicians.md` | 3-5 clinicians | 45-min semi-structured |
| Card Sort (30 questions) | `ux-research/card-sort-checkin-questions.md` | 8 moms | Open sort + frequency ratings |
| Competitive Audit | `ux-research/competitive-audit.md` | 14 apps | Heuristic eval + feature matrix |
| Diary Study Template | `ux-research/diary-study.md` | 5 moms | 7-day longitudinal |
| Escalation Preference Test | `ux-research/escalation-preference-test.md` | 10 moms | 4-variant A/B test |

### 3. Design System & Prototypes
| Asset | Location | Status |
|-------|----------|--------|
| Design System (tokens, components) | `ux-design-system/design-system.md` | Complete |
| Figma File Structure | `ux-design-system/figma-file-structure.md` | Complete |
| Wireframes (all key screens) | `ux-wireframes/wireframes.md` | Complete |
| Low-Fi Prototype Spec | `ux-prototypes/low-fi-prototypes.md` | Complete |
| Figma Prototype Build Spec | `ux-prototypes/figma-prototype-spec.md` | Complete |
| Escalation Test Stimuli | `ux-prototypes/escalation-test-stimuli.md` | Complete |
| Maze Programming Spec | `ux-prototypes/maze-programming-spec.md` | Complete |

### 4. Compliance & Operations
| Document | Location | Purpose |
|----------|----------|---------|
| IRB Protocol | `ux-research/irb-protocol.md` | Expedited submission ready |
| Recruitment Materials | `ux-research/recruitment-materials.md` | Flyers, emails, screening, tracking |
| Card Sort Setup | `ux-research/card-sort-setup.md` | OptimalSort/Maze configuration |
| Testing Plan | `ux-testing/testing-plan.md` | 5-phase strategy, pilot design, success criteria |

---

## Phase 1 Execution Plan (Post-IRB)

### Week 1: Launch & Recruit
- [ ] IRB approval received
- [ ] Deploy recruitment flyers (hospital, LLL, PSI, social)
- [ ] Send partner outreach emails
- [ ] Begin phone screening (target: 15 eligible → 8-10 scheduled)
- [ ] Schedule clinician interviews (3-5)

### Week 2: Interviews & Card Sort
- [ ] Conduct 8-10 mother interviews (60 min each)
- [ ] Conduct 3-5 clinician interviews (45 min each)
- [ ] Launch card sort to interview completers + 2 social recruits
- [ ] Begin low-fi prototype build in Figma (using design system)

### Week 3: Escalation Test + Prototype Pilot
- [ ] Build 4 escalation variants in Figma (mobile + desktop)
- [ ] Program Maze study, internal pilot (2 team members)
- [ ] Launch escalation preference test (target 10 completions in 48hr)
- [ ] Complete low-fi prototype (onboarding, check-in, escalation flows)
- [ ] Internal pilot + accessibility audit

### Week 4: Low-Fi Usability Testing
- [ ] Recruit 20 moms (5 per persona) for usability
- [ ] Run 45-min remote sessions (Zoom + Figma prototype)
- [ ] Concurrent accessibility audit (VoiceOver, keyboard, contrast)
- [ ] Begin analysis

---

## Analysis Framework (Week 4-5)

### Qualitative Synthesis (Dovetail)
1. **Affinity Mapping** — Interview transcripts + open-text responses
2. **Theme Extraction** — Pain points, trust signals, language preferences
3. **Persona Validation** — Map findings to 4 personas, refine
4. **Escalation Tone Principles** — From preference test + interview probes

### Quantitative Synthesis
1. **Card Sort** — Similarity matrix → question families → frequency-ranked list
2. **Escalation Preference** — Reaction scores, forced choice, element ratings
3. **Competitive Audit** — Heuristic scores, feature gaps, review sentiment

### Integrated Deliverables
| Output | Format | Audience |
|--------|--------|----------|
| Question Framework by Profile | Spreadsheet + Figma annotations | Design, Engineering |
| Escalation Tone Design Principles | 1-pager + component specs | Design, Product |
| Provider Matching Criteria Matrix | Table + user quotes | Product, Partnerships |
| Clinician Dashboard Requirements | User stories + wireframes | Engineering, Clinical |
| Updated Personas | PDF + Dovetail insights | All teams |
| Phase 1 Report | PDF + presentation | CEO, CTO, CMO |

---

## Key Decisions Needed from Research

| Decision | Research Input | Owner |
|----------|----------------|-------|
| Daily check-in question set per profile | Card sort + interview sorting | UX Designer |
| Escalation tone (Variant B vs C vs hybrid) | Preference test + moderated probes | UX Designer |
| Escalation thresholds (sleep days, PHQ-2 cutoffs) | Clinician interviews + safety review | Clinical Advisor + UX |
| Provider matching filters (priority order) | Interview + card sort "warmth" signals | Product + UX |
| Clinician dashboard columns/actions | Clinician interviews + workflow mapping | CTO + UX |
| Onboarding length vs. personalization tradeoff | Interview friction points + completion data | UX Designer |
| Crisis resource prominence | Safety review + user testing | Clinical Advisor + UX |

---

## Risk Mitigation (Active)

| Risk | Mitigation | Status |
|------|------------|--------|
| Slow recruitment | Multi-channel (hospital, LLL, PSI, social, snowball); flexible scheduling | Prepared |
| High PHQ-2 at screening | Safety protocol: resources + warm handoff; don't exclude, flag for interviewer | Protocol ready |
| Clinician no-shows | $200/CME; 45 min max; evening/weekend slots | Outreque drafted |
| Card sort low completion | $25 incentive; 1-week window; reminders; mobile-optimized | OptimalSort configured |
| Maze panel quality | Direct links from interview completers (known eligible); screener questions | Links ready |
| Safety event during interview | QPR-trained interviewer; clinical backup on call; 988 + 911 protocol | Interviewer briefed |
| IRB delays | Expedited category 7; minimal risk; vulnerable pop protections documented | Submitted |

---

## Budget Tracking (Phase 1)

| Category | Budgeted | Notes |
|----------|----------|-------|
| Mother incentives (10 × $75) | $750 | Interviews |
| Card sort incentives (8 × $25) | $200 | OptimalSort |
| Clinician incentives (4 × $200) | $800 | $200 or CME |
| Escalation test incentives | $500 | 10 × $25 + 5 × $50 moderated |
| Usability incentives (20 × $100) | $2,000 | Phase 2 |
| Tools (Dovetail, Maze, OptimalSort, Zoom, DocuSign) | $1,200 | Monthly |
| Recruitment (ads, partner fees) | $1,500 | Meta, Google, partner honoraria |
| Researcher time (0.5 FTE × 4 weeks) | $8,000 | |
| **Phase 1 Total** | **~$14,950** | |

---

## Communication Plan (CEO Updates)

| Cadence | Format | Content |
|---------|--------|---------|
| Weekly (Mon) | Slack + 1-pager | Recruitment pipeline, interview completions, blockers |
| Bi-weekly | 15-min sync | Key findings, decision points, prototype progress |
| Phase Gate (Week 4) | 30-min presentation | Phase 1 report, go/no-go for Phase 2, design decisions |

---

## Next Phase Preview (Phase 2: Weeks 5-6)

| Activity | Dependency |
|----------|------------|
| High-fi prototype build (React Native/Expo) | Phase 1 findings incorporated |
| High-fi usability (20 moms, 60 min) | Prototype ready + recruited |
| Clinician dashboard test (3 clinicians) | Dashboard wireframes validated |
| Pilot build (production quality) | High-fi validated + safety infrastructure |

---

## Appendix: File Inventory

```
ux-research/
├── research-plan.md
├── personas.md
├── interview-guide-moms.md
├── interview-guide-clinicians.md
├── card-sort-checkin-questions.md
├── card-sort-setup.md
├── competitive-audit.md
├── diary-study.md
├── escalation-preference-test.md
├── irb-protocol.md
├── recruitment-materials.md
└── phase1-execution-summary.md (this file)

ux-design-system/
├── design-system.md
└── figma-file-structure.md

ux-wireframes/
├── journey-maps.md
└── wireframes.md

ux-prototypes/
├── low-fi-prototypes.md
├── figma-prototype-spec.md
├── escalation-test-stimuli.md
└── maze-programming-spec.md

ux-testing/
└── testing-plan.md
```

---

**Prepared by**: UX Designer (4bfd0bbd-31e4-4626-bd15-0c1230afe8d0)
**Date**: [Current Date]
**Status**: Awaiting IRB approval to begin execution