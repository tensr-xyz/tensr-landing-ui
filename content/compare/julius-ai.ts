import type { CompetitorCompare } from '@/lib/compare/types';

const juliusAi = {
  slug: 'julius-ai',
  name: 'Julius AI',
  shortName: 'Julius AI',
  tag: 'Tensr vs Julius AI',
  title: 'Tensr vs Julius AI for survey analysis',
  description:
    'Compare Tensr and Julius AI for SPSS files, crosstabs, weighting, significance tests, reproducibility and pricing.',
  checked: 'December 2026',
  heroHeadline: ['Everything you use Julius AI for,', 'with survey methodology built in.'],
  heroSummary:
    'Julius is a general conversational data tool. Tensr is purpose-built for weighted banner books, significance letters and repeatable market-research delivery.',
  summaryTable: [
    ['Best for', 'Survey-native, repeatable banner books'],
    ['Workflow', 'Agent constrained by survey methodology'],
    ['Tensr price', 'From £79/month'],
    ['Julius price', 'From US$16/month billed annually'],
  ],
  priceFootnote: 'Julius also offers a limited free tier.',
  rows: [
    {
      feature: '.sav import',
      tensr: 'Yes, with labels and missing codes',
      tensrStatus: 'live',
      competitor: 'Yes; .sav is listed among supported data files',
    },
    {
      feature: 'Banner tables / tab books',
      tensr: 'Yes, including nested banners and nets',
      tensrStatus: 'live',
      competitor:
        'Crosstabulation is documented; a repeatable banner-book workflow is not listed publicly',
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
      competitor: 'Yes, general conversational data analysis',
    },
    {
      feature: 'Cell provenance + R script',
      tensr: 'Cell-to-respondent drill-through plus downloadable R',
      tensrStatus: 'live',
      competitor:
        'Generated files and code can be downloaded; cell-to-respondent provenance is not listed publicly',
    },
    {
      feature: 'MaxDiff / conjoint',
      tensr: 'Yes, on your own data',
      tensrStatus: 'live',
      competitor: 'Not listed publicly as product workflows',
    },
    {
      feature: 'Excel / PowerPoint export',
      tensr: 'Yes',
      tensrStatus: 'live',
      competitor: 'CSV, PDF and image report export are listed; PowerPoint is not listed publicly',
    },
    {
      feature: 'Team collaboration',
      tensr: 'Shared workspaces and presence on Teams',
      tensrStatus: 'live',
      competitor: 'Not listed publicly on the cited pages',
    },
    {
      feature: 'Public price',
      tensr: 'From £79/month',
      tensrStatus: 'live',
      competitor: 'From US$16/month billed annually',
    },
    {
      feature: 'Free trial',
      tensr: '30 days, no card',
      tensrStatus: 'live',
      competitor: 'Free tier',
    },
  ],
  whySwitch: {
    title: 'Use an agent that already knows the deliverable',
    body: 'Tensr treats weights, bases, nets, significance letters and tab books as product concepts instead of requiring a fresh prompt and code path for every file.',
  },
  movingOver: {
    title: 'Bring the same .sav, then make the workflow repeatable',
    body: 'Upload the survey file, define the weight and banner once, and retain the analysis, provenance and exports in a persistent project.',
  },
  cta: {
    headline: ['Move from one-off chat', 'to repeatable survey analysis.'],
    body: 'Try Tensr for 30 days with your own .sav.',
    button: 'Try Tensr free',
  },
  sources: [
    { label: 'Julius supported files', href: 'https://julius.ai/docs/get-started/files' },
    {
      label: 'Julius statistical tools and pricing',
      href: 'https://julius.ai/articles/statistical-analysis-tools',
    },
    {
      label: 'Julius crosstab and chi-square article',
      href: 'https://julius.ai/articles/exploring-nominal-variable-association',
    },
    { label: 'Tensr pricing', href: '/pricing' },
  ],
  faqs: [
    {
      question: 'Can Julius AI open SPSS .sav files?',
      answer: 'Yes. Julius lists .sav among supported upload formats.',
    },
    {
      question: 'Can Julius AI run crosstabs?',
      answer:
        'Yes. Julius documents automated crosstabulation and chi-square analysis, but not a dedicated repeatable banner-book workflow.',
    },
    {
      question: 'Does Julius AI support rim weighting?',
      answer: 'A product-level rim-weighting workflow was not found on the cited public pages.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        'Tensr starts at £79/month with a 30-day trial. Julius advertises a free tier and paid plans from US$16/month when billed annually.',
    },
  ],
  alternatives: {
    title: 'Julius AI alternatives',
    description:
      'Conversational and specialist options for turning survey files into reliable analysis.',
    entries: [
      {
        slug: null,
        name: 'Tensr',
        badge: 'Survey-native AI',
        blurb: 'Agent-built weighted tabs with provenance and Office delivery.',
        price: 'From £79/month',
        trial: '30 days',
      },
      {
        slug: 'displayr',
        name: 'Displayr',
        badge: 'Broad survey suite',
        blurb: 'Cloud survey analysis, dashboards and choice modeling.',
        price: 'From US$3,359/year',
        trial: '14 days',
      },
      {
        slug: 'mtab',
        name: 'mTab Halo',
        badge: 'Enterprise AI',
        blurb: 'Natural-language analysis over governed studies and trackers.',
        price: 'Not listed publicly',
        trial: 'Not listed publicly',
      },
      {
        slug: 'r-python',
        name: 'R / Python',
        badge: 'Code-first',
        blurb: 'Maximum flexibility and control when your team owns the code.',
        price: 'Free, open source',
        trial: 'Not applicable',
      },
    ],
  },
  rankBlurb:
    'An accessible general AI analyst that accepts .sav files; less survey-specific and less standardized than dedicated tabs software.',
  rankBadge: 'General AI analyst',
  publicPrice: 'From US$16/month billed annually',
  publicTrial: 'Free tier',
} satisfies CompetitorCompare;

export default juliusAi;
