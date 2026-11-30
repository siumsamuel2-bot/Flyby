import { describe, expect, it } from 'vitest';
import {
  PUBLIC_QUIZ_QUESTIONS,
  QUIZ_DISCLAIMER,
  scoreQuiz,
  validateQuizAnswers,
} from './public-quiz.js';

describe('public quiz content', () => {
  it('has 14 questions with unique ids', () => {
    expect(PUBLIC_QUIZ_QUESTIONS).toHaveLength(14);
    const ids = new Set(PUBLIC_QUIZ_QUESTIONS.map((q) => q.id));
    expect(ids.size).toBe(14);
  });

  it('marks q10 as the safety question', () => {
    const safety = PUBLIC_QUIZ_QUESTIONS.find((q) => q.safety);
    expect(safety?.id).toBe('q10');
  });
});

describe('validateQuizAnswers', () => {
  it('accepts skippable partial answers', () => {
    const result = validateQuizAnswers({ q1: '0_6wks', q14: 'sleep' });
    expect(result.ok).toBe(true);
    expect(result.answers).toEqual({ q1: '0_6wks', q14: 'sleep' });
  });

  it('rejects unknown question ids', () => {
    const result = validateQuizAnswers({ q99: 'yes' });
    expect(result.ok).toBe(false);
    expect(result.errors[0]).toContain('unknown question');
  });

  it('rejects invalid option values without echoing free text', () => {
    const result = validateQuizAnswers({ q14: 'not-a-real-option' });
    expect(result.ok).toBe(false);
    expect(result.errors[0]).not.toContain('not-a-real-option');
  });

  it('rejects non-object input', () => {
    expect(validateQuizAnswers('nope').ok).toBe(false);
  });
});

describe('scoreQuiz', () => {
  it('defaults to steady starter when answers are neutral', () => {
    const result = scoreQuiz({ q3: 'healing_well', q8: 'rarely', q11: 'four_plus' });
    expect(result.archetype).toBe('steady_starter');
    expect(result.adviceCards).toHaveLength(3);
    expect(result.disclaimer).toBe(QUIZ_DISCLAIMER);
  });

  it('flags safety without changing the archetype calculation', () => {
    const result = scoreQuiz({ q10: 'yes', q1: '0_6wks' });
    expect(result.safety).toBe(true);
  });

  it('selects heart heavy for persistent low mood', () => {
    const result = scoreQuiz({ q8: 'almost_always', q9: 'often', q14: 'mood' });
    expect(result.archetype).toBe('heart_heavy');
  });

  it('selects healing first for worsening pain', () => {
    const result = scoreQuiz({ q3: 'pain_worse', q2: 'c_section', q1: '0_6wks' });
    expect(result.archetype).toBe('healing_first');
  });

  it('selects sleep depleted for severe sleep disruption', () => {
    const result = scoreQuiz({ q11: 'no_sleep', q8: 'sometimes' });
    expect(result.archetype).toBe('sleep_depleted');
  });

  it('derives secondary modules from scoring', () => {
    const result = scoreQuiz({
      q11: 'broken_hourly',
      q12: 'on_my_own',
      q6: 'latch_pain',
      q7: 'most',
    });
    expect(result.archetype).toBe('feeding_explorer');
    expect(result.secondaryModules).toContain('sleep_depleted');
    expect(result.secondaryModules).toContain('mostly_on_my_own');
  });

  it('uses delivery week for the week nudge', () => {
    const result = scoreQuiz({ q1: '6_12wks' });
    expect(result.weekNudge).toContain('weeks six and twelve');
  });
});
