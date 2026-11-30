import {
  type Domain,
  QUESTION_BANK,
  type QuestionUnit,
  SLOT1_ID,
  SLOT1_SECONDARY_ID,
  SLOT2_ID,
  SLOT2_SECONDARY_ID,
  WEEKLY_DEEP_ID,
  getQuestionById,
} from './question-bank.js';
import type { PhaseTag, TagSet } from './recovery-tags.js';

/**
 * Dynamic check-in question selection (FIR-95).
 *
 * 3-slot structure: fixed sleep (slot 1) + fixed EPDS-2 mood (slot 2) + one
 * adaptive slot (slot 3). Selection is deterministic and logged so it can be
 * audited clinically (constraint C4). Red-flag questions never enter rotation
 * (constraint C3). Skipped values resolve to null, never zero (constraint C5).
 */

export const MAX_SCREENS = 3;

/** Poorness score for a domain on a given day: 0 (fine) .. 1 (poor). null = skipped. */
export interface DomainSignalDay {
  /** ISO date (yyyy-mm-dd). */
  date: string;
  sleep?: number | null;
  emotional?: number | null;
  physical?: number | null;
  feeding?: number | null;
  connection?: number | null;
  /** Domains that produced an escalation on this day. */
  escalationDomains?: readonly Domain[];
}

export interface SelectionInput {
  tags: TagSet;
  /** Days since delivery (profile day number). */
  day: number;
  /** Past check-in signals (any order; sorted internally). */
  history?: readonly DomainSignalDay[];
  /** questionId -> ISO date the question was last asked. */
  lastAsked?: Readonly<Record<string, string>>;
  /** Current date used for cooldown math (ISO). Defaults to none => always urgent. */
  today?: string;
}

export interface ScoredCandidate {
  questionId: string;
  score: number;
  breakdown: {
    basePriority: number;
    trendPressure: number;
    rotationUrgency: number;
    weeklyAnchor: number;
  };
}

export interface SelectionAudit {
  day: number;
  phase: PhaseTag;
  tagSetVersion: string;
  selectedSlotIds: readonly [string, string, string];
  scores: readonly ScoredCandidate[];
  winner: string;
  reason: string;
}

export interface CheckInSlot {
  slot: 'sleep' | 'emotional' | 'adaptive';
  primary: QuestionUnit;
  secondary?: QuestionUnit;
  score?: number;
}

export interface CheckInSelection {
  slots: readonly CheckInSlot[];
  maxScreens: number;
  audit: SelectionAudit;
}

const DOMAIN_KEYS: readonly Domain[] = ['sleep', 'emotional', 'physical', 'feeding', 'connection'];

const POOR_THRESHOLD = 0.5;
const TREND_PRESSURE_CAP = 2;

function toUtcDay(value: string): number {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (match) {
    return (
      Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])) / (24 * 60 * 60 * 1000)
    );
  }
  const d = new Date(value);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) / (24 * 60 * 60 * 1000);
}

function phaseMatches(unit: QuestionUnit, phase: PhaseTag): boolean {
  return unit.phaseTags === 'all' || unit.phaseTags.includes(phase);
}

function triggersMatch(unit: QuestionUnit, tags: TagSet): boolean {
  const has = (tag: string) => tags.tags.includes(tag as never);
  if (unit.requiresTagsAll.length > 0 && !unit.requiresTagsAll.every(has)) return false;
  if (unit.requiresTagsAny.length > 0 && !unit.requiresTagsAny.some(has)) return false;
  if (unit.excludeTags.some(has)) return false;
  return true;
}

interface DomainObservation {
  day: number;
  value: number;
  escalation: boolean;
}

function observationsForDomain(
  history: readonly DomainSignalDay[],
  domain: Domain
): DomainObservation[] {
  const observations: DomainObservation[] = [];
  for (const entry of history) {
    const value = entry[domain];
    if (value === undefined || value === null) continue;
    observations.push({
      day: toUtcDay(entry.date),
      value,
      escalation: (entry.escalationDomains ?? []).includes(domain),
    });
  }
  return observations.sort((a, b) => b.day - a.day);
}

/** Trend pressure 0..2 for a domain, as defined in the FIR-95 spec. */
export function trendPressure(
  domain: Domain,
  history: readonly DomainSignalDay[],
  tags: TagSet,
  today?: string
): number {
  const baseline = domain === 'emotional' && hasMoodPrior(tags) ? 0.5 : 0;
  const observations = observationsForDomain(history, domain);
  if (observations.length === 0) {
    return Math.min(TREND_PRESSURE_CAP, baseline);
  }

  let pressure = 0;
  const [latest, previous] = observations;

  // Severity stepped up above the poor threshold.
  if (latest.value > POOR_THRESHOLD) {
    pressure += 1;
  }

  // 2+ consecutive poor values (adjacent calendar days) add another point.
  if (
    observations.length >= 2 &&
    latest.value >= POOR_THRESHOLD &&
    previous.value >= POOR_THRESHOLD &&
    latest.day - previous.day === 1
  ) {
    pressure += 1;
  }

  // An escalation created from this domain within the last 3 days.
  const reference = today ? toUtcDay(today) : latest.day;
  if (observations.some((o) => o.escalation && reference - o.day >= 0 && reference - o.day < 3)) {
    pressure += 1;
  }

  return Math.min(TREND_PRESSURE_CAP, pressure + baseline);
}

function hasMoodPrior(tags: TagSet): boolean {
  return tags.tags.includes('mh_ppd_prior') || tags.tags.includes('mh_anxiety_prior');
}

function rotationUrgency(unit: QuestionUnit, input: SelectionInput): number {
  const lastAsked = input.lastAsked?.[unit.questionId];
  if (!lastAsked || !input.today) return 1;
  const elapsed = toUtcDay(input.today) - toUtcDay(lastAsked);
  if (elapsed <= 0) return 0;
  const cooldown = unit.cooldownDays > 0 ? unit.cooldownDays : 1;
  return Math.max(0, Math.min(1, elapsed / cooldown));
}

function cooldownClear(unit: QuestionUnit, input: SelectionInput): boolean {
  const lastAsked = input.lastAsked?.[unit.questionId];
  if (!lastAsked || !input.today) return true;
  if (unit.cooldownDays <= 0) return true;
  return toUtcDay(input.today) - toUtcDay(lastAsked) >= unit.cooldownDays;
}

function scoreCandidate(unit: QuestionUnit, input: SelectionInput): ScoredCandidate {
  const pressure =
    unit.domain === 'any'
      ? 0
      : trendPressure(unit.domain as Domain, input.history ?? [], input.tags, input.today);
  const urgency = rotationUrgency(unit, input);
  const weekly = unit.weeklyAnchor ? 1 : 0;
  const score = unit.basePriority + 2 * pressure + 0.5 * urgency + weekly;
  return {
    questionId: unit.questionId,
    score,
    breakdown: {
      basePriority: unit.basePriority,
      trendPressure: pressure,
      rotationUrgency: urgency,
      weeklyAnchor: weekly,
    },
  };
}

function isWeeklyAnchorDay(day: number): boolean {
  return day > 0 && day % 7 === 0;
}

function fallbackUnitId(phase: PhaseTag, tags: TagSet): string {
  switch (phase) {
    case 'pp_phase_week1':
    case 'pp_phase_week2':
      return 'physical_overview';
    case 'pp_phase_month1':
      return tags.tags.some((t) => typeof t === 'string' && t.startsWith('feeding_'))
        ? 'feeding_overall'
        : 'physical_overview';
    case 'pp_phase_month2_3':
      return 'bonding_warmth';
    default:
      return 'connection_talk';
  }
}

/**
 * Select the slot-3 adaptive unit. Pure and deterministic: ties break on the
 * lexicographically lower questionId.
 */
export function selectAdaptiveSlot(input: SelectionInput): {
  unit: QuestionUnit;
  scored: ScoredCandidate[];
  reason: string;
} {
  const { tags, day } = input;

  if (isWeeklyAnchorDay(day)) {
    const weekly = getQuestionById(WEEKLY_DEEP_ID);
    if (weekly && cooldownClear(weekly, input)) {
      return {
        unit: weekly,
        scored: [{ ...scoreCandidate(weekly, input) }],
        reason: 'weekly_anchor_day',
      };
    }
  }

  const candidates = QUESTION_BANK.filter(
    (q) =>
      q.slot === 'slot3' &&
      q.rotatable &&
      q.questionId !== WEEKLY_DEEP_ID &&
      phaseMatches(q, tags.phase) &&
      triggersMatch(q, tags) &&
      cooldownClear(q, input)
  ).map((q) => scoreCandidate(q, input));

  candidates.sort((a, b) => b.score - a.score || a.questionId.localeCompare(b.questionId));

  if (candidates.length === 0) {
    const fallback = getQuestionById(fallbackUnitId(tags.phase, tags));
    if (!fallback) throw new Error('question bank missing phase fallback unit');
    return { unit: fallback, scored: [], reason: 'empty_candidates_fallback' };
  }

  const winner = candidates[0];
  const unit = getQuestionById(winner.questionId);
  if (!unit) throw new Error(`question bank missing unit ${winner.questionId}`);
  return { unit, scored: candidates, reason: 'highest_score' };
}

/** Full 3-slot selection for one check-in, with a clinical audit record. */
export function selectCheckIn(input: SelectionInput): CheckInSelection {
  const { tags, day } = input;

  const slot1 = getQuestionById(SLOT1_ID);
  const slot1b = getQuestionById(SLOT1_SECONDARY_ID);
  const slot2 = getQuestionById(SLOT2_ID);
  const slot2b = getQuestionById(SLOT2_SECONDARY_ID);
  if (!slot1 || !slot2) throw new Error('question bank missing fixed slot units');

  const { unit: adaptive, scored, reason } = selectAdaptiveSlot(input);

  const slots: CheckInSlot[] = [
    { slot: 'sleep', primary: slot1, secondary: slot1b },
    { slot: 'emotional', primary: slot2, secondary: slot2b },
    { slot: 'adaptive', primary: adaptive, score: scored[0]?.score },
  ];

  return {
    slots,
    maxScreens: MAX_SCREENS,
    audit: {
      day,
      phase: tags.phase,
      tagSetVersion: tags.version,
      selectedSlotIds: [slot1.questionId, slot2.questionId, adaptive.questionId],
      scores: scored,
      winner: adaptive.questionId,
      reason,
    },
  };
}

// ---------------------------------------------------------------------------
// Skip semantics (constraint C5): a skipped unit yields null, never zero.
// ---------------------------------------------------------------------------

export interface TriageAnswer {
  domain: Domain;
  answered: boolean;
  value: number | boolean | null;
}

export interface TriageSignals {
  sleepDisruption: number | null;
  moodScore: number | null;
  physicalPain: number | null;
  feedingIssueFlag: boolean | null;
  /** True when any routine unit was skipped this check-in. */
  partial: boolean;
  /** Domains that were skipped this check-in. */
  skippedDomains: readonly Domain[];
}

function answerFor(answers: readonly TriageAnswer[], domain: Domain): TriageAnswer | undefined {
  return answers.find((a) => a.domain === domain);
}

/**
 * Map answered/skipped units onto triage inputs. A skipped domain resolves to
 * null (absent) so triage never treats a skip as a healthy zero.
 */
export function buildTriageSignals(answers: readonly TriageAnswer[]): TriageSignals {
  const skippedDomains: Domain[] = [];
  const numeric = (domain: Domain): number | null => {
    const answer = answerFor(answers, domain);
    if (!answer || !answer.answered || answer.value === null || answer.value === undefined) {
      if (domain !== 'connection') skippedDomains.push(domain);
      return null;
    }
    return typeof answer.value === 'number' ? answer.value : null;
  };

  const feedAnswer = answerFor(answers, 'feeding');
  const feedingIssueFlag =
    feedAnswer?.answered && typeof feedAnswer.value === 'boolean' ? feedAnswer.value : null;

  return {
    sleepDisruption: numeric('sleep'),
    moodScore: numeric('emotional'),
    physicalPain: numeric('physical'),
    feedingIssueFlag,
    partial: skippedDomains.length > 0,
    skippedDomains,
  };
}

export { DOMAIN_KEYS, POOR_THRESHOLD, isWeeklyAnchorDay };
