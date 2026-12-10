import type { CompetitorCompare } from '@/lib/compare/types';

const crunchIo = {
  slug: 'crunch-io',
  name: 'Crunch.io',
  shortName: 'Crunch.io',
  tag: 'Tensr vs Crunch.io',
  title: 'Tensr vs Crunch.io: survey analysis compared',
  description:
    'Compare Tensr and Crunch.io for weighting, crosstabs, tab books, significance tests, exports and collaboration.',
  checked: 'December 2026',
  heroHeadline: ['Everything you use Crunch.io for,', 'with cell-level respondent provenance.'],
  heroSummary:
    'Both products support web survey analysis. Tensr adds a focused agent workflow, downloadable R and public monthly pricing.',
  summaryTable: [
    ['Best for', 'Traceable, agent-built banner books'],
    ['Workflow', 'Plain English plus inspectable controls'],
    ['Tensr price', 'From £79/month'],
    ['Crunch.io price', 'Not listed publicly'],
  ],
  priceFootnote: 'Crunch.io states that fees are set in order forms.',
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
      competitor: 'Yes; multitables and Excel or CSV tab-book export',
    },
    {
      feature: 'Rim weighting',
      tensr: 'Yes, saved as a new dataset version',
      tensrStatus: 'live',
      competitor: 'Multi-variable target weighting and imported weight variables',
    },
    {
      feature: 'Plain-English agent',
      tensr: 'Yes, builds and explains analyses',
      tensrStatus: 'live',
      competitor: 'Not listed publicly on the cited pages',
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
      competitor: 'Editable Excel and PowerPoint exports are documented',
    },
    {
      feature: 'Team collaboration',
      tensr: 'Shared workspaces and presence on Teams',
      tensrStatus: 'live',
      competitor: 'Folders, shared datasets and delivery tools are documented',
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
    title: 'Make verification part of the table workflow',
    body: 'Tensr combines the request, method and evidence. Every output can be checked against respondents and reproduced from the generated R script.',
  },
  movingOver: {
    title: 'Recreate a tab book before moving the project',
    body: 'Import the source data, set its weight and banner, then compare the editable Excel delivery and significance results side by side.',
  },
  cta: {
    headline: ['Build the tab book.', 'Inspect every number.'],
    body: 'Try Tensr for 30 days with your own data.',
    button: 'Try Tensr free',
  },
  sources: [
    {
      label: 'Crunch.io weighting',
      href: 'https://help.crunch.io/hc/en-us/articles/360040071592-Weighting',
    },
    {
      label: 'Crunch.io tab-book export',
      href: 'https://help.crunch.io/hc/en-us/articles/49830709262221-Exporting-a-tab-book-in-Analyze',
    },
    { label: 'Crunch.io visualization and delivery', href: 'https://crunch.io/visualization/' },
    { label: 'Crunch.io terms', href: 'https://crunch.io/about/terms-of-service/' },
    { label: 'Tensr pricing', href: '/pricing' },
  ],
  faqs: [
    {
      question: 'Does Crunch.io support weighted crosstabs?',
      answer:
        'Yes. Its help center documents multi-variable target weights, imported weight variables and weighted or unweighted bases.',
    },
    {
      question: 'Can Crunch.io export tab books?',
      answer:
        'Yes. Crunch.io documents tab-book export to XLSX or CSV and editable crosstabs to PowerPoint and Excel.',
    },
    {
      question: 'Does Crunch.io publish pricing?',
      answer:
        'No current list price was found on the cited public pages. Its terms say fees are specified in order forms.',
    },
    {
      question: 'What is the main Tensr difference?',
      answer:
        'Tensr centers a plain-English agent, cell-to-respondent drill-through and downloadable R in a survey-tabs workflow with public monthly pricing.',
    },
  ],
  alternatives: {
    title: 'Crunch.io alternatives',
    description:
      'Cloud and desktop tools for survey crosstabs, weighting and stakeholder delivery.',
    entries: [
      {
        slug: null,
        name: 'Tensr',
        badge: 'Best for provenance',
        blurb: 'Agent-built banner books with cell-level respondent checks.',
        price: 'From £79/month',
        trial: '30 days',
      },
      {
        slug: 'displayr',
        name: 'Displayr',
        badge: 'Broad cloud suite',
        blurb: 'Survey analysis, dashboards and choice modeling.',
        price: 'From US$3,359/year',
        trial: '14 days',
      },
      {
        slug: 'infotools-harmoni',
        name: 'Infotools Harmoni',
        badge: 'Client delivery',
        blurb: 'Web analysis, stories and editable Office exports.',
        price: 'From US$2,140/user/year',
        trial: 'Not listed publicly',
      },
      {
        slug: 'mtab',
        name: 'mTab Halo',
        badge: 'Global trackers',
        blurb: 'Governed crosstabs and reports for complex longitudinal programs.',
        price: 'Not listed publicly',
        trial: 'Not listed publicly',
      },
    ],
  },
  rankBlurb:
    'A capable cloud survey platform for shared datasets, weighted analysis, tab books and interactive delivery; quote-based pricing.',
  rankBadge: 'Cloud collaboration',
  publicPrice: 'Not listed publicly',
  publicTrial: 'Not listed publicly',
} satisfies CompetitorCompare;

export default crunchIo;
