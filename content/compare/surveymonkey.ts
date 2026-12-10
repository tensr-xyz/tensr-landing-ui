import type { CompetitorCompare } from '@/lib/compare/types';

const surveyMonkey = {
  slug: 'surveymonkey',
  name: 'SurveyMonkey analysis',
  shortName: 'SurveyMonkey',
  tag: 'Tensr vs SurveyMonkey analysis',
  title: 'Tensr vs SurveyMonkey analysis and crosstabs',
  description:
    'Compare Tensr and SurveyMonkey for crosstabs, statistical significance, weighting, exports and pricing.',
  checked: 'December 2026',
  heroHeadline: [
    'Everything you use SurveyMonkey analysis for,',
    'without the five-by-ten crosstab ceiling.',
  ],
  heroSummary:
    'Tensr is built for full market-research banner books, weights and respondent-level verification after fieldwork.',
  summaryTable: [
    ['Best for', 'Complex banner books and agency deliverables'],
    ['SurveyMonkey scope', 'Collection with plan-gated analysis'],
    ['Tensr price', 'From £79/month'],
    ['SurveyMonkey price', 'Premier US$1,668/year'],
  ],
  priceFootnote: 'SurveyMonkey lists crosstabs on Premier Annual.',
  rows: [
    {
      feature: '.sav import',
      tensr: 'Yes, with labels and missing codes',
      tensrStatus: 'live',
      competitor: 'Not listed publicly for Analyze Results',
    },
    {
      feature: 'Banner tables / tab books',
      tensr: 'Yes, including nested banners and nets',
      tensrStatus: 'live',
      competitor: 'Crosstabs allow up to 5 column questions and 10 row questions',
    },
    {
      feature: 'Rim weighting',
      tensr: 'Yes, saved as a new dataset version',
      tensrStatus: 'live',
      competitor: 'Not listed publicly on the cited analysis pages',
    },
    {
      feature: 'Plain-English agent',
      tensr: 'Yes, builds and explains analyses',
      tensrStatus: 'live',
      competitor:
        'Analyze with AI is listed on Advantage Annual; table-building scope is not stated',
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
      competitor: 'Not listed publicly on the cited pages',
    },
    {
      feature: 'Excel / PowerPoint export',
      tensr: 'Yes',
      tensrStatus: 'live',
      competitor: 'Results export as CSV, XLS, PPT or PDF; crosstab reports download as CSV',
    },
    {
      feature: 'Team collaboration',
      tensr: 'Shared workspaces and presence on Teams',
      tensrStatus: 'live',
      competitor: 'Team plans exist; cited Premier price is an individual plan',
    },
    {
      feature: 'Public price',
      tensr: 'From £79/month',
      tensrStatus: 'live',
      competitor: 'Premier US$1,668 billed annually',
    },
    {
      feature: 'Free trial',
      tensr: '30 days, no card',
      tensrStatus: 'live',
      competitor: 'Free Basic plan; no crosstabs',
    },
  ],
  whySwitch: {
    title: 'Graduate from simple comparisons to a real tab book',
    body: 'Tensr handles nested banners, weights, tests, nets and Office delivery while preserving the respondents behind every number.',
  },
  movingOver: {
    title: 'Export responses once, then own the analysis',
    body: 'Bring the survey response file to Tensr, define the weight and banner, and keep the analysis independent of the collection plan.',
  },
  cta: {
    headline: ['Turn survey responses', 'into a complete banner book.'],
    body: 'Try Tensr for 30 days with your own export.',
    button: 'Try Tensr free',
  },
  sources: [
    { label: 'SurveyMonkey pricing', href: 'https://www.surveymonkey.com/pricing/individual/' },
    {
      label: 'SurveyMonkey plan details',
      href: 'https://www.surveymonkey.com/pricing/individual/details/',
    },
    {
      label: 'SurveyMonkey statistical significance',
      href: 'https://help.surveymonkey.com/en/surveymonkey/analyze/significant-differences/',
    },
    {
      label: 'SurveyMonkey crosstabs',
      href: 'https://help.surveymonkey.com/en/surveymonkey/analyze/crosstabs/',
    },
    { label: 'Tensr pricing', href: '/pricing' },
  ],
  faqs: [
    {
      question: 'Which SurveyMonkey plan includes crosstabs?',
      answer:
        'The public individual-plan page lists crosstabs on Premier Annual, priced at US$1,668 billed annually.',
    },
    {
      question: 'What are SurveyMonkey’s crosstab limits?',
      answer:
        'Its help page lists up to 5 questions in columns, 10 in rows, and no crosstab reports for surveys over 100 questions.',
    },
    {
      question: 'Does SurveyMonkey calculate significance?',
      answer:
        'Yes on eligible paid plans. Compare groups need at least 30 responses each, and significance can appear in PDF and PowerPoint summary exports.',
    },
    {
      question: 'Does SurveyMonkey offer weighting?',
      answer:
        'A weighting feature for Analyze Results was not found on the cited public analysis pages, so it is marked Not listed publicly.',
    },
  ],
  alternatives: {
    title: 'SurveyMonkey analysis alternatives',
    description: 'Post-fieldwork tools for deeper crosstabs, weighting and recurring banner books.',
    entries: [
      {
        slug: null,
        name: 'Tensr',
        badge: 'Best for full tab books',
        blurb: 'Nested banners, weights, tests and provenance from survey exports.',
        price: 'From £79/month',
        trial: '30 days',
      },
      {
        slug: 'qualtrics',
        name: 'Qualtrics',
        badge: 'Collection platform',
        blurb: 'Survey collection with paid weighting, crosstab and Stats iQ features.',
        price: 'Not listed publicly',
        trial: 'Not listed publicly',
      },
      {
        slug: 'displayr',
        name: 'Displayr',
        badge: 'Cloud suite',
        blurb: 'Broad survey analysis and reporting with SurveyMonkey connectivity.',
        price: 'From US$3,359/year',
        trial: '14 days',
      },
      {
        slug: 'excel',
        name: 'Excel pivot tables',
        badge: 'Basic DIY',
        blurb: 'Familiar pivots for simple summaries, with manual MR methodology.',
        price: 'Free web version',
        trial: '1 month for Microsoft 365',
      },
    ],
  },
  rankBlurb:
    'Convenient when collection already lives in SurveyMonkey, but crosstabs are plan-gated and constrained for full tab books.',
  rankBadge: 'Collection-first',
  publicPrice: 'Premier US$1,668/year',
  publicTrial: 'Free Basic plan; no crosstabs',
} satisfies CompetitorCompare;

export default surveyMonkey;
