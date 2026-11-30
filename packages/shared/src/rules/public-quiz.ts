export type QuizAnswers = Record<string, string | undefined>;

export interface QuizOption {
  value: string;
  label: string;
}

export interface QuizQuestion {
  id: string;
  section: string;
  prompt: string;
  helper?: string;
  options: QuizOption[];
  skippable: boolean;
  safety?: boolean;
}

export const PUBLIC_QUIZ_QUESTIONS: readonly QuizQuestion[] = [
  {
    id: 'q1',
    section: 'Your recovery',
    prompt: 'How recently did you give birth?',
    options: [
      { value: '0_6wks', label: '0–6 weeks ago' },
      { value: '6_12wks', label: '6–12 weeks ago' },
      { value: '3_6mo', label: '3–6 months ago' },
      { value: '6mo_plus', label: '6+ months ago' },
      { value: 'pregnant', label: 'I am still pregnant' },
    ],
    skippable: true,
  },
  {
    id: 'q2',
    section: 'Your recovery',
    prompt: 'How did you deliver?',
    options: [
      { value: 'vaginal', label: 'Vaginal' },
      { value: 'c_section', label: 'C-section' },
      { value: 'assisted', label: 'Assisted delivery' },
      { value: 'pregnant', label: 'Still pregnant' },
    ],
    skippable: true,
  },
  {
    id: 'q3',
    section: 'Your recovery',
    prompt: 'How is your physical recovery going?',
    options: [
      { value: 'healing_well', label: 'Healing well' },
      { value: 'some_pain', label: 'Some pain daily' },
      { value: 'pain_worse', label: 'Pain getting worse' },
      { value: 'not_checked', label: "I haven't been checked yet" },
    ],
    skippable: true,
  },
  {
    id: 'q4',
    section: 'Your recovery',
    prompt: 'Any of these been hard so far?',
    options: [
      { value: 'bleeding', label: 'Bleeding' },
      { value: 'incision', label: 'Incision or stitches' },
      { value: 'bowel_bladder', label: 'Bowel or bladder' },
      { value: 'nothing_physical', label: 'Nothing physical' },
    ],
    skippable: true,
  },
  {
    id: 'q5',
    section: 'Feeding your baby',
    prompt: 'How are you feeding your baby?',
    options: [
      { value: 'breast', label: 'Breastfeeding' },
      { value: 'formula', label: 'Formula' },
      { value: 'combo', label: 'Combination' },
      { value: 'pumping', label: 'Pumping' },
      { value: 'not_sure', label: 'Not sure yet' },
    ],
    skippable: true,
  },
  {
    id: 'q6',
    section: 'Feeding your baby',
    prompt: 'How is feeding going?',
    options: [
      { value: 'smooth', label: 'Smooth' },
      { value: 'latch_pain', label: 'Cracks or latch pain' },
      { value: 'supply_worries', label: 'Supply worries' },
      { value: 'switching', label: 'Switching and unsure' },
    ],
    skippable: true,
  },
  {
    id: 'q7',
    section: 'Feeding your baby',
    prompt: 'How many feeds feel like a struggle in a typical day?',
    options: [
      { value: 'none', label: 'None' },
      { value: 'one_two', label: '1–2' },
      { value: 'most', label: 'Most' },
      { value: 'all', label: 'All' },
    ],
    skippable: true,
  },
  {
    id: 'q8',
    section: "How you're feeling",
    prompt: 'Over the last 7 days, how often have you felt down, sad, or overwhelmed?',
    options: [
      { value: 'rarely', label: 'Rarely' },
      { value: 'sometimes', label: 'Sometimes' },
      { value: 'often', label: 'Often' },
      { value: 'almost_always', label: 'Almost always' },
    ],
    skippable: true,
  },
  {
    id: 'q9',
    section: "How you're feeling",
    prompt: 'How often do you feel disconnected from your baby or guilty as a parent?',
    options: [
      { value: 'rarely', label: 'Rarely' },
      { value: 'sometimes', label: 'Sometimes' },
      { value: 'often', label: 'Often' },
      { value: 'almost_always', label: 'Almost always' },
    ],
    skippable: true,
  },
  {
    id: 'q10',
    section: "How you're feeling",
    prompt: 'Have you had thoughts of hurting yourself?',
    helper: 'This answer is never shared or used for marketing.',
    options: [
      { value: 'no', label: 'No' },
      { value: 'yes', label: 'Yes' },
    ],
    skippable: false,
    safety: true,
  },
  {
    id: 'q11',
    section: 'Sleep & support',
    prompt: 'On a typical night, how much uninterrupted sleep do you get?',
    options: [
      { value: 'four_plus', label: '4+ hours' },
      { value: 'two_to_four', label: '2–4 hours' },
      { value: 'broken_hourly', label: 'Broken every hour' },
      { value: 'no_sleep', label: 'What sleep?' },
    ],
    skippable: true,
  },
  {
    id: 'q12',
    section: 'Sleep & support',
    prompt: 'Who is in your corner at home?',
    options: [
      { value: 'partner_family', label: 'Partner or family' },
      { value: 'friends', label: 'Friends nearby' },
      { value: 'on_my_own', label: 'Mostly on my own' },
      { value: 'not_sure', label: "I'm not sure" },
    ],
    skippable: true,
  },
  {
    id: 'q13',
    section: 'Sleep & support',
    prompt: 'Is this your first baby?',
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' },
    ],
    skippable: true,
  },
  {
    id: 'q14',
    section: 'Your top priority',
    prompt: 'If you could feel better about ONE thing this week, what would it be?',
    options: [
      { value: 'physical', label: 'Physical healing' },
      { value: 'sleep', label: 'Sleep' },
      { value: 'feeding', label: 'Feeding' },
      { value: 'mood', label: 'My mood' },
      { value: 'less_alone', label: 'Feeling less alone' },
    ],
    skippable: true,
  },
];

export const QUIZ_DISCLAIMER =
  'Educational information, not medical advice. If you are in crisis, call or text 988.';

export const SAFETY_RESOURCES = {
  headline: 'Please reach out right now',
  body: 'You deserve support from a real person tonight. These lines are free, confidential, and available 24/7.',
  crisisLine: { label: 'Call or text 988', phone: '988', sms: '988' },
  psi: {
    label: 'Postpartum Support International helpline',
    phone: '1-800-944-4773',
    url: 'https://www.postpartum.net/get-help/',
  },
  emergency: { label: 'If you are in immediate danger, call 911', phone: '911' },
} as const;

export type ArchetypeId =
  | 'steady_starter'
  | 'sleep_depleted'
  | 'feeding_explorer'
  | 'healing_first'
  | 'heart_heavy'
  | 'mostly_on_my_own';

export interface QuizAdviceCard {
  title: string;
  body: string;
  action: string;
}

export interface QuizResult {
  archetype: ArchetypeId;
  archetypeLabel: string;
  headline: string;
  summary: string;
  adviceCards: QuizAdviceCard[];
  secondaryModules: ArchetypeId[];
  weekNudge: string;
  safety: boolean;
  disclaimer: string;
}

interface ArchetypeDefinition {
  label: string;
  headline: string;
  summary: string;
  advice: [QuizAdviceCard, QuizAdviceCard, QuizAdviceCard];
}

const ARCHETYPES: Record<ArchetypeId, ArchetypeDefinition> = {
  steady_starter: {
    label: 'Steady Starter',
    headline: "You're building a strong foundation",
    summary:
      'The basics are holding for you right now, and that is worth noticing. Small, steady care is what keeps a good recovery going.',
    advice: [
      {
        title: 'Protect one rest window',
        body: 'Recovery compounds when sleep is protected, even in short stretches.',
        action: 'Pick one 90-minute window today and hand off feeds or chores.',
      },
      {
        title: 'Keep moving gently',
        body: 'Short, easy movement helps circulation and mood without straining healing tissue.',
        action: 'Take a 10-minute walk, or do 5 slow breaths while lying down.',
      },
      {
        title: 'Name one win',
        body: 'Noticing progress protects against the feeling that nothing is changing.',
        action: 'At bedtime, write down one thing your body or baby did well today.',
      },
    ],
  },
  sleep_depleted: {
    label: 'Sleep-Depleted',
    headline: "Running on empty isn't sustainable",
    summary:
      'Broken sleep is doing a lot of the heavy lifting in how you feel right now. Your body needs one protected stretch, not a perfect night.',
    advice: [
      {
        title: 'Build one 3-hour block',
        body: 'A single consolidated stretch of sleep does more for mood than several short naps.',
        action: 'Ask a partner or family member to own one feed so you get one 3-hour block.',
      },
      {
        title: 'Lower the bar tonight',
        body: 'Chores can wait; recovery cannot. Decide in advance what you will skip.',
        action: 'Choose one task to skip today and tell someone you are skipping it.',
      },
      {
        title: 'Catch up in daylight',
        body: 'A short nap before 3pm restores more than a late one that pushes bedtime later.',
        action: 'Set a 20-minute nap alarm for early afternoon when the baby sleeps.',
      },
    ],
  },
  feeding_explorer: {
    label: 'Feeding Explorer',
    headline: "Feeding gets easier — here's your roadmap",
    summary:
      'Feeding struggles are common and usually solvable with the right hands-on help. You are not failing; you are learning a skill under hard conditions.',
    advice: [
      {
        title: 'Get a latch check',
        body: 'Most pain with feeding improves quickly once position and latch are assessed.',
        action: 'Book one visit with a lactation consultant this week.',
      },
      {
        title: 'Track the pattern, not the guilt',
        body: 'Noting when feeds hurt helps a clinician spot the cause fast.',
        action: 'For two days, note the time and pain level of each feed.',
      },
      {
        title: 'Have a backup plan',
        body: 'A plan for pumping or formula takes pressure off and protects your supply.',
        action: 'Decide now what you will do for the next hard feed.',
      },
    ],
  },
  healing_first: {
    label: 'Healing First',
    headline: 'Your body deserves a recovery plan',
    summary:
      'Your body is still doing significant healing work. Pain that is daily or getting worse is a reason to be checked, not to push through.',
    advice: [
      {
        title: 'Ask for a check',
        body: 'Pain that is worsening or not improving deserves a clinician look, not a wait-and-see.',
        action: 'Message or call your provider today and describe the pain pattern.',
      },
      {
        title: 'Support the healing tissue',
        body: 'Rest, hydration, and gentle support reduce strain on incisions and stitches.',
        action: 'Lie down for 15 minutes after feeds, with a pillow supporting your abdomen.',
      },
      {
        title: 'Watch for red flags',
        body: 'Fever, heavy bleeding, or a hot, spreading incision site need urgent care.',
        action: 'Save your provider and 988 in your phone tonight.',
      },
    ],
  },
  heart_heavy: {
    label: 'Heart-Heavy Week',
    headline: 'How you feel matters as much as how you heal',
    summary:
      'Feeling down, guilty, or disconnected is common in the postpartum weeks, and it is also treatable. You do not have to wait until it gets worse to ask for help.',
    advice: [
      {
        title: 'Tell one person today',
        body: 'Saying it out loud to someone safe reduces isolation and opens the door to help.',
        action: 'Text one person: "I am having a hard week and I need to talk."',
      },
      {
        title: 'Screen yourself honestly',
        body: 'A short, validated screen helps you describe what is happening to a clinician.',
        action: 'Note your mood and sleep for three days, then share it with your provider.',
      },
      {
        title: 'Know the escalation point',
        body: 'If sad or scary thoughts get worse, or you think about harming yourself, reach out immediately.',
        action: 'Save 988 and the PSI helpline in your phone now.',
      },
    ],
  },
  mostly_on_my_own: {
    label: 'Mostly On My Own',
    headline: "You don't have to do this alone",
    summary:
      'Caring for a newborn without steady help is harder than it looks from the outside. Building even one reliable source of support changes the week.',
    advice: [
      {
        title: 'Ask for something specific',
        body: '"Let me know if you need anything" rarely turns into help. Specific asks do.',
        action: 'Ask one person for one concrete thing: a meal, a hold, or a walk.',
      },
      {
        title: 'Find your people',
        body: 'Postpartum groups reduce isolation and normalize what you are feeling.',
        action: 'Join one local or online new-mom group this week.',
      },
      {
        title: 'Lower the standard',
        body: 'A fed baby and a resting parent is a complete day. Everything else is optional.',
        action: 'Pick one household standard to drop for the next two weeks.',
      },
    ],
  },
};

const ARCHETYPE_ORDER: ArchetypeId[] = [
  'heart_heavy',
  'healing_first',
  'sleep_depleted',
  'feeding_explorer',
  'mostly_on_my_own',
  'steady_starter',
];

function weekNudgeFor(answers: QuizAnswers): string {
  switch (answers.q1) {
    case '0_6wks':
      return 'In the first six weeks, bleeding, afterpains, and wild sleep are expected. Most moms notice the physical fog start to lift around week four to six.';
    case '6_12wks':
      return 'Between weeks six and twelve, many moms feel physically steadier while mood and sleep are still catching up. This is a common time for feelings to surface.';
    case '3_6mo':
      return 'At three to six months, recovery is mostly about sleep, strength, and mood. Many moms notice feeding settles while exhaustion peaks.';
    case '6mo_plus':
      return 'Past six months, healing continues even when it is less visible. Sleep, mood, and pelvic floor are the areas most worth checking in on.';
    case 'pregnant':
      return 'You are still pregnant, so this is preparation rather than recovery. Knowing what to expect makes the first weeks easier to navigate.';
    default:
      return 'Wherever you are in recovery, small and consistent care matters more than doing everything right.';
  }
}

export function scoreQuiz(answers: QuizAnswers): QuizResult {
  const scores: Record<ArchetypeId, number> = {
    steady_starter: 1,
    sleep_depleted: 0,
    feeding_explorer: 0,
    healing_first: 0,
    heart_heavy: 0,
    mostly_on_my_own: 0,
  };

  if (answers.q3 === 'some_pain' || answers.q3 === 'pain_worse') scores.healing_first += 3;
  if (answers.q3 === 'pain_worse') scores.healing_first += 1;
  if (answers.q2 === 'c_section' && (answers.q1 === '0_6wks' || answers.q1 === '6_12wks')) {
    scores.healing_first += 2;
  }
  if (answers.q4 === 'bleeding' || answers.q4 === 'incision' || answers.q4 === 'bowel_bladder') {
    scores.healing_first += 1;
  }

  if (answers.q8 === 'often' || answers.q8 === 'almost_always') scores.heart_heavy += 3;
  if (answers.q8 === 'almost_always') scores.heart_heavy += 1;
  if (answers.q9 === 'often' || answers.q9 === 'almost_always') scores.heart_heavy += 3;

  if (answers.q11 === 'broken_hourly' || answers.q11 === 'no_sleep') scores.sleep_depleted += 3;
  if (answers.q11 === 'two_to_four') scores.sleep_depleted += 1;

  if (
    answers.q6 === 'latch_pain' ||
    answers.q6 === 'supply_worries' ||
    answers.q6 === 'switching'
  ) {
    scores.feeding_explorer += 2;
  }
  if (answers.q7 === 'most' || answers.q7 === 'all') scores.feeding_explorer += 2;
  if (answers.q7 === 'one_two') scores.feeding_explorer += 1;

  if (answers.q12 === 'on_my_own' || answers.q12 === 'not_sure') scores.mostly_on_my_own += 3;

  if (answers.q3 === 'healing_well') scores.steady_starter += 1;
  if (answers.q8 === 'rarely') scores.steady_starter += 1;
  if (answers.q11 === 'four_plus') scores.steady_starter += 1;

  const priorityBoost: Partial<Record<string, ArchetypeId>> = {
    physical: 'healing_first',
    sleep: 'sleep_depleted',
    feeding: 'feeding_explorer',
    mood: 'heart_heavy',
    less_alone: 'mostly_on_my_own',
  };
  const preferred = answers.q14 ? priorityBoost[answers.q14] : undefined;
  if (preferred) scores[preferred] += 1;

  let primary: ArchetypeId = 'steady_starter';
  let best = -1;
  for (const id of ARCHETYPE_ORDER) {
    if (scores[id] > best) {
      best = scores[id];
      primary = id;
    }
  }

  const secondaryModules = ARCHETYPE_ORDER.filter(
    (id) => id !== primary && id !== 'steady_starter' && scores[id] >= 2
  ).slice(0, 2);

  const archetype = ARCHETYPES[primary];
  const safety = answers.q10 === 'yes';

  return {
    archetype: primary,
    archetypeLabel: archetype.label,
    headline: archetype.headline,
    summary: archetype.summary,
    adviceCards: [...archetype.advice],
    secondaryModules,
    weekNudge: weekNudgeFor(answers),
    safety,
    disclaimer: QUIZ_DISCLAIMER,
  };
}

export interface QuizValidationResult {
  ok: boolean;
  answers: QuizAnswers;
  errors: string[];
}

export function validateQuizAnswers(input: unknown): QuizValidationResult {
  const errors: string[] = [];
  const answers: QuizAnswers = {};

  if (input === null || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, answers, errors: ['answers must be an object'] };
  }

  const record = input as Record<string, unknown>;
  for (const [key, value] of Object.entries(record)) {
    const question = PUBLIC_QUIZ_QUESTIONS.find((q) => q.id === key);
    if (!question) {
      errors.push(`unknown question: ${key}`);
      continue;
    }
    if (value === undefined || value === null || value === '') continue;
    if (typeof value !== 'string') {
      errors.push(`${key} must be a string`);
      continue;
    }
    if (!question.options.some((option) => option.value === value)) {
      errors.push(`${key} has an invalid option`);
      continue;
    }
    answers[key] = value;
  }

  return { ok: errors.length === 0, answers, errors };
}
