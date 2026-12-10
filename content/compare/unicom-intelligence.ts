import type { CompetitorCompare } from '@/lib/compare/types';

const unicomIntelligence = {
  slug: 'unicom-intelligence',
  name: 'Unicom Intelligence (Quantum/Dimensions)',
  shortName: 'Unicom Intelligence',
  tag: 'Tensr vs Unicom Intelligence',
  title: 'Tensr vs Unicom Intelligence Quantum and Dimensions',
  description:
    'Compare Tensr with Unicom Intelligence for survey data management, tabulation, weighting, reporting and deployment.',
  checked: 'December 2026',
  heroHeadline: ['Everything you use Unicom Intelligence for,', 'with a modern browser workflow.'],
  heroSummary:
    'Tensr focuses the survey-analysis part of the stack: weighted banner books, plain-English analysis and traceable outputs without a programming-language-first workflow.',
  summaryTable: [
    ['Best for', 'Self-serve survey analysis and banner books'],
    ['Deployment', 'Browser cloud app'],
    ['Tensr price', 'From £79/month'],
    ['Unicom price', 'Not listed publicly'],
  ],
  priceFootnote: 'Unicom directs buyers to sales for current pricing.',
  rows: [
    {
      feature: '.sav import',
      tensr: 'Yes, with labels and missing codes',
      tensrStatus: 'live',
      competitor:
        'SPSS Data Collection formats are documented; .sav import is not stated on the cited pages',
    },
    {
      feature: 'Banner tables / tab books',
      tensr: 'Yes, including nested banners and nets',
      tensrStatus: 'live',
      competitor: 'Quantum generates tables; Reporter produces and exports tables',
    },
    {
      feature: 'Rim weighting',
      tensr: 'Yes, saved as a new dataset version',
      tensrStatus: 'live',
      competitor: 'Weight creation and assignment are documented',
    },
    {
      feature: 'Plain-English agent',
      tensr: 'Yes, builds and explains analyses',
      tensrStatus: 'live',
      competitor: 'Not listed publicly',
    },
    {
      feature: 'Cell provenance + R script',
      tensr: 'Cell-to-respondent drill-through plus downloadable R',
      tensrStatus: 'live',
      competitor: 'Not listed publicly',
    },
    {
      feature: 'MaxDiff / conjoint',
      tensr: 'Yes, on your own data',
      tensrStatus: 'live',
      competitor: 'Not listed publicly on the cited product pages',
    },
    {
      feature: 'Excel / PowerPoint export',
      tensr: 'Yes',
      tensrStatus: 'live',
      competitor: 'Microsoft Office and custom PowerPoint integration are documented',
    },
    {
      feature: 'Team collaboration',
      tensr: 'Shared workspaces and presence on Teams',
      tensrStatus: 'live',
      competitor: 'Publisher supports role-based online report access',
    },
    {
      feature: 'Public price',
      tensr: 'From £79/month',
      tensrStatus: 'live',
      competitor: 'Not listed publicly',
    },
    {
      feature: 'Free trial',
      tensr: '30 days, no card',
      tensrStatus: 'live',
      competitor: 'Not listed publicly',
    },
  ],
  whySwitch: {
    title: 'Replace a specialist scripting step with a reviewable agent',
    body: 'Tensr turns requests into tables while exposing the weight, tests, respondents and generated R, so the workflow stays auditable without Quantum programming expertise.',
  },
  movingOver: {
    title: 'Move one reporting job at a time',
    body: 'Start from the study export, reproduce its weight and core banners, then compare the Excel or PowerPoint delivery before migrating recurring work.',
  },
  cta: {
    headline: ['Modernize survey tabulation', 'without hiding the method.'],
    body: 'Try Tensr on one of your existing studies.',
    button: 'Try Tensr free',
  },
  sources: [
    {
      label: 'Unicom Intelligence',
      href: 'https://www.unicomsi.com/products/unicom-intelligence/',
    },
    {
      label: 'Unicom analysis and integration',
      href: 'https://www.unicomsi.com/products/unicom-intelligence/analysis-integration/',
    },
    {
      label: 'Unicom Quantum 6.5',
      href: 'https://www.unicomsi.com/assets/unicom-intelligence-quantum-6-5-web',
    },
    { label: 'Unicom ordering', href: 'https://www.unicomsi.com/order/' },
    { label: 'Tensr pricing', href: '/pricing' },
  ],
  faqs: [
    {
      question: 'What is Unicom Intelligence Quantum?',
      answer:
        'Unicom describes Quantum as a flexible survey-data programming tool for validation, recoding, file production, tables and statistical calculations.',
    },
    {
      question: 'Is Unicom Intelligence cloud software?',
      answer:
        'Unicom advertises both on-cloud and on-premise deployment across the wider Intelligence suite.',
    },
    {
      question: 'Does Unicom publish pricing?',
      answer:
        'No current list price was found on the cited public pages. Its order page routes buyers through a sales process.',
    },
    {
      question: 'Can Tensr replace every Unicom module?',
      answer:
        'No. Tensr is focused on survey analysis and reporting, not the full survey authoring, collection and enterprise infrastructure suite.',
    },
  ],
  alternatives: {
    title: 'Unicom Intelligence alternatives',
    description:
      'Options for the analysis and tabulation part of an established survey technology stack.',
    entries: [
      {
        slug: null,
        name: 'Tensr',
        badge: 'Modern tabs workflow',
        blurb: 'Self-serve browser analysis with provenance and an agent.',
        price: 'From £79/month',
        trial: '30 days',
      },
      {
        slug: 'spss',
        name: 'IBM SPSS Statistics',
        badge: 'General statistics',
        blurb: 'Deep desktop statistics and a mature syntax ecosystem.',
        price: 'Base subscription from US$99/user',
        trial: '14 days',
      },
      {
        slug: 'wincross',
        name: 'WinCross',
        badge: 'Desktop tabs',
        blurb: 'Specialist crosstabs, weighting and formatted delivery.',
        price: 'US$3,595 first licence',
        trial: '7-day evaluation',
      },
      {
        slug: 'mtab',
        name: 'mTab Halo',
        badge: 'Enterprise trackers',
        blurb: 'Governed survey analysis and reporting for complex trackers.',
        price: 'Not listed publicly',
        trial: 'Not listed publicly',
      },
    ],
  },
  rankBlurb:
    'An established, broad survey suite with powerful tabulation and scripting; public pricing and trial terms are absent.',
  rankBadge: 'Enterprise legacy',
  publicPrice: 'Not listed publicly',
  publicTrial: 'Not listed publicly',
} satisfies CompetitorCompare;

export default unicomIntelligence;
