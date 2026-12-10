import type { CompetitorCompare } from '@/lib/compare/types';

const mtab = {
  slug: 'mtab',
  name: 'mTab',
  shortName: 'mTab',
  tag: 'Tensr vs mTab',
  title: 'Tensr vs mTab Halo: survey analysis compared',
  description:
    'Compare Tensr and mTab Halo for crosstabs, weighting, significance tests, plain-English analysis, provenance and pricing.',
  checked: 'December 2026',
  heroHeadline: ['Everything you use mTab for,', 'without an enterprise buying process.'],
  heroSummary:
    'Both products combine survey-native analysis with plain-English requests. Tensr publishes monthly pricing and a self-serve 30-day trial.',
  summaryTable: [
    ['Best for', 'Self-serve agent-assisted banner books'],
    ['Workflow', 'Plain-English analysis with manual controls'],
    ['Tensr price', 'From £79/month'],
    ['mTab price', 'Not listed publicly'],
  ],
  priceFootnote: 'mTab routes buyers to sales.',
  rows: [
    {
      feature: '.sav import',
      tensr: 'Yes, with labels and missing codes',
      tensrStatus: 'live',
      competitor: 'Not listed publicly on the cited pages',
    },
    {
      feature: 'Banner tables / tab books',
      tensr: 'Yes, including nested banners and nets',
      tensrStatus: 'live',
      competitor: 'Yes; crosstabs, banner tables, nesting, bases and nets',
    },
    {
      feature: 'Rim weighting',
      tensr: 'Yes, saved as a new dataset version',
      tensrStatus: 'live',
      competitor:
        'Weighting is applied by the analytical engine; construction method is not listed publicly',
    },
    {
      feature: 'Plain-English agent',
      tensr: 'Yes, builds and explains analyses',
      tensrStatus: 'live',
      competitor: 'Yes; Ask Halo returns crosstabs, charts and written answers',
    },
    {
      feature: 'Cell provenance + R script',
      tensr: 'Cell-to-respondent drill-through plus downloadable R',
      tensrStatus: 'live',
      competitor:
        'Answers cite study, wave, base, weight and test; downloadable R is not listed publicly',
    },
    {
      feature: 'MaxDiff / conjoint',
      tensr: 'Yes, on your own data',
      tensrStatus: 'live',
      competitor: 'Not listed publicly on the cited pages',
    },
    {
      feature: 'Excel / PowerPoint export',
      tensr: 'Yes',
      tensrStatus: 'live',
      competitor:
        'Reports can be delivered as pages, slides or canvases; file formats are not stated on the cited pages',
    },
    {
      feature: 'Team collaboration',
      tensr: 'Shared workspaces and presence on Teams',
      tensrStatus: 'live',
      competitor: 'Governed access by study, client and team',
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
    title: 'Get survey-native AI without waiting for a quote',
    body: 'Tensr makes the complete product available on a published monthly plan, while keeping every answer tied to respondents and reproducible R.',
  },
  movingOver: {
    title: 'Start with one tracker wave',
    body: 'Upload the source export, reproduce its weight and core banners, and compare the reporting workflow before moving historical waves.',
  },
  cta: {
    headline: ['Ask the study a question.', 'Check every answer.'],
    body: 'Try Tensr for 30 days on your own survey data.',
    button: 'Try Tensr free',
  },
  sources: [
    { label: 'mTab Halo Reports', href: 'https://mtab.com/platform/reports' },
    { label: 'mTab Halo platform', href: 'https://mtab.com/platform' },
    { label: 'mTab AI reporting', href: 'https://mtab.com/platform/ai-reporting' },
    { label: 'Tensr pricing', href: '/pricing' },
  ],
  faqs: [
    {
      question: 'Does mTab support banner tables?',
      answer:
        'Yes. Halo Reports publicly lists crosstabs and banner tables with nesting, bases, nets, weighting and significance testing.',
    },
    {
      question: 'Can mTab answer questions in plain English?',
      answer:
        'Yes. Ask Halo returns crosstabs, charts and written answers, with citations to the study, wave and base.',
    },
    {
      question: 'Does mTab publish pricing or a trial?',
      answer:
        'No current list price or public trial term was found on the cited pages; the site directs buyers to sales.',
    },
    {
      question: 'What is the main Tensr difference?',
      answer:
        'Tensr is self-serve with public monthly prices, a 30-day trial, respondent-level drill-through and downloadable R.',
    },
  ],
  alternatives: {
    title: 'mTab alternatives',
    description:
      'Survey analysis platforms for complex tabs, natural-language questions and stakeholder reporting.',
    entries: [
      {
        slug: null,
        name: 'Tensr',
        badge: 'Self-serve AI tabs',
        blurb: 'Plain-English analysis, respondent provenance and public pricing.',
        price: 'From £79/month',
        trial: '30 days',
      },
      {
        slug: 'crunch-io',
        name: 'Crunch.io',
        badge: 'Cloud delivery',
        blurb: 'Shared survey datasets, weighted analysis and tab books.',
        price: 'Not listed publicly',
        trial: 'Not listed publicly',
      },
      {
        slug: 'infotools-harmoni',
        name: 'Infotools Harmoni',
        badge: 'Research teams',
        blurb: 'Web crosstabs, stories and editable Office outputs.',
        price: 'From US$2,140/user/year',
        trial: 'Not listed publicly',
      },
      {
        slug: 'displayr',
        name: 'Displayr',
        badge: 'Broad suite',
        blurb: 'Cloud survey analysis, dashboards and choice modeling.',
        price: 'From US$3,359/year',
        trial: '14 days',
      },
    ],
  },
  rankBlurb:
    'A compelling enterprise platform for governed trackers, crosstabs and source-cited natural-language answers; no public price.',
  rankBadge: 'Enterprise trackers',
  publicPrice: 'Not listed publicly',
  publicTrial: 'Not listed publicly',
} satisfies CompetitorCompare;

export default mtab;
