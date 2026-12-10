import type { CompetitorCompare } from '@/lib/compare/types';

const spss = {
  slug: 'spss',
  name: 'IBM SPSS Statistics',
  shortName: 'SPSS',
  tag: 'Tensr vs IBM SPSS Statistics',
  title: 'Tensr vs IBM SPSS Statistics for survey crosstabs',
  description:
    'Compare Tensr and IBM SPSS Statistics for crosstabs, Custom Tables, weighting, significance testing and survey banner books.',
  checked: 'December 2026',
  heroHeadline: ['Everything you use SPSS for,', 'without Custom Tables syntax.'],
  heroSummary:
    'Open the .sav files you already have and build weighted, significance-tested banner books with every cell linked to its respondents.',
  summaryTable: [
    ['Best for', 'Market-research banner books from existing .sav files'],
    ['Workflow', 'Browser agent instead of desktop syntax'],
    ['Tensr price', 'From £79/month'],
    ['SPSS price', 'Base subscription from US$99/user; add-ons vary'],
  ],
  priceFootnote: 'SPSS Custom Tables availability is edition or add-on dependent.',
  rows: [
    {
      feature: '.sav import',
      tensr: 'Yes, with labels and missing codes',
      tensrStatus: 'live',
      competitor: 'Native SPSS format',
    },
    {
      feature: 'Banner tables / tab books',
      tensr: 'Yes, including nested banners and nets',
      tensrStatus: 'live',
      competitor: 'Crosstabs in Base; nesting and presentation tables in Custom Tables',
    },
    {
      feature: 'Rim weighting',
      tensr: 'Yes, saved as a new dataset version',
      tensrStatus: 'live',
      competitor: 'Weight Cases is available; complex-sample workflows are module-dependent',
    },
    {
      feature: 'Plain-English agent',
      tensr: 'Yes, builds and explains analyses',
      tensrStatus: 'live',
      competitor: 'Not listed publicly for the standard Statistics workflow',
    },
    {
      feature: 'Cell provenance + R script',
      tensr: 'Cell-to-respondent drill-through plus downloadable R',
      tensrStatus: 'live',
      competitor: 'Syntax and output logs; cell-to-respondent drill-through is not listed publicly',
    },
    {
      feature: 'MaxDiff / conjoint',
      tensr: 'Yes, on your own data',
      tensrStatus: 'live',
      competitor:
        'Conjoint is listed in an add-on bundle; MaxDiff is not listed publicly on the cited edition pages',
    },
    {
      feature: 'Excel / PowerPoint export',
      tensr: 'Yes',
      tensrStatus: 'live',
      competitor:
        'Office output is available; MR tab-book automation is not listed like a dedicated tabs tool',
    },
    {
      feature: 'Team collaboration',
      tensr: 'Shared workspaces and presence on Teams',
      tensrStatus: 'live',
      competitor: 'Desktop subscription or licence workflow',
    },
    {
      feature: 'Public price',
      tensr: 'From £79/month',
      tensrStatus: 'live',
      competitor: 'Base subscription from US$99/user; add-ons vary',
    },
    {
      feature: 'Free trial',
      tensr: '30 days, no card',
      tensrStatus: 'live',
      competitor: '14-day desktop trial',
    },
  ],
  whySwitch: {
    title: 'Turn syntax-heavy tabs into a reviewable conversation',
    body: 'Ask for the banner book in plain English, inspect the weight and tests, then click any number to see which respondents produced it.',
  },
  movingOver: {
    title: 'Your .sav is already the migration path',
    body: 'Tensr reads variable labels, value labels and missing codes directly. It can also export a weighted .sav with an .sps file when another SPSS workflow still needs it.',
  },
  cta: {
    headline: ['Upload a .sav.', 'Leave the tab syntax behind.'],
    body: 'Try the complete workflow for 30 days.',
    button: 'Try Tensr free',
  },
  sources: [
    {
      label: 'IBM SPSS Custom Tables',
      href: 'https://www.ibm.com/products/spss-statistics/custom-tables',
    },
    {
      label: 'IBM SPSS commercial editions',
      href: 'https://www.ibm.com/products/spss-statistics/commercial-editions',
    },
    {
      label: 'IBM SPSS resources and trial FAQ',
      href: 'https://www.ibm.com/products/spss-statistics/resources',
    },
    { label: 'Tensr pricing', href: '/pricing' },
  ],
  faqs: [
    {
      question: 'Is Tensr an SPSS alternative for tabs?',
      answer:
        'For market-research banner tables, weighting, significance letters and Excel or PowerPoint deliverables, yes.',
    },
    {
      question: 'Do I need SPSS Custom Tables if I use Tensr?',
      answer:
        'No for the Tensr workflow. Nested banner tables and column-proportion letters are built in rather than sold as a separate module.',
    },
    {
      question: 'Can Tensr open .sav files?',
      answer:
        'Yes. Tensr imports labels, measurement levels and missing codes, and can export a .sav with an .sps weight file.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        'Tensr publishes founding prices from £79/month. IBM lists SPSS Base from US$99 per authorized user, while bundle and add-on pricing varies.',
    },
  ],
  alternatives: {
    title: 'SPSS alternatives',
    description:
      'Survey-analysis options ranging from browser tabulation to programmable open-source stacks.',
    entries: [
      {
        slug: null,
        name: 'Tensr',
        badge: 'Best for banner books',
        blurb: 'Survey-native tabs with an agent, provenance and Office export.',
        price: 'From £79/month',
        trial: '30 days',
      },
      {
        slug: 'q-research-software',
        name: 'Q Research Software',
        badge: 'Desktop tabs',
        blurb: 'A market-research desktop interface with broad table tooling.',
        price: 'US$3,359/user/year',
        trial: '14 days',
      },
      {
        slug: 'r-python',
        name: 'R / Python',
        badge: 'Programmable',
        blurb: 'Flexible open-source analysis when your team can own the code.',
        price: 'Free, open source',
        trial: 'Not applicable',
      },
      {
        slug: 'julius-ai',
        name: 'Julius AI',
        badge: 'General AI analysis',
        blurb: 'Conversational analysis for uploaded files, including .sav.',
        price: 'From US$16/month annually',
        trial: 'Free tier',
      },
    ],
  },
  rankBlurb:
    'General statistical software with deep methods and a durable .sav ecosystem; survey presentation tables can require Custom Tables.',
  rankBadge: 'Deep statistics',
  publicPrice: 'Base subscription from US$99/user; add-ons vary',
  publicTrial: '14 days',
} satisfies CompetitorCompare;

export default spss;
