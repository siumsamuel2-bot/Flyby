/**
 * Recovery profile tagging schema (FIR-95).
 *
 * Single source of truth for the machine-readable tags that drive every
 * personalized behavior in Firstweeks (adaptive check-in questions, copy tone,
 * educational content, escalation sensitivity).
 *
 * Tags are computed server-side and never rendered verbatim in the UI.
 * `deriveTags` is a pure function: same inputs + same day => same TagSet.
 */

export type DeliveryTag =
  | 'delivery_vaginal'
  | 'delivery_c_section_planned'
  | 'delivery_c_section_emergency';

export type FeedingTag = 'feeding_breast' | 'feeding_bottle' | 'feeding_mixed';

export type MentalHealthTag =
  | 'mh_ppd_prior'
  | 'mh_depression_prior'
  | 'mh_anxiety_prior'
  | 'mh_trauma_birth'
  | 'mh_none_reported';

export type ComplicationTag =
  | 'comp_postpartum_hemorrhage'
  | 'comp_preeclampsia'
  | 'comp_nicu_stay'
  | 'comp_incision_infection'
  | 'comp_perineal_tear_3_4'
  | 'comp_other';

export type PhaseTag =
  | 'pp_phase_week1'
  | 'pp_phase_week2'
  | 'pp_phase_month1'
  | 'pp_phase_month2_3'
  | 'pp_phase_month4plus';

export type RecoveryTag = DeliveryTag | FeedingTag | MentalHealthTag | ComplicationTag | PhaseTag;

export const TAG_SET_VERSION = 'fir-95.v1';

/**
 * Mental-health baseline as collected at onboarding. The detailed prior-* fields
 * are the FIR-95 additions; phq2/gad2 are kept so existing onboarding payloads
 * still derive meaningful tags.
 */
export interface MentalHealthBaseline {
  ppdPrior?: boolean;
  depressionPrior?: boolean;
  anxietyPrior?: boolean;
  /** "How did your birth feel overall?" 0 (very negative) .. 10 (very positive) */
  birthExperience?: number;
  /** Daily help hours available (media tone only) */
  supportHours?: number;
  phq2Score?: number;
  gad2Score?: number;
  [key: string]: unknown;
}

export interface RecoveryProfileInput {
  deliveryType: string;
  feedingMethod: string;
  deliveryDate: string | Date;
  mentalHealthBaseline?: MentalHealthBaseline | null;
  complications?: readonly string[] | null;
  /**
   * True when the cesarean was unplanned/emergency. Not representable in the
   * current DeliveryType enum, so it is derived from onboarding/complications.
   */
  emergencyCesarean?: boolean;
}

export interface TagSet {
  delivery: DeliveryTag;
  feeding: FeedingTag;
  mentalHealth: readonly MentalHealthTag[];
  complications: readonly ComplicationTag[];
  phase: PhaseTag;
  daysSinceDelivery: number;
  version: string;
  /** Flattened membership list: every active tag. */
  tags: readonly RecoveryTag[];
}

const DAY_MS = 24 * 60 * 60 * 1000;

function toUtcDayNumber(value: string | Date): number {
  if (value instanceof Date) {
    return Math.floor(
      Date.UTC(value.getUTCFullYear(), value.getUTCMonth(), value.getUTCDate()) / DAY_MS
    );
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (match) {
    return Math.floor(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])) / DAY_MS);
  }
  const parsed = new Date(value);
  return Math.floor(
    Date.UTC(parsed.getUTCFullYear(), parsed.getUTCMonth(), parsed.getUTCDate()) / DAY_MS
  );
}

/** Whole days from `from` to `to`. Negative when `to` precedes `from`. */
export function daysBetween(from: string | Date, to: string | Date): number {
  return toUtcDayNumber(to) - toUtcDayNumber(from);
}

/** Time-phase tag for a postpartum day number (day 0 = delivery day). */
export function phaseForDay(daysSinceDelivery: number): PhaseTag {
  const day = Math.max(0, daysSinceDelivery);
  if (day <= 7) return 'pp_phase_week1';
  if (day <= 14) return 'pp_phase_week2';
  if (day <= 30) return 'pp_phase_month1';
  if (day <= 90) return 'pp_phase_month2_3';
  return 'pp_phase_month4plus';
}

function deriveDeliveryTag(
  deliveryType: string,
  emergencyCesarean: boolean,
  complications: readonly string[]
): DeliveryTag {
  const normalized = deliveryType.toUpperCase();
  if (normalized === 'C_SECTION') {
    const emergency =
      emergencyCesarean ||
      complications.some((c) => /emergency|unplanned|trauma/i.test(c)) ||
      false;
    return emergency ? 'delivery_c_section_emergency' : 'delivery_c_section_planned';
  }
  return 'delivery_vaginal';
}

function deriveFeedingTag(feedingMethod: string): FeedingTag {
  switch (feedingMethod.toUpperCase()) {
    case 'BREASTFEEDING':
      return 'feeding_breast';
    case 'FORMULA':
    case 'PUMPING':
      return 'feeding_bottle';
    case 'COMBO':
      return 'feeding_mixed';
    default:
      return 'feeding_mixed';
  }
}

function deriveComplications(complications: readonly string[]): ComplicationTag[] {
  const tags = new Set<ComplicationTag>();
  let sawUnknown = false;

  for (const raw of complications) {
    const value = raw.trim().toLowerCase();
    if (!value) continue;
    if (value.includes('hemorrhage')) {
      tags.add('comp_postpartum_hemorrhage');
    } else if (value.includes('preeclampsia') || value.includes('pre-eclampsia')) {
      tags.add('comp_preeclampsia');
    } else if (value.includes('nicu')) {
      tags.add('comp_nicu_stay');
    } else if (value.includes('incision') && value.includes('infection')) {
      tags.add('comp_incision_infection');
    } else if (
      value.includes('perineal') ||
      value.includes('tear_3_4') ||
      value.includes('3rd_degree') ||
      value.includes('4th_degree')
    ) {
      tags.add('comp_perineal_tear_3_4');
    } else {
      sawUnknown = true;
    }
  }

  if (sawUnknown) tags.add('comp_other');
  return [...tags];
}

function deriveMentalHealth(
  baseline: MentalHealthBaseline | null | undefined,
  delivery: DeliveryTag
): MentalHealthTag[] {
  const tags: MentalHealthTag[] = [];
  const b = baseline ?? {};

  if (b.ppdPrior === true) tags.push('mh_ppd_prior');
  if (b.depressionPrior === true) tags.push('mh_depression_prior');

  const highBaselineAnxiety = typeof b.gad2Score === 'number' && b.gad2Score >= 3;
  if (b.anxietyPrior === true || highBaselineAnxiety) tags.push('mh_anxiety_prior');

  const birthExperience = typeof b.birthExperience === 'number' ? b.birthExperience : undefined;
  const negativeBirth =
    birthExperience !== undefined &&
    (birthExperience <= 3 || (birthExperience <= 4 && delivery === 'delivery_c_section_emergency'));
  if (negativeBirth) tags.push('mh_trauma_birth');

  if (tags.length === 0) tags.push('mh_none_reported');
  return tags;
}

/** Pure derivation of the full TagSet for a profile on a given day. */
export function deriveTags(
  profile: RecoveryProfileInput,
  today: string | Date = new Date()
): TagSet {
  const complications = deriveComplications(profile.complications ?? []);
  const delivery = deriveDeliveryTag(
    profile.deliveryType,
    profile.emergencyCesarean ?? false,
    profile.complications ?? []
  );
  const feeding = deriveFeedingTag(profile.feedingMethod);
  const mentalHealth = deriveMentalHealth(profile.mentalHealthBaseline, delivery);
  const daysSinceDelivery = daysBetween(profile.deliveryDate, today);
  const phase = phaseForDay(daysSinceDelivery);

  const tags: RecoveryTag[] = [delivery, feeding, ...mentalHealth, ...complications, phase];

  return {
    delivery,
    feeding,
    mentalHealth,
    complications,
    phase,
    daysSinceDelivery,
    version: TAG_SET_VERSION,
    tags,
  };
}

/** Membership helper that works for any consumer (tags never leak to clients). */
export function tagSetHas(tags: TagSet, tag: RecoveryTag | string): boolean {
  return tags.tags.includes(tag as RecoveryTag);
}
