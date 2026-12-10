import type { CompareIndex } from '@/lib/compare/types';

export const COMPARE_INDEX = {
  title: 'Best crosstab and banner table software (2026)',
  description:
    'Every serious option for weighted crosstabs and tab books, ranked for market research teams. What each is best at, what it costs, and where it falls short.',
  checked: 'December 2026',
  lastUpdated: '2026-12-10',
  criteria: [
    [
      'Survey-native tabulation',
      'Nested banners, multiple response, nets, bases and repeatable tab books rather than a generic pivot table.',
    ],
    [
      'Weighting',
      'Clear support for survey weights, with rim or multi-variable target weighting where the vendor documents it.',
    ],
    [
      'Significance testing',
      'Column comparisons, confidence controls and low-base handling suitable for market-research tables.',
    ],
    [
      'Auditability',
      'A visible route from an output back to source respondents, settings, syntax or other reproducible evidence.',
    ],
    [
      'Delivery',
      'Editable Excel or PowerPoint output, reusable reports and practical client or stakeholder sharing.',
    ],
    [
      'Collaboration',
      'A workflow that supports review and reuse across a team rather than trapping knowledge on one machine.',
    ],
    [
      'Buying clarity',
      'Public price and trial terms where available; "Not listed publicly" where a vendor does not publish them.',
    ],
  ],
  ranked: [
    {
      slug: null,
      name: 'Tensr',
      badge: 'Best overall',
      blurb:
        'Weighted banner books, significance letters, nets, MaxDiff and editable PowerPoint, with an agent that builds the tables and shows every step. Every number traces back to its respondents. Monthly, no annual contract.',
      price: 'From £79 / month',
      trial: '30 days, no card',
    },
    {
      slug: 'q-research-software',
      name: 'Q Research Software',
      badge: 'Best for desktop power users',
      blurb:
        "Displayr's desktop sibling. Deep tabulation and Office automation, but one licence per computer and no shared workspace.",
      price: 'US$3,359 / user / year',
      trial: '14 days',
    },
    {
      slug: 'krossiq',
      name: 'KrossIQ',
      badge: 'Best for offline Windows use',
      blurb:
        "A Windows install with a solid tabs feature list. Good if data can't leave the machine, harder to share work across a team.",
      price: 'US$1,499 / year',
      trial: 'See krossiq.com',
    },
    {
      slug: 'spss',
      name: 'IBM SPSS Statistics',
      badge: 'Best for broad statistics',
      blurb:
        'Deep general statistical software and the native home of .sav, though polished survey tables can depend on Custom Tables or other add-ons.',
      price: 'Base subscription from US$99/user; add-ons vary',
      trial: '14 days',
    },
    {
      slug: 'displayr',
      name: 'Displayr',
      badge: 'Best broad cloud suite',
      blurb:
        'Cloud survey analysis, automated crosstabs, dashboards, MaxDiff and conjoint with a substantial annual Professional price.',
      price: 'Professional from US$3,359/year',
      trial: '14 days, no card',
    },
    {
      slug: 'wincross',
      name: 'WinCross',
      badge: 'Best configurable desktop tabs',
      blurb:
        'Detailed formatting, weighting and significance controls with a perpetual desktop licence and a separate online companion.',
      price: 'US$3,595 first licence',
      trial: '7-day limited evaluation',
    },
    {
      slug: 'marketsight',
      name: 'MarketSight',
      badge: 'Hardest to verify',
      blurb:
        'Public outputs demonstrate large weighted crosstabs and confidence levels, but current features, pricing and trial terms are sparse.',
      price: 'Not listed publicly',
      trial: 'Not listed publicly',
    },
    {
      slug: 'crunch-io',
      name: 'Crunch.io',
      badge: 'Best for cloud data delivery',
      blurb:
        'Shared survey datasets, multi-variable weights, configurable tab-book exports and interactive stakeholder delivery.',
      price: 'Not listed publicly',
      trial: 'Not listed publicly',
    },
    {
      slug: 'infotools-harmoni',
      name: 'Infotools Harmoni',
      badge: 'Best for research-team reporting',
      blurb:
        'Well-documented web crosstabs, weighted significance testing and editable Office output with annual named-user pricing.',
      price: '2027 Explorer from US$2,140/user/year',
      trial: 'Not listed publicly',
    },
    {
      slug: 'mtab',
      name: 'mTab Halo',
      badge: 'Best for governed enterprise trackers',
      blurb:
        'Complex tracker crosstabs, reporting and source-cited plain-English answers in a governed enterprise platform.',
      price: 'Not listed publicly',
      trial: 'Not listed publicly',
    },
  ],
  faqs: [
    {
      question: 'What is crosstab and banner table software?',
      answer:
        'It turns survey responses into tables cut by audience groups, often with weights, nets, bases and significance tests. Banner software produces many of these tables consistently as a tab book.',
    },
    {
      question: 'What should market-research teams check first?',
      answer:
        'Test the tool on a labelled .sav, reproduce a known weight and banner, compare significance results, inspect low-base behavior and export the exact Excel or PowerPoint deliverable your clients use.',
    },
    {
      question: 'Why are some prices marked Not listed publicly?',
      answer:
        'This comparison uses public vendor pages only. When a current price or trial term is not published, it is not estimated from reviews, sales anecdotes or old contracts.',
    },
    {
      question: 'Is a generic pivot table enough for survey analysis?',
      answer:
        'It can handle simple counts and percentages. Production survey tabs usually also need labelled metadata, weighting, multiple-response handling, nets, significance tests, low-base rules and repeatable exports.',
    },
    {
      question: 'How is Tensr different from an AI chat tool?',
      answer:
        'Tensr treats survey methods and deliverables as product concepts: weights, banner books, tests, respondent drill-through and Office exports persist in the project instead of being recreated from a fresh prompt.',
    },
  ],
} satisfies CompareIndex;
