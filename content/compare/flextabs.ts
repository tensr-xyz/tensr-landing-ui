import type { CompetitorCompare } from '@/lib/compare/types';

const flextabs = {
  slug: 'flextabs',
  name: 'FlexTabs',
  shortName: 'FlexTabs',
  tag: 'Tensr vs FlexTabs',
  title: 'Tensr vs FlexTabs: what is publicly documented',
  description:
    'Compare Tensr with FlexTabs using only public information. Most FlexTabs survey-tabulation details are not listed publicly.',
  checked: 'December 2026',
  heroHeadline: ['Everything you expected from FlexTabs,', 'documented and ready to trial.'],
  heroSummary:
    'Public b3Intelligence pages do not provide a survey-software feature matrix for FlexTabs, so this comparison marks unknowns instead of inferring them.',
  summaryTable: [
    ['Public product detail', 'Limited for FlexTabs survey tabulation'],
    ['Tensr workflow', 'Self-serve browser software'],
    ['Tensr price', 'From £79/month'],
    ['FlexTabs price', 'Not listed publicly'],
  ],
  priceFootnote: 'Verify the current FlexTabs offering directly with b3Intelligence.',
  rows: [
    {
      feature: '.sav import',
      tensr: 'Yes, with labels and missing codes',
      tensrStatus: 'live',
      competitor: 'Not listed publicly',
    },
    {
      feature: 'Banner tables / tab books',
      tensr: 'Yes, including nested banners and nets',
      tensrStatus: 'live',
      competitor:
        'Custom tabulation is mentioned in public company posts; product detail is not listed publicly',
    },
    {
      feature: 'Rim weighting',
      tensr: 'Yes, saved as a new dataset version',
      tensrStatus: 'live',
      competitor: 'Not listed publicly',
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
      competitor:
        'b3Intelligence lists these as services; not listed publicly as FlexTabs features',
    },
    {
      feature: 'Excel / PowerPoint export',
      tensr: 'Yes',
      tensrStatus: 'live',
      competitor: 'Not listed publicly',
    },
    {
      feature: 'Team collaboration',
      tensr: 'Shared workspaces and presence on Teams',
      tensrStatus: 'live',
      competitor: 'Not listed publicly',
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
    title: 'Use a product you can verify before the sales call',
    body: 'Tensr publishes the workflow, prices and trial. You can upload a .sav and test weighted banner tables yourself instead of filling gaps in sparse public copy.',
  },
  movingOver: {
    title: 'Prove the workflow on a real study',
    body: 'Bring one labelled .sav, recreate its weight and banner, and inspect the respondent provenance before committing.',
  },
  cta: {
    headline: ['Try documented survey tabs', 'on your own data.'],
    body: 'Start a 30-day Tensr trial with no card.',
    button: 'Try Tensr free',
  },
  sources: [
    { label: 'b3Intelligence Flex Tabs', href: 'https://www.b3intelligence.com/flex-tabs/' },
    { label: 'b3Intelligence', href: 'https://www.b3intelligence.com/' },
    { label: 'Tensr pricing', href: '/pricing' },
  ],
  faqs: [
    {
      question: 'What is FlexTabs in market research?',
      answer:
        'b3Intelligence company posts mention custom tabulation and dashboards. Its public Flex Tabs product page describes a pharmaceutical medical-intelligence offering, so the survey-software scope is unclear.',
    },
    {
      question: 'Can I compare banner-table features fairly?',
      answer:
        'Only where public pages state them. Most FlexTabs cells are marked Not listed publicly rather than inferred from marketing language.',
    },
    {
      question: 'Why include this comparison?',
      answer:
        'FlexTabs appears in some crosstab-tool shortlists. This page separates what is publicly documented from what a buyer still needs to verify.',
    },
    {
      question: 'Which alternatives have fuller public documentation?',
      answer:
        'Displayr, Q, SPSS, KrossIQ and WinCross publish substantially more detail about survey tabulation.',
    },
  ],
  alternatives: {
    title: 'FlexTabs alternatives',
    description:
      'Survey-tabulation products with public feature information and a trial or documented buying path.',
    entries: [
      {
        slug: null,
        name: 'Tensr',
        badge: 'Transparent self-serve',
        blurb: 'Published pricing, a 30-day trial and traceable browser tabs.',
        price: 'From £79/month',
        trial: '30 days',
      },
      {
        slug: 'displayr',
        name: 'Displayr',
        badge: 'Cloud suite',
        blurb: 'Publicly documented crosstabs, dashboards and choice modeling.',
        price: 'From US$3,359/year',
        trial: '14 days',
      },
      {
        slug: 'krossiq',
        name: 'KrossIQ',
        badge: 'Windows',
        blurb: 'Detailed public feature list for tabs and advanced analysis.',
        price: 'US$1,499/year',
        trial: '14 days',
      },
      {
        slug: 'wincross',
        name: 'WinCross',
        badge: 'Desktop tabs',
        blurb: 'Longstanding tabulation product with public pricing and evaluation terms.',
        price: 'US$3,595 first licence',
        trial: '7-day evaluation',
      },
    ],
  },
  rankBlurb:
    'Public information is too sparse to rank confidently as survey-tabulation software; verify the current offering directly.',
  rankBadge: 'Limited public detail',
  publicPrice: 'Not listed publicly',
  publicTrial: 'Not listed publicly',
} satisfies CompetitorCompare;

export default flextabs;
