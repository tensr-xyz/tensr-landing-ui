import type { CompetitorCompare } from '@/lib/compare/types';

const displayr = {
  slug: 'displayr',
  name: 'Displayr',
  shortName: 'Displayr',
  tag: 'Tensr vs Displayr',
  title: 'Tensr vs Displayr: survey analysis software compared',
  description:
    'Compare Tensr and Displayr for weighted crosstabs, banner tables, significance testing, MaxDiff, conjoint and pricing.',
  checked: 'December 2026',
  heroHeadline: ['Everything you use', 'Displayr for. Faster.'],
  heroSummary:
    'Weighted banner tables, sig letters, MaxDiff and editable PowerPoint, with an agent that builds the tables for you and shows every step. Monthly, from £79, no annual contract.',
  summaryTable: [
    ['Tensr', 'From £79 / month'],
    ['Displayr', 'From US$3,359 / year*'],
    ['Contract', 'Monthly vs annual'],
    ['Agent shows its working', 'Tensr only'],
  ],
  priceFootnote: '*Displayr price from its public listings, checked December 2026',
  rows: [
    {
      feature: 'Import',
      tensr: 'SPSS .sav, CSV, Excel',
      tensrStatus: 'live',
      competitor: 'SPSS .sav, CSV, Excel and more',
    },
    {
      feature: 'Banner tables and tab books',
      tensr: 'Yes, with nets, bases and sig letters',
      tensrStatus: 'live',
      competitor: 'Yes',
    },
    {
      feature: 'Weighting',
      tensr: 'Rim and cell weights, versioned',
      tensrStatus: 'live',
      competitor: 'Yes',
    },
    {
      feature: 'Ask in plain English',
      tensr: 'Agent builds tables and explains each step before it runs',
      tensrStatus: 'live',
      competitor: 'Research Agent',
    },
    {
      feature: 'Where a number came from',
      tensr: 'Every number traces to its rows, plus an R script you can take away',
      tensrStatus: 'live',
      competitor: '—',
    },
    {
      feature: 'MaxDiff and conjoint',
      tensr: 'Yes',
      tensrStatus: 'live',
      competitor: 'Yes',
    },
    {
      feature: 'Exports',
      tensr: 'Excel, editable PowerPoint charts',
      tensrStatus: 'live',
      competitor: 'Excel, PowerPoint, live dashboards',
    },
    {
      feature: 'Price',
      tensr: 'From £79 a month, cancel any time',
      tensrStatus: 'live',
      competitor: 'From US$3,359 a year*',
    },
  ],
  whySwitch: {
    title: 'Why teams switch',
    body: 'The agent turns a tab plan into a finished banner book in minutes, and every number links back to the respondents behind it, so checking takes seconds instead of an afternoon.',
  },
  movingOver: {
    title: 'Moving over takes a day',
    body: "Bring the .sav you already have. Tensr reads your labels, nets and weights, and we'll set up your first project with you.",
  },
  cta: {
    headline: ['Bring a .sav from a', 'Displayr project'],
    body: "Upload a dataset you've already tabbed in Displayr and compare the tables side by side. 30-day free trial.",
    button: 'Start a free trial',
  },
  sources: [
    { label: 'Displayr homepage', href: 'https://www.displayr.com/' },
    { label: 'Displayr crosstabs', href: 'https://www.displayr.com/crosstabs/' },
    { label: 'Displayr pricing', href: 'https://www.displayr.com/pricing/' },
    { label: 'Displayr MaxDiff', href: 'https://www.displayr.com/maxdiff/' },
    { label: 'Displayr conjoint', href: 'https://www.displayr.com/conjoint-studies/' },
    { label: 'Tensr pricing', href: '/pricing' },
  ],
  faqs: [
    {
      question: 'Is Tensr a Displayr alternative for banner tables?',
      answer:
        'Yes. Tensr builds weighted, significance-tested crosstabs and banner books from SPSS .sav and survey exports, with Excel and PowerPoint export and cell-level provenance.',
    },
    {
      question: 'Does Tensr import SPSS .sav like Displayr?',
      answer:
        'Yes. Tensr imports .sav with labels and missing codes. Displayr also documents SPSS, Excel and CSV imports.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        'Tensr founding prices start at £79/month with a 30-day trial. Displayr publishes Professional from US$3,359 annually and a 14-day trial.',
    },
    {
      question: 'Which supports MaxDiff and conjoint?',
      answer:
        'Both do. Displayr also advertises experimental-design tools and simulators; Tensr analyzes your own MaxDiff and conjoint data inside the workspace.',
    },
  ],
  alternatives: {
    title: 'Displayr alternatives',
    description:
      "Five tools market research teams move to when Displayr's annual contract or learning curve stops making sense. Tensr first, because it's what we build, with honest notes on the rest.",
    entries: [
      {
        slug: null,
        name: 'Tensr',
        badge: 'Best overall',
        blurb:
          "Everything you use Displayr for, with an agent that builds the banner book and shows every step. Every number traces back to the respondents behind it, and it's monthly with no annual contract.",
        price: 'From £79 / month',
        trial: '30 days, no card',
      },
      {
        slug: 'q-research-software',
        name: 'Q Research Software',
        badge: 'Best for desktop power users',
        blurb:
          "Displayr's desktop sibling. Deep tabulation and Office automation, but one licence per computer and no shared workspace.",
        price: 'US$3,359 / user / year',
        trial: '14 days',
      },
      {
        slug: 'krossiq',
        name: 'KrossIQ',
        badge: 'Best for offline Windows use',
        blurb:
          "A Windows install with a solid tabs feature list. Good if data can't leave the machine, harder to share work across a team.",
        price: 'US$1,499 / year',
        trial: 'See krossiq.com',
      },
      {
        slug: 'spss',
        name: 'IBM SPSS Statistics',
        badge: 'Best for broad statistics',
        blurb:
          'Deep general statistics and the native home of .sav. Banner books often need Custom Tables or other add-ons.',
        price: 'Base from US$99 / user',
        trial: '14 days',
      },
      {
        slug: 'infotools-harmoni',
        name: 'Infotools Harmoni',
        badge: 'Best for enterprise delivery',
        blurb:
          'Web analysis, dashboards and client portals for research teams that need enterprise delivery.',
        price: 'From US$2,140 / user / year',
        trial: 'Not listed publicly',
      },
    ],
  },
  rankBlurb:
    'Cloud survey analysis with broad crosstab, visualization, MaxDiff and conjoint capabilities; annual Professional pricing.',
  rankBadge: 'Broad cloud suite',
  publicPrice: 'Professional from US$3,359/year',
  publicTrial: '14 days, no card',
} satisfies CompetitorCompare;

export default displayr;
