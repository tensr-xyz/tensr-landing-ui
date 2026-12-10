import type { CompetitorCompare } from '@/lib/compare/types';

const wincross = {
  slug: 'wincross',
  name: 'WinCross',
  shortName: 'WinCross',
  tag: 'Tensr vs WinCross',
  title: 'Tensr vs WinCross: crosstab software compared',
  description:
    'Compare Tensr and WinCross for SPSS imports, banner tables, weighting, significance testing, exports and pricing.',
  checked: 'December 2026',
  heroHeadline: ['Everything you use WinCross for,', 'in a shared browser workspace.'],
  heroSummary:
    'Keep the market-research tabulation workflow while adding a plain-English agent, cell provenance and monthly pricing.',
  summaryTable: [
    ['Best for', 'Shared, agent-assisted banner books'],
    ['Deployment', 'Browser rather than Windows desktop'],
    ['Tensr price', 'From £79/month'],
    ['WinCross price', 'US$3,595 first desktop licence'],
  ],
  priceFootnote: 'WinCross lists perpetual desktop licences and separate annual maintenance.',
  rows: [
    {
      feature: '.sav import',
      tensr: 'Yes, with labels and missing codes',
      tensrStatus: 'live',
      competitor: 'Yes; SPSS, Excel and CSV',
    },
    {
      feature: 'Banner tables / tab books',
      tensr: 'Yes, including nested banners and nets',
      tensrStatus: 'live',
      competitor: 'Yes; up to 500 banner columns and 6,000 rows per table',
    },
    {
      feature: 'Rim weighting',
      tensr: 'Yes, saved as a new dataset version',
      tensrStatus: 'live',
      competitor: 'Simple Weighting and multi-variable Sample Balancing',
    },
    {
      feature: 'Plain-English agent',
      tensr: 'Yes, builds and explains analyses',
      tensrStatus: 'live',
      competitor:
        'AI-driven study automation is listed; a plain-English analysis chat is not listed publicly',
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
      competitor: 'Not listed publicly on the WinCross Desktop feature page',
    },
    {
      feature: 'Excel / PowerPoint export',
      tensr: 'Yes',
      tensrStatus: 'live',
      competitor: 'Excel, PowerPoint, Word/RTF, PDF and text',
    },
    {
      feature: 'Team collaboration',
      tensr: 'Shared workspaces and presence on Teams',
      tensrStatus: 'live',
      competitor:
        'OneDrive sharing is listed; online sharing is offered through WinCross Executive',
    },
    {
      feature: 'Public price',
      tensr: 'From £79/month',
      tensrStatus: 'live',
      competitor: 'US$3,595 first licence; US$2,995 each additional licence',
    },
    {
      feature: 'Free trial',
      tensr: '30 days, no card',
      tensrStatus: 'live',
      competitor: '7-day evaluation, limited to 100 respondents and 25 tables',
    },
  ],
  whySwitch: {
    title: 'Make a strong desktop tabs workflow collaborative',
    body: 'Tensr keeps the project online, builds tables from plain-English requests and makes every output cell inspectable down to respondents.',
  },
  movingOver: {
    title: 'Start with the same SPSS file',
    body: 'Upload your labelled .sav, rebuild weighting and banners, then keep delivering editable Excel and PowerPoint files.',
  },
  cta: {
    headline: ['Run your next tabs job', 'without a desktop licence.'],
    body: 'Try Tensr for 30 days on a real study.',
    button: 'Try Tensr free',
  },
  sources: [
    { label: 'WinCross Desktop', href: 'https://www.analyticalgroup.com/WinCross.html' },
    {
      label: 'WinCross Exploring Guide',
      href: 'https://www.analyticalgroup.com/download/active/WinCrossExploring.pdf',
    },
    { label: 'WinCross Executive', href: 'https://www.wincrossexecutive.com/' },
    { label: 'Tensr pricing', href: '/pricing' },
  ],
  faqs: [
    {
      question: 'Does WinCross import SPSS files?',
      answer:
        'Yes. The vendor lists SPSS, Excel and CSV imports. Tensr also imports .sav with labels and missing codes.',
    },
    {
      question: 'Does WinCross run in a browser?',
      answer:
        'WinCross Desktop is desktop software. The vendor separately offers WinCross Executive for online crosstabs, reports and dashboards.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        'Tensr starts at £79/month. WinCross lists US$3,595 for the first perpetual desktop licence and US$2,995 for each additional licence, with separate maintenance after year one.',
    },
    {
      question: 'Do both support significance testing?',
      answer:
        'Yes. WinCross documents t-tests, z-tests, confidence levels and corrections; Tensr provides column-proportion letters and low-base handling in banner tables.',
    },
  ],
  alternatives: {
    title: 'WinCross alternatives',
    description:
      'Survey tabulation products for teams comparing desktop depth with browser collaboration.',
    entries: [
      {
        slug: null,
        name: 'Tensr',
        badge: 'Best for shared tabs',
        blurb: 'Browser banner books with an agent and respondent provenance.',
        price: 'From £79/month',
        trial: '30 days',
      },
      {
        slug: 'q-research-software',
        name: 'Q Research Software',
        badge: 'Desktop',
        blurb: 'Mature survey-analysis interface and Office export.',
        price: 'US$3,359/user/year',
        trial: '14 days',
      },
      {
        slug: 'krossiq',
        name: 'KrossIQ',
        badge: 'Windows',
        blurb: 'Lower-priced desktop tabs with MaxDiff and conjoint.',
        price: 'US$1,499/year',
        trial: '14 days',
      },
      {
        slug: 'crunch-io',
        name: 'Crunch.io',
        badge: 'Cloud delivery',
        blurb: 'Collaborative survey analysis, tab books and dashboards.',
        price: 'Not listed publicly',
        trial: 'Not listed publicly',
      },
    ],
  },
  rankBlurb:
    'A feature-rich desktop crosstab product with advanced tests, formatting and a perpetual-licence option.',
  rankBadge: 'Desktop tabulation',
  publicPrice: 'US$3,595 first licence',
  publicTrial: '7-day limited evaluation',
} satisfies CompetitorCompare;

export default wincross;
