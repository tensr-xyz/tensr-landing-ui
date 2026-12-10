/** Shared pricing plans — keep in sync with the pricing page UI. */

export const POSITIONING =
  'Tensr is survey analysis software for market research teams: weighted, significance-tested crosstabs and banner tables from SPSS .sav and survey exports, with every number traced back to the respondents behind it.';

export const plans = [
  {
    name: 'Pro',
    monthly: 79,
    annual: 63,
    year: 756,
    perSeat: false,
    lines: [
      'For one researcher running their own studies.',
      '1,200 agent runs a month',
      '300 reports a month',
      'Weighted analysis and sig tests',
      'Excel and PowerPoint export',
      'Full data provenance',
      '.sav, .dta and CSV import',
    ],
  },
  {
    name: 'Pro+',
    monthly: 149,
    annual: 119,
    year: 1428,
    perSeat: false,
    lines: [
      'For researchers who lean on the agent every day.',
      'Everything in Pro, plus',
      '5,000 agent runs a month',
      '1,200 reports a month',
    ],
  },
  {
    name: 'Teams',
    monthly: 119,
    annual: 95,
    year: 1140,
    perSeat: true,
    lines: [
      'For research teams sharing workspaces.',
      'Everything in Pro+, plus',
      '10,000 agent runs a month',
      '3,000 reports a month',
      'Organisation billing and shared seats',
      'Shared workspaces and presence',
      '3-seat minimum, £3,420 a year',
    ],
  },
] as const;

export const pricingQuestions = [
  [
    "What's the difference between the plans?",
    'The analysis is the same on every plan. Pro includes 300 reports a month. Pro+ raises that to 1,200 reports and 5,000 agent runs. Teams adds organisation billing, shared seats, shared workspaces and real-time collaboration, with 3,000 reports and 10,000 agent runs.',
  ],
  [
    "What's a founding price?",
    'These are our launch prices. If you subscribe now you keep your price for as long as you stay subscribed, even if list prices go up later. New features land on every plan at no extra cost.',
  ],
  [
    'What is an agent run?',
    'One task you hand to the agent in chat, like building a banner book or running a driver analysis. Pro includes 1,200 a month, Pro+ 5,000 and Teams 10,000.',
  ],
  ['Can I switch between monthly and annual?', 'Yes. Annual is 20% off the monthly price.'],
  [
    'How does Teams seat pricing work?',
    "Teams is £119 per seat a month, or £95 per seat a month billed annually (£1,140 per seat a year). There's a 3-seat minimum, so the smallest team is £3,420 a year.",
  ],
  [
    'Is there a free plan?',
    "There's a 30-day trial with no card needed. You get 5 datasets of up to 100,000 rows, 150 tables, 150 agent runs and 150 reports.",
  ],
  [
    'Where is my data stored, and is it secure?',
    "Your data is encrypted at rest with AES-256 and in transit over HTTPS, hosted in AWS US East. Tensr never trains models on it, and private mode keeps respondents' answers away from the AI entirely.",
  ],
  [
    'Do you offer academic or non-profit pricing?',
    "Ask us at help@tensr.xyz and tell us a bit about what you're working on.",
  ],
] as const;

export function softwareOffers() {
  return plans.map(plan => ({
    '@type': 'Offer' as const,
    name: plan.name,
    price: String(plan.monthly),
    priceCurrency: 'GBP',
    priceSpecification: {
      '@type': 'UnitPriceSpecification' as const,
      price: String(plan.monthly),
      priceCurrency: 'GBP',
      billingDuration: 'P1M',
      unitText: plan.perSeat ? 'seat' : 'month',
    },
    url: 'https://www.tensr.xyz/pricing',
    availability: 'https://schema.org/InStock',
  }));
}
