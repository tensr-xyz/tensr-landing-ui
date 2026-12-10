import type { CompetitorCompare } from '@/lib/compare/types';

const qualtrics = {
  slug: 'qualtrics',
  name: 'Qualtrics (Stats iQ / crosstabs)',
  shortName: 'Qualtrics',
  tag: 'Tensr vs Qualtrics',
  title: 'Tensr vs Qualtrics Stats iQ and crosstabs',
  description:
    'Compare Tensr with Qualtrics Stats iQ and crosstabs for weighting, significance tests, banner books, exports and pricing.',
  checked: 'December 2026',
  heroHeadline: ['Everything you use Qualtrics crosstabs for,', 'built for the analysis team.'],
  heroSummary:
    'Tensr is a dedicated survey-analysis workspace with banner books, an agent, respondent provenance and public pricing.',
  summaryTable: [
    ['Best for', 'Post-fieldwork banner books and auditable analysis'],
    ['Qualtrics scope', 'Collection platform with paid analysis features'],
    ['Tensr price', 'From £79/month'],
    ['Qualtrics price', 'Not listed publicly'],
  ],
  priceFootnote: 'Stats iQ and some crosstab capabilities depend on licence and permissions.',
  rows: [
    {
      feature: '.sav import',
      tensr: 'Yes, with labels and missing codes',
      tensrStatus: 'live',
      competitor: 'Not listed publicly on the cited analysis pages',
    },
    {
      feature: 'Banner tables / tab books',
      tensr: 'Yes, including nested banners and nets',
      tensrStatus: 'live',
      competitor:
        'Crosstabs support rows, banners and multiple stubs; full tab-book workflow is not listed publicly',
    },
    {
      feature: 'Rim weighting',
      tensr: 'Yes, saved as a new dataset version',
      tensrStatus: 'live',
      competitor: 'Raked and interlocked response weighting are documented',
    },
    {
      feature: 'Plain-English agent',
      tensr: 'Yes, builds and explains analyses',
      tensrStatus: 'live',
      competitor: 'Not listed publicly for Stats iQ or Crosstabs on the cited pages',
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
      competitor: 'Not listed publicly on the cited analysis pages',
    },
    {
      feature: 'Excel / PowerPoint export',
      tensr: 'Yes',
      tensrStatus: 'live',
      competitor: 'Stats iQ exports XLSX or PDF; crosstabs export XLSX',
    },
    {
      feature: 'Team collaboration',
      tensr: 'Shared workspaces and presence on Teams',
      tensrStatus: 'live',
      competitor: 'Brand-admin permissions and account collaboration are documented',
    },
    {
      feature: 'Public price',
      tensr: 'From £79/month',
      tensrStatus: 'live',
      competitor: 'Not listed publicly; Stats iQ is a paid add-on',
    },
    {
      feature: 'Free trial',
      tensr: '30 days, no card',
      tensrStatus: 'live',
      competitor: 'Not listed publicly for Stats iQ / Crosstabs',
    },
  ],
  whySwitch: {
    title: 'Separate analysis from the survey licence',
    body: 'Tensr works with survey exports from any source and puts weighting, banner books, testing and evidence in a dedicated workspace.',
  },
  movingOver: {
    title: 'Export the responses, then keep the workflow open',
    body: 'Bring the Qualtrics export into Tensr, apply the study weight and produce the same recurring banners without depending on an analysis add-on.',
  },
  cta: {
    headline: ['Analyze the survey', 'outside the collection contract.'],
    body: 'Try Tensr for 30 days with a Qualtrics export.',
    button: 'Try Tensr free',
  },
  sources: [
    {
      label: 'Qualtrics Stats iQ overview',
      href: 'https://www.qualtrics.com/support/stats-iq/getting-started-with-stats-iq/overview-stats-iq/',
    },
    {
      label: 'Qualtrics Data & Analysis',
      href: 'https://www.qualtrics.com/support/survey-platform/data-and-analysis-module/data-and-analysis-overview/',
    },
    {
      label: 'Qualtrics crosstabs',
      href: 'https://www.qualtrics.com/support/survey-platform/data-and-analysis-module/cross-tabulation/cross-tabulation-overview/',
    },
    {
      label: 'Qualtrics crosstab options',
      href: 'https://www.qualtrics.com/support/survey-platform/data-and-analysis-module/cross-tabulation/cross-tabulation-options/',
    },
    { label: 'Tensr pricing', href: '/pricing' },
  ],
  faqs: [
    {
      question: 'Is Stats iQ included with every Qualtrics licence?',
      answer:
        'No. Qualtrics says Stats iQ is a paid feature not included in the standard licence, and crosstab access also depends on permissions and licence.',
    },
    {
      question: 'Does Qualtrics support weighting and significance tests?',
      answer:
        'Yes. Public help covers raked and interlocked weighting, chi-square and ANOVA overall tests, and pairwise tests with configurable confidence levels.',
    },
    {
      question: 'Can Qualtrics export crosstabs?',
      answer: 'Yes. Crosstabs export to XLSX, while Stats iQ workspaces can export to XLSX or PDF.',
    },
    {
      question: 'Does Qualtrics publish Stats iQ pricing?',
      answer:
        'No current list price was found. Qualtrics directs customers to an Account Executive.',
    },
  ],
  alternatives: {
    title: 'Qualtrics analysis alternatives',
    description:
      'Dedicated analysis tools for teams that collect in Qualtrics but want a separate tabs workflow.',
    entries: [
      {
        slug: null,
        name: 'Tensr',
        badge: 'Best for traceable tabs',
        blurb: 'Import survey exports and build banner books with an agent.',
        price: 'From £79/month',
        trial: '30 days',
      },
      {
        slug: 'displayr',
        name: 'Displayr',
        badge: 'Cloud suite',
        blurb: 'Pulls from Qualtrics and supports broad survey analysis.',
        price: 'From US$3,359/year',
        trial: '14 days',
      },
      {
        slug: 'q-research-software',
        name: 'Q Research Software',
        badge: 'Desktop',
        blurb: 'Market-research tables and Office delivery from exports.',
        price: 'US$3,359/user/year',
        trial: '14 days',
      },
      {
        slug: 'crunch-io',
        name: 'Crunch.io',
        badge: 'Cloud delivery',
        blurb: 'Weighted analysis, tab books and interactive sharing.',
        price: 'Not listed publicly',
        trial: 'Not listed publicly',
      },
    ],
  },
  rankBlurb:
    'Useful analysis inside a leading survey platform, but Stats iQ is paid and crosstab capabilities are licence-dependent.',
  rankBadge: 'Collection + analysis',
  publicPrice: 'Not listed publicly',
  publicTrial: 'Not listed publicly for Stats iQ / Crosstabs',
} satisfies CompetitorCompare;

export default qualtrics;
