import type { PhaseTag, RecoveryTag } from './recovery-tags.js';

/**
 * Question bank (FIR-95). Transcribed from design/check-in/question-bank.csv.
 *
 * `redflag_report` is intentionally NOT in the rotation: red-flag symptoms are
 * surfaced through a persistent affordance (constraint C3) and must never be
 * selected by the adaptive slot algorithm.
 */

export type Domain = 'physical' | 'sleep' | 'emotional' | 'feeding' | 'connection';
export type QuestionDomain = Domain | 'any';

export type QuestionSlot = 'slot1' | 'slot2' | 'slot3' | 'inline';

export type ResponseType =
  | 'hours_buckets'
  | 'yes_no_with_note'
  | 'epds4'
  | 'epds10'
  | 'choice3'
  | 'choice4'
  | 'scale_10'
  | 'multi_choice';

export interface QuestionUnit {
  questionId: string;
  domain: QuestionDomain;
  slot: QuestionSlot;
  basePriority: number;
  /** 'all' or the phases in which the unit is eligible. */
  phaseTags: readonly PhaseTag[] | 'all';
  requiresTagsAny: readonly RecoveryTag[];
  requiresTagsAll: readonly RecoveryTag[];
  excludeTags: readonly RecoveryTag[];
  cooldownDays: number;
  weeklyAnchor: boolean;
  /** False for safety affordances that must never enter routine rotation. */
  rotatable: boolean;
  triageSignalMapping: string;
  responseType: ResponseType;
  questionText: string;
  answerMeta: string;
  safetyNote?: string;
}

export const SLOT1_ID = 'sleep_hours_24h';
export const SLOT1_SECONDARY_ID = 'sleep_clear_head';
export const SLOT2_ID = 'mood_laugh';
export const SLOT2_SECONDARY_ID = 'mood_anxious';

export const WEEKLY_DEEP_ID = 'weekly_epds_deep';
export const RED_FLAG_ID = 'redflag_report';

export const QUESTION_BANK: readonly QuestionUnit[] = [
  {
    questionId: 'sleep_hours_24h',
    domain: 'sleep',
    slot: 'slot1',
    basePriority: 10,
    phaseTags: 'all',
    requiresTagsAny: [],
    requiresTagsAll: [],
    excludeTags: [],
    cooldownDays: 1,
    weeklyAnchor: false,
    rotatable: true,
    triageSignalMapping: 'hours buckets -> low bucket drives sleepDisruption escalation check',
    responseType: 'hours_buckets',
    questionText:
      'About how much sleep did you get in the last 24 hours? (Naps and nights combined.)',
    answerMeta: 'buckets: 0-1 / 2-3 / 4-5 / 6-7 / 8+',
    safetyNote: 'Mandatory continuity; skipped value = null not zero for triage (constraint C5)',
  },
  {
    questionId: 'sleep_clear_head',
    domain: 'sleep',
    slot: 'slot1',
    basePriority: 7,
    phaseTags: 'all',
    requiresTagsAny: [],
    requiresTagsAll: [],
    excludeTags: [],
    cooldownDays: 1,
    weeklyAnchor: false,
    rotatable: true,
    triageSignalMapping: 'yes_no -> sleepDisruption moderate when combined with low-hours bucket',
    responseType: 'yes_no_with_note',
    questionText: 'When you could sleep did it feel like real sleep?',
    answerMeta: 'yes|somewhat|not really',
    safetyNote: 'Optional second item sharing slot-1 screen (one unit)',
  },
  {
    questionId: 'mood_laugh',
    domain: 'emotional',
    slot: 'slot2',
    basePriority: 10,
    phaseTags: 'all',
    requiresTagsAny: [],
    requiresTagsAll: [],
    excludeTags: [],
    cooldownDays: 1,
    weeklyAnchor: false,
    rotatable: true,
    triageSignalMapping: 'EPDS item -> moodScore per existing EPDS_SHORT mapping',
    responseType: 'epds4',
    questionText: 'I have been able to laugh and see the funny side of things',
    answerMeta: 'As much as ever|Less than before|Much less than before|Not at all',
    safetyNote: 'Feelings check not a test; no apology copy',
  },
  {
    questionId: 'mood_anxious',
    domain: 'emotional',
    slot: 'slot2',
    basePriority: 10,
    phaseTags: 'all',
    requiresTagsAny: [],
    requiresTagsAll: [],
    excludeTags: [],
    cooldownDays: 1,
    weeklyAnchor: false,
    rotatable: true,
    triageSignalMapping: 'EPDS item -> moodScore',
    responseType: 'epds4',
    questionText: 'I have felt anxious or worried for no good reason',
    answerMeta: 'Not at all|Sometimes|Often|Very often',
    safetyNote: 'Shares slot-2 screen with mood_laugh (one unit)',
  },
  {
    questionId: 'mood_nice_moments',
    domain: 'emotional',
    slot: 'slot3',
    basePriority: 6,
    phaseTags: ['pp_phase_month1', 'pp_phase_month2_3', 'pp_phase_month4plus'],
    requiresTagsAny: [],
    requiresTagsAll: [],
    excludeTags: [],
    cooldownDays: 3,
    weeklyAnchor: false,
    rotatable: true,
    triageSignalMapping: 'Hardly any two rotations in a row boosts emotional trend pressure',
    responseType: 'choice3',
    questionText: 'In the last few days I have had moments that felt genuinely nice',
    answerMeta: 'Most days|A few|Hardly any',
    safetyNote: 'Forward-looking phrasing never alarming',
  },
  {
    questionId: 'connection_talk',
    domain: 'connection',
    slot: 'slot3',
    basePriority: 5,
    phaseTags: ['pp_phase_month2_3', 'pp_phase_month4plus'],
    requiresTagsAny: [],
    requiresTagsAll: [],
    excludeTags: [],
    cooldownDays: 5,
    weeklyAnchor: false,
    rotatable: true,
    triageSignalMapping: 'conversational only',
    responseType: 'choice4',
    questionText: 'Who did you actually talk to yesterday - beyond baby logistics?',
    answerMeta:
      'Partner|A friend or family member|Not much of anyone|Not thinking about that today',
    safetyNote: '"Not thinking about that today" styled as valid answer',
  },
  {
    questionId: 'incision_comfort',
    domain: 'physical',
    slot: 'slot3',
    basePriority: 8,
    // Delivery-specific detail is early-phase only; month2+ physical defaults to
    // the simplified `physical_overview` (algorithm spec §4/§5, ecosystem archetype 6).
    phaseTags: ['pp_phase_week1', 'pp_phase_week2', 'pp_phase_month1'],
    requiresTagsAny: ['delivery_c_section_planned', 'delivery_c_section_emergency'],
    requiresTagsAll: [],
    excludeTags: ['delivery_vaginal'],
    cooldownDays: 2,
    weeklyAnchor: false,
    rotatable: true,
    triageSignalMapping: 'maps to physicalPain 0-10',
    responseType: 'scale_10',
    questionText: 'How is your incision feeling today?',
    answerMeta: '0 very sore - 10 fine',
    safetyNote: 'Drainage/redness/fever are red-flag symptoms via redflag_report not routine',
  },
  {
    questionId: 'perineal_comfort',
    domain: 'physical',
    slot: 'slot3',
    basePriority: 8,
    // Early-phase only, same rationale as incision_comfort.
    phaseTags: ['pp_phase_week1', 'pp_phase_week2', 'pp_phase_month1'],
    requiresTagsAny: ['delivery_vaginal'],
    requiresTagsAll: [],
    excludeTags: ['delivery_c_section_planned', 'delivery_c_section_emergency'],
    cooldownDays: 2,
    weeklyAnchor: false,
    rotatable: true,
    triageSignalMapping: 'maps to physicalPain 0-10',
    responseType: 'scale_10',
    questionText: 'How is the area between your legs feeling today?',
    answerMeta: '0 very sore - 10 fine',
    safetyNote: 'Wording clarity to be tested with users',
  },
  {
    questionId: 'erc_continence',
    domain: 'physical',
    slot: 'slot3',
    basePriority: 9,
    phaseTags: ['pp_phase_week1', 'pp_phase_week2', 'pp_phase_month1'],
    requiresTagsAny: ['comp_perineal_tear_3_4'],
    requiresTagsAll: [],
    excludeTags: [],
    cooldownDays: 3,
    weeklyAnchor: false,
    rotatable: true,
    triageSignalMapping: 'Not really twice -> recommend in-person provider visit (ERC wording)',
    responseType: 'choice3',
    questionText:
      'With a deeper tear this can take weeks to settle. Are you able to hold in gas and stool when you need to?',
    answerMeta: 'Yes|Mostly|Not really',
    safetyNote: 'Clinically sensitive wording - requires clinician review before launch',
  },
  {
    questionId: 'bleeding_pattern',
    domain: 'physical',
    slot: 'slot3',
    basePriority: 7,
    phaseTags: ['pp_phase_week1', 'pp_phase_week2', 'pp_phase_month1'],
    requiresTagsAny: [],
    requiresTagsAll: [],
    excludeTags: [],
    cooldownDays: 4,
    weeklyAnchor: false,
    rotatable: true,
    triageSignalMapping: 'Soaking-a-pad-an-hour option routes to red-flag flow immediately',
    responseType: 'choice3',
    questionText: 'How has your bleeding been today?',
    answerMeta: 'About normal or lighter|Heavier than I expected|Soaking a pad in an hour',
    safetyNote: 'In-flow escalation option; never silently collected',
  },
  {
    questionId: 'nipple_breast_soreness',
    domain: 'feeding',
    slot: 'slot3',
    basePriority: 8,
    phaseTags: ['pp_phase_week1', 'pp_phase_week2', 'pp_phase_month1', 'pp_phase_month2_3'],
    requiresTagsAny: ['feeding_breast', 'feeding_mixed'],
    requiresTagsAll: [],
    excludeTags: ['feeding_bottle'],
    cooldownDays: 2,
    weeklyAnchor: false,
    rotatable: true,
    triageSignalMapping: 'high score 3-day trend -> soft lactation consult offer in results',
    responseType: 'scale_10',
    questionText: 'How do your nipples and breasts feel after feeds?',
    answerMeta: '0 cracked and unbearable - 10 no pain at all',
  },
  {
    questionId: 'feeding_overall',
    domain: 'feeding',
    slot: 'slot3',
    basePriority: 7,
    phaseTags: ['pp_phase_week1', 'pp_phase_week2', 'pp_phase_month1'],
    requiresTagsAny: [],
    requiresTagsAll: [],
    excludeTags: [],
    cooldownDays: 3,
    weeklyAnchor: false,
    rotatable: true,
    triageSignalMapping: 'Really hard x -> feeding-domain trend boost for next slot3 selection',
    responseType: 'choice3',
    questionText: 'How were feeds overall today?',
    answerMeta: 'Good|Mixed|Really hard',
    safetyNote: 'Neutral wording for all feeding tags',
  },
  {
    questionId: 'bottle_feeding_check',
    domain: 'feeding',
    slot: 'slot3',
    basePriority: 5,
    phaseTags: ['pp_phase_week1', 'pp_phase_week2'],
    requiresTagsAny: ['feeding_bottle', 'feeding_mixed'],
    requiresTagsAll: [],
    excludeTags: [],
    cooldownDays: 4,
    weeklyAnchor: false,
    rotatable: true,
    triageSignalMapping: 'none',
    responseType: 'choice3',
    questionText: 'How is the bottle routine (formula or pumped) going?',
    answerMeta: 'Smoothly|OK with hiccups|Not smoothly',
  },
  {
    questionId: 'bonding_warmth',
    domain: 'connection',
    slot: 'slot3',
    basePriority: 6,
    phaseTags: ['pp_phase_week2', 'pp_phase_month1', 'pp_phase_month2_3'],
    requiresTagsAny: [],
    requiresTagsAll: [],
    excludeTags: [],
    cooldownDays: 5,
    weeklyAnchor: false,
    rotatable: true,
    triageSignalMapping:
      'Numb-or-distant 2x over 7+ days -> gentle bonding-takes-time content + provider option',
    responseType: 'choice3',
    questionText: 'When you look at your baby what fits right now?',
    answerMeta: 'Warm waves|Mixed|Numb or distant for now',
    safetyNote: 'Never framed as maternal failure; normalizing copy required',
  },
  {
    questionId: 'birth_reflection',
    domain: 'connection',
    slot: 'slot3',
    basePriority: 6,
    phaseTags: ['pp_phase_week1', 'pp_phase_week2', 'pp_phase_month1'],
    requiresTagsAny: ['mh_trauma_birth', 'delivery_c_section_emergency'],
    requiresTagsAll: [],
    excludeTags: [],
    cooldownDays: 6,
    weeklyAnchor: false,
    rotatable: true,
    triageSignalMapping: 'A lot and heavy -> offer birth-debrief content + warm support referral',
    responseType: 'choice3',
    questionText: 'Has the birth been showing up in your mind this week?',
    answerMeta: "A little and it's okay|A lot and it feels heavy|Not much at all",
    safetyNote: 'Follow-off copy requires clinician review',
  },
  {
    questionId: 'energy_waves',
    domain: 'physical',
    slot: 'slot3',
    basePriority: 5,
    phaseTags: ['pp_phase_month1', 'pp_phase_month2_3', 'pp_phase_month4plus'],
    requiresTagsAny: [],
    requiresTagsAll: [],
    excludeTags: [],
    cooldownDays: 4,
    weeklyAnchor: false,
    rotatable: true,
    triageSignalMapping: 'none',
    responseType: 'choice3',
    questionText: 'Energy today?',
    answerMeta: 'Fairly normal|Up and down|Running on fumes',
  },
  {
    questionId: 'physical_overview',
    domain: 'physical',
    slot: 'slot3',
    basePriority: 4,
    phaseTags: 'all',
    requiresTagsAny: [],
    requiresTagsAll: [],
    excludeTags: [],
    cooldownDays: 3,
    weeklyAnchor: false,
    rotatable: true,
    triageSignalMapping: 'maps to physicalPain 0-10 as fallback default',
    responseType: 'scale_10',
    questionText: 'Overall - how is your body feeling today?',
    answerMeta: '0 worn out - 10 like myself',
    safetyNote: 'Default slot-3 fallback when no tag-fit candidate scores higher',
  },
  {
    questionId: 'weekly_epds_deep',
    domain: 'emotional',
    slot: 'slot3',
    basePriority: 9,
    phaseTags: 'all',
    requiresTagsAny: [],
    requiresTagsAll: [],
    excludeTags: [],
    cooldownDays: 7,
    weeklyAnchor: true,
    rotatable: true,
    triageSignalMapping:
      'full EPDS 0-30; item 10 > 0 -> crisis-path UI (clinician confirms threshold)',
    responseType: 'epds10',
    questionText:
      "Today's check-in includes a slightly deeper set of questions - about 3 minutes - for a fuller picture.",
    answerMeta: 'EPDS 10 items standard scoring',
    safetyNote: 'Days 7/14/21/28 replaces slot-3 that day; still max 3 screens',
  },
  {
    questionId: 'nicu_load',
    domain: 'connection',
    slot: 'slot3',
    basePriority: 8,
    phaseTags: ['pp_phase_week1', 'pp_phase_week2', 'pp_phase_month1'],
    requiresTagsAny: ['comp_nicu_stay'],
    requiresTagsAll: [],
    excludeTags: [],
    cooldownDays: 4,
    weeklyAnchor: false,
    rotatable: true,
    triageSignalMapping: 'Really rough -> peer support + warm referral offer',
    responseType: 'choice3',
    questionText: 'How is today going - at the NICU or since coming home?',
    answerMeta: 'Steady|Heavy|Really rough',
  },
  {
    questionId: 'support_help_check',
    domain: 'connection',
    slot: 'slot3',
    basePriority: 4,
    phaseTags: ['pp_phase_month2_3', 'pp_phase_month4plus'],
    requiresTagsAny: [],
    requiresTagsAll: [],
    excludeTags: [],
    cooldownDays: 7,
    weeklyAnchor: false,
    rotatable: true,
    triageSignalMapping: 'drives practical-support content only',
    responseType: 'choice3',
    questionText: 'How much hands-on help do you have today?',
    answerMeta: 'Good amount|A little|None today',
    safetyNote: 'Help absence is normal not a red flag',
  },
];

/** Persistent red-flag affordance. Never part of the adaptive rotation (C3). */
export const RED_FLAG_QUESTION: QuestionUnit = {
  questionId: RED_FLAG_ID,
  domain: 'any',
  slot: 'inline',
  basePriority: 99,
  phaseTags: 'all',
  requiresTagsAny: [],
  requiresTagsAll: [],
  excludeTags: [],
  cooldownDays: 0,
  weeklyAnchor: false,
  rotatable: false,
  triageSignalMapping:
    'any selection -> bypass routine -> emergency guidance screen -> triage severity critical',
  responseType: 'multi_choice',
  questionText: 'Something new or worrying? Report it here.',
  answerMeta:
    'fever 38.0C+|soaking a pad in an hour or clots bigger than a plum|bleed that smells foul|severe headache or vision changes|chest pain or one-sided calf swelling|thoughts of harming yourself or your baby',
  safetyNote: 'Persistent footer affordance on every check-in screen; never in rotation (C3)',
};

const BANK_BY_ID = new Map(QUESTION_BANK.map((q) => [q.questionId, q]));

export function getQuestionById(questionId: string): QuestionUnit | undefined {
  if (questionId === RED_FLAG_ID) return RED_FLAG_QUESTION;
  return BANK_BY_ID.get(questionId);
}
