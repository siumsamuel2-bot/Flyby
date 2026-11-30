import { describe, expect, it } from 'vitest';
import {
  type RecoveryProfileInput,
  TAG_SET_VERSION,
  daysBetween,
  deriveTags,
  phaseForDay,
  tagSetHas,
} from './recovery-tags.js';

const baseProfile = (overrides: Partial<RecoveryProfileInput> = {}): RecoveryProfileInput => ({
  deliveryType: 'VAGINAL',
  feedingMethod: 'BREASTFEEDING',
  deliveryDate: '2024-01-01',
  mentalHealthBaseline: {},
  complications: [],
  ...overrides,
});

describe('deriveTags', () => {
  it('derives an uncomplicated vaginal profile with no disclosures', () => {
    const tags = deriveTags(baseProfile(), '2024-01-03');

    expect(tags.delivery).toBe('delivery_vaginal');
    expect(tags.feeding).toBe('feeding_breast');
    expect(tags.mentalHealth).toEqual(['mh_none_reported']);
    expect(tags.complications).toEqual([]);
    expect(tags.phase).toBe('pp_phase_week1');
    expect(tags.daysSinceDelivery).toBe(2);
    expect(tags.version).toBe(TAG_SET_VERSION);
  });

  it('maps every feeding enum to a feeding tag', () => {
    expect(deriveTags(baseProfile({ feedingMethod: 'BREASTFEEDING' })).feeding).toBe(
      'feeding_breast'
    );
    expect(deriveTags(baseProfile({ feedingMethod: 'FORMULA' })).feeding).toBe('feeding_bottle');
    expect(deriveTags(baseProfile({ feedingMethod: 'PUMPING' })).feeding).toBe('feeding_bottle');
    expect(deriveTags(baseProfile({ feedingMethod: 'COMBO' })).feeding).toBe('feeding_mixed');
  });

  it('distinguishes planned vs emergency cesarean', () => {
    expect(deriveTags(baseProfile({ deliveryType: 'C_SECTION' })).delivery).toBe(
      'delivery_c_section_planned'
    );
    expect(
      deriveTags(baseProfile({ deliveryType: 'C_SECTION', emergencyCesarean: true })).delivery
    ).toBe('delivery_c_section_emergency');
    expect(
      deriveTags(baseProfile({ deliveryType: 'C_SECTION', complications: ['emergency_c_section'] }))
        .delivery
    ).toBe('delivery_c_section_emergency');
  });

  it('treats VBAC and vaginal as delivery_vaginal', () => {
    expect(deriveTags(baseProfile({ deliveryType: 'VBAC' })).delivery).toBe('delivery_vaginal');
  });

  it('derives mental-health history tags including high baseline anxiety', () => {
    const tags = deriveTags(
      baseProfile({
        mentalHealthBaseline: { ppdPrior: true, depressionPrior: true, gad2Score: 3 },
      })
    );
    expect(tags.mentalHealth).toContain('mh_ppd_prior');
    expect(tags.mentalHealth).toContain('mh_depression_prior');
    expect(tags.mentalHealth).toContain('mh_anxiety_prior');
    expect(tags.mentalHealth).not.toContain('mh_none_reported');
  });

  it('flags birth trauma from a low birth-experience rating', () => {
    const tags = deriveTags(baseProfile({ mentalHealthBaseline: { birthExperience: 2 } }));
    expect(tags.mentalHealth).toContain('mh_trauma_birth');
  });

  it('flags birth trauma for emergency cesarean with a negative rating', () => {
    const tags = deriveTags(
      baseProfile({
        deliveryType: 'C_SECTION',
        emergencyCesarean: true,
        mentalHealthBaseline: { birthExperience: 4 },
      })
    );
    expect(tags.mentalHealth).toContain('mh_trauma_birth');
  });

  it('maps each complication string, with unknown strings collapsing to comp_other', () => {
    const tags = deriveTags(
      baseProfile({
        complications: [
          'hemorrhage',
          'preeclampsia',
          'nicu',
          'incision_infection',
          'perineal_tear_3_4',
          'something_unusual',
        ],
      })
    );
    for (const expected of [
      'comp_postpartum_hemorrhage',
      'comp_preeclampsia',
      'comp_nicu_stay',
      'comp_incision_infection',
      'comp_perineal_tear_3_4',
      'comp_other',
    ]) {
      expect(tagSetHas(tags, expected)).toBe(true);
    }
  });

  it('is deterministic across repeated calls', () => {
    const profile = baseProfile();
    expect(deriveTags(profile, '2024-02-15')).toEqual(deriveTags(profile, '2024-02-15'));
  });
});

describe('phaseForDay', () => {
  it('covers each phase boundary day', () => {
    expect(phaseForDay(0)).toBe('pp_phase_week1');
    expect(phaseForDay(7)).toBe('pp_phase_week1');
    expect(phaseForDay(8)).toBe('pp_phase_week2');
    expect(phaseForDay(14)).toBe('pp_phase_week2');
    expect(phaseForDay(15)).toBe('pp_phase_month1');
    expect(phaseForDay(30)).toBe('pp_phase_month1');
    expect(phaseForDay(31)).toBe('pp_phase_month2_3');
    expect(phaseForDay(90)).toBe('pp_phase_month2_3');
    expect(phaseForDay(91)).toBe('pp_phase_month4plus');
  });

  it('clamps future delivery dates to week1', () => {
    expect(phaseForDay(-5)).toBe('pp_phase_week1');
  });
});

describe('daysBetween', () => {
  it('computes whole-day differences without timezone drift', () => {
    expect(daysBetween('2024-01-01', '2024-01-08')).toBe(7);
    expect(daysBetween(new Date('2024-03-01T23:59:00Z'), '2024-03-02')).toBe(1);
    expect(daysBetween('2024-01-10', '2024-01-01')).toBe(-9);
  });
});
