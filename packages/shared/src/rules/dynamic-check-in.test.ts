import { describe, expect, it } from 'vitest';
import {
  MAX_SCREENS,
  type SelectionInput,
  buildTriageSignals,
  trendPressure,
} from './dynamic-check-in.js';
import { selectAdaptiveSlot, selectCheckIn } from './dynamic-check-in.js';
import { QUESTION_BANK, RED_FLAG_ID, WEEKLY_DEEP_ID, getQuestionById } from './question-bank.js';
import { type RecoveryProfileInput, deriveTags } from './recovery-tags.js';

const TODAY = '2024-06-01';

function dateDaysBefore(days: number): string {
  const d = new Date(`${TODAY}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - days);
  return d.toISOString().slice(0, 10);
}

function tagsFor(overrides: Partial<RecoveryProfileInput>, day: number) {
  return deriveTags(
    {
      deliveryType: 'VAGINAL',
      feedingMethod: 'BREASTFEEDING',
      deliveryDate: dateDaysBefore(day),
      mentalHealthBaseline: {},
      complications: [],
      ...overrides,
    },
    TODAY
  );
}

function select(
  overrides: Partial<RecoveryProfileInput>,
  day: number,
  extra: Partial<SelectionInput> = {}
) {
  const tags = tagsFor(overrides, day);
  return selectCheckIn({ tags, day, today: TODAY, ...extra });
}

// --- 6 golden archetypes ----------------------------------------------------

describe('selectCheckIn golden archetypes', () => {
  it('1. vaginal uncomplicated, week 1', () => {
    const result = select({ feedingMethod: 'BREASTFEEDING' }, 3);
    expect(result.slots).toHaveLength(MAX_SCREENS);
    expect(result.audit.selectedSlotIds[0]).toBe('sleep_hours_24h');
    expect(result.audit.selectedSlotIds[1]).toBe('mood_laugh');
    expect(result.audit.winner).toBe('nipple_breast_soreness');
  });

  it('2. emergency cesarean + prior PPD history', () => {
    const result = select(
      {
        deliveryType: 'C_SECTION',
        emergencyCesarean: true,
        feedingMethod: 'FORMULA',
        mentalHealthBaseline: { ppdPrior: true },
      },
      3
    );
    expect(result.audit.winner).toBe('incision_comfort');
    expect(result.audit.phase).toBe('pp_phase_week1');
  });

  it('3. breastfeeding + perineal tear 3-4', () => {
    const result = select(
      { feedingMethod: 'BREASTFEEDING', complications: ['perineal_tear_3_4'] },
      3
    );
    expect(result.audit.winner).toBe('erc_continence');
  });

  it('4. bottle feeding + no disclosures', () => {
    const result = select({ feedingMethod: 'FORMULA', mentalHealthBaseline: {} }, 3);
    const selectedFeed = result.slots[2].primary;
    expect(selectedFeed.questionId).not.toBe('nipple_breast_soreness');
    expect(result.audit.winner).toBe('perineal_comfort');
  });

  it('5. NICU stay + breastfeeding', () => {
    const result = select({ feedingMethod: 'BREASTFEEDING', complications: ['nicu'] }, 3);
    expect(result.audit.winner).toBe('nicu_load');
  });

  it('6. month-2 steady state', () => {
    const result = select({ feedingMethod: 'FORMULA' }, 45);
    expect(result.audit.phase).toBe('pp_phase_month2_3');
    expect(result.audit.winner).toBe('bonding_warmth');
  });
});

// --- safety + correctness invariants ---------------------------------------

describe('selection safety invariants', () => {
  const archetypes: Array<[Partial<RecoveryProfileInput>, number]> = [
    [{}, 1],
    [{ deliveryType: 'C_SECTION', emergencyCesarean: true }, 3],
    [{ complications: ['perineal_tear_3_4'] }, 5],
    [{ feedingMethod: 'FORMULA' }, 10],
    [{ complications: ['nicu'] }, 20],
    [{ deliveryType: 'C_SECTION', feedingMethod: 'FORMULA' }, 45],
    [{}, 120],
  ];

  it('never selects the red-flag report in the adaptive slot', () => {
    for (const [overrides, day] of archetypes) {
      const result = select(overrides, day);
      for (const slot of result.slots) {
        expect(slot.primary.questionId).not.toBe(RED_FLAG_ID);
        expect(slot.primary.rotatable).toBe(true);
      }
    }
  });

  it('never yields a red-flag question because it is not rotatable', () => {
    expect(QUESTION_BANK.every((q) => q.rotatable)).toBe(true);
    expect(getQuestionById(RED_FLAG_ID)?.rotatable).toBe(false);
  });

  it('enforces a maximum of 3 screens', () => {
    for (const [overrides, day] of archetypes) {
      expect(select(overrides, day).slots).toHaveLength(MAX_SCREENS);
      expect(select(overrides, day).maxScreens).toBe(MAX_SCREENS);
    }
  });

  it('is deterministic for identical inputs', () => {
    const tags = tagsFor({}, 3);
    const a = selectCheckIn({ tags, day: 3, today: TODAY });
    const b = selectCheckIn({ tags, day: 3, today: TODAY });
    expect(a.audit.selectedSlotIds).toEqual(b.audit.selectedSlotIds);
    expect(a.audit.scores).toEqual(b.audit.scores);
  });

  it('respects cooldowns when a question was asked recently', () => {
    const base = select({ complications: ['perineal_tear_3_4'] }, 3);
    expect(base.audit.winner).toBe('erc_continence');

    const throttled = select({ complications: ['perineal_tear_3_4'] }, 3, {
      lastAsked: { erc_continence: TODAY },
    });
    expect(throttled.audit.winner).not.toBe('erc_continence');
  });

  it('returns weekly EPDS deep check on weekly anchor days', () => {
    const result = select({}, 21);
    expect(result.audit.winner).toBe(WEEKLY_DEEP_ID);
    expect(result.audit.reason).toBe('weekly_anchor_day');
  });

  it('records a clinical audit trail for every selection', () => {
    const result = select({}, 3);
    expect(result.audit.tagSetVersion).toBeTruthy();
    expect(result.audit.selectedSlotIds).toHaveLength(3);
    expect(result.audit.reason).toBeTruthy();
    expect(Array.isArray(result.audit.scores)).toBe(true);
  });
});

// --- trend pressure ---------------------------------------------------------

describe('trendPressure', () => {
  const tags = tagsFor({}, 10);

  it('adds pressure for a poor latest value plus a consecutive poor streak', () => {
    const history = [
      { date: '2024-05-31', emotional: 0.8 },
      { date: '2024-05-30', emotional: 0.8 },
    ];
    expect(trendPressure('emotional', history, tags, TODAY)).toBe(2);
  });

  it('adds a permanent 0.5 for prior mood history when no trend exists', () => {
    const withPrior = tagsFor({ mentalHealthBaseline: { ppdPrior: true } }, 10);
    expect(trendPressure('emotional', [], withPrior, TODAY)).toBe(0.5);
  });

  it('caps pressure at 2', () => {
    const history = [
      { date: '2024-05-31', emotional: 0.9, escalationDomains: ['emotional'] as const },
      { date: '2024-05-30', emotional: 0.9 },
    ];
    const withPrior = tagsFor({ mentalHealthBaseline: { ppdPrior: true } }, 10);
    expect(trendPressure('emotional', history, withPrior, TODAY)).toBeLessThanOrEqual(2);
  });

  it('rates an escalation from the last 3 days highly', () => {
    const history = [
      { date: '2024-05-31', physical: 0.1, escalationDomains: ['physical'] as const },
    ];
    expect(trendPressure('physical', history, tags, TODAY)).toBe(1);
  });
});

// --- skip semantics ---------------------------------------------------------

describe('buildTriageSignals (null-not-zero)', () => {
  it('maps a skipped domain to null, never zero', () => {
    const signals = buildTriageSignals([
      { domain: 'sleep', answered: false, value: null },
      { domain: 'emotional', answered: true, value: 4 },
    ]);
    expect(signals.sleepDisruption).toBeNull();
    expect(signals.moodScore).toBe(4);
    expect(signals.partial).toBe(true);
    expect(signals.skippedDomains).toContain('sleep');
  });

  it('treats a skipped domain as absent even if a stray value is present', () => {
    const signals = buildTriageSignals([{ domain: 'sleep', answered: false, value: 7 }]);
    expect(signals.sleepDisruption).toBeNull();
  });

  it('preserves an explicit false feeding flag (not treated as a skip)', () => {
    const signals = buildTriageSignals([
      { domain: 'sleep', answered: true, value: 2 },
      { domain: 'emotional', answered: true, value: 2 },
      { domain: 'physical', answered: true, value: 5 },
      { domain: 'feeding', answered: true, value: false },
    ]);
    expect(signals.feedingIssueFlag).toBe(false);
    expect(signals.partial).toBe(false);
    expect(signals.skippedDomains).not.toContain('feeding');
  });

  it('marks a fully answered check-in as complete', () => {
    const signals = buildTriageSignals([
      { domain: 'sleep', answered: true, value: 2 },
      { domain: 'emotional', answered: true, value: 2 },
      { domain: 'physical', answered: true, value: 8 },
    ]);
    expect(signals.partial).toBe(false);
    expect(signals.skippedDomains).toHaveLength(0);
  });
});

// --- public API surface -----------------------------------------------------

describe('selectAdaptiveSlot', () => {
  it('is exposed and returns a scored breakdown', () => {
    const tags = tagsFor({}, 3);
    const result = selectAdaptiveSlot({ tags, day: 3, today: TODAY });
    expect(result.unit.slot).toBe('slot3');
    expect(result.scored.length).toBeGreaterThan(0);
  });
});
