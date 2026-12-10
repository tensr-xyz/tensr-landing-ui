import type { CompetitorCompare } from '@/lib/compare/types';

const excel = {
  slug: 'excel',
  name: 'Excel pivot tables',
  shortName: 'Excel pivot tables',
  tag: 'Tensr vs Excel pivot tables',
  title: 'Tensr vs Excel pivot tables for survey analysis',
  description:
    'Compare Tensr and Excel pivot tables for survey crosstabs, weighting, significance tests, provenance and repeatable reporting.',
  checked: 'December 2026',
  heroHeadline: ['Everything you use pivot tables for,', 'with survey methodology built in.'],
  heroSummary:
    'Excel summarizes rows and columns well. Tensr adds labelled .sav import, rim weighting, significance letters, tab books and respondent provenance.',
  summaryTable: [
    ['Best for', 'Survey-native banner books and testing'],
    ['Excel strength', 'Flexible, familiar general spreadsheet'],
    ['Tensr price', 'From £79/month'],
    ['Excel price', 'Free web version; Personal US$99.99/year'],
  ],
  priceFootnote: 'Microsoft 365 Personal includes a one-month trial requiring a card.',
  rows: [
    {
      feature: '.sav import',
      tensr: 'Yes, with labels and missing codes',
      tensrStatus: 'live',
      competitor: 'Not listed publicly as a native Excel import',
    },
    {
      feature: 'Banner tables / tab books',
      tensr: 'Yes, including nested banners and nets',
      tensrStatus: 'live',
      competitor:
        'PivotTables summarize and compare data; MR banner-book automation is not built in',
    },
    {
      feature: 'Rim weighting',
      tensr: 'Yes, saved as a new dataset version',
      tensrStatus: 'live',
      competitor: 'Not built into PivotTables',
    },
    {
      feature: 'Plain-English agent',
      tensr: 'Yes, builds and explains analyses',
      tensrStatus: 'live',
      competitor: 'Copilot can help create PivotTables with eligible licences',
    },
    {
      feature: 'Cell provenance + R script',
      tensr: 'Cell-to-respondent drill-through plus downloadable R',
      tensrStatus: 'live',
      competitor: 'PivotTable drill-through can expose source rows; no generated R script',
    },
    {
      feature: 'MaxDiff / conjoint',
      tensr: 'Yes, on your own data',
      tensrStatus: 'live',
      competitor: 'Not built into PivotTables',
    },
    {
      feature: 'Excel / PowerPoint export',
      tensr: 'Yes',
      tensrStatus: 'live',
      competitor: 'Native Excel; PowerPoint content is copied or linked manually',
    },
    {
      feature: 'Team collaboration',
      tensr: 'Shared workspaces and presence on Teams',
      tensrStatus: 'live',
      competitor: 'Real-time workbook collaboration is available',
    },
    {
      feature: 'Public price',
      tensr: 'From £79/month',
      tensrStatus: 'live',
      competitor: 'Excel for the web free; Microsoft 365 Personal US$99.99/year',
    },
    {
      feature: 'Free trial',
      tensr: '30 days, no card',
      tensrStatus: 'live',
      competitor: 'Free web version; one-month Microsoft 365 trial requires a card',
    },
  ],
  whySwitch: {
    title: 'Stop rebuilding survey method in spreadsheet formulas',
    body: 'Tensr treats weights, bases, nets and significance as first-class settings and keeps them attached to the output, reducing fragile workbook logic.',
  },
  movingOver: {
    title: 'Keep Excel as the delivery format',
    body: 'Build and verify the banner book in Tensr, then export an editable workbook for stakeholders who still want the final tabs in Excel.',
  },
  cta: {
    headline: ['Keep the spreadsheet.', 'Replace the manual tab work.'],
    body: 'Try Tensr for 30 days and export the result to Excel.',
    button: 'Try Tensr free',
  },
  sources: [
    {
      label: 'Microsoft Excel and pricing',
      href: 'https://www.microsoft.com/en-us/microsoft-365/excel',
    },
    {
      label: 'Microsoft PivotTable support',
      href: 'https://support.microsoft.com/en-us/excel/get-started/create-a-pivottable-to-analyze-worksheet-data',
    },
    { label: 'Tensr pricing', href: '/pricing' },
  ],
  faqs: [
    {
      question: 'Can Excel create crosstabs?',
      answer:
        'Yes. PivotTables calculate, summarize and compare tabular data, but they are not a survey-specific banner-book system.',
    },
    {
      question: 'Can Excel do rim weighting?',
      answer:
        'Rim weighting is not built into PivotTables. It requires custom formulas, code or an add-in.',
    },
    {
      question: 'Is Excel free?',
      answer:
        'Microsoft lists Excel for the web as free. Microsoft 365 Personal is US$99.99/year and includes a one-month trial.',
    },
    {
      question: 'Can I still deliver an Excel workbook from Tensr?',
      answer: 'Yes. Tensr exports banner tables directly to Excel and PowerPoint.',
    },
  ],
  alternatives: {
    title: 'Excel pivot table alternatives',
    description: 'Tools that add survey-specific weighting, testing and repeatable tab books.',
    entries: [
      {
        slug: null,
        name: 'Tensr',
        badge: 'Best for survey tabs',
        blurb: 'Built-in weights, tests, banners and respondent provenance.',
        price: 'From £79/month',
        trial: '30 days',
      },
      {
        slug: 'q-research-software',
        name: 'Q Research Software',
        badge: 'Desktop tabs',
        blurb: 'Market-research tables with extensive Office export.',
        price: 'US$3,359/user/year',
        trial: '14 days',
      },
      {
        slug: 'displayr',
        name: 'Displayr',
        badge: 'Cloud suite',
        blurb: 'Cloud survey analysis, reporting and dashboards.',
        price: 'From US$3,359/year',
        trial: '14 days',
      },
      {
        slug: 'r-python',
        name: 'R / Python',
        badge: 'Programmable',
        blurb: 'Free and flexible if your team can maintain the code.',
        price: 'Free, open source',
        trial: 'Not applicable',
      },
    ],
  },
  rankBlurb:
    'Ubiquitous and flexible for simple pivots, but weights, survey tests and production tab books require manual engineering.',
  rankBadge: 'Familiar DIY',
  publicPrice: 'Free web version; Personal US$99.99/year',
  publicTrial: '1 month for Microsoft 365',
} satisfies CompetitorCompare;

export default excel;
