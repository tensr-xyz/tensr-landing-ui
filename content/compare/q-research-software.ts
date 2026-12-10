import type { CompetitorCompare } from '@/lib/compare/types';

const qResearchSoftware = {
  slug: 'q-research-software',
  name: 'Q Research Software',
  shortName: 'Q',
  tag: 'Tensr vs Q Research Software',
  title: 'Tensr vs Q Research Software: survey tabs compared',
  description:
    'Compare Tensr and Q for banner tables, weighting, significance testing, MaxDiff, exports and pricing.',
  checked: 'December 2026',
  heroHeadline: ['Everything you use Q for,', 'in one shared browser workspace.'],
  heroSummary:
    'Keep the weighted banners, sig letters and Office exports, while replacing a single-computer workflow with an agent and shared projects.',
  summaryTable: [
    ['Best for', 'Agency tab books in a collaborative web workspace'],
    ['Workflow', 'Agent-assisted, with respondent-level checks'],
    ['Tensr price', 'From £79/month'],
    ['Q price', 'US$3,359/user/year'],
  ],
  priceFootnote: 'Q lists a standard one-computer licence.',
  rows: [
    {
      feature: '.sav import',
      tensr: 'Yes, with labels and missing codes',
      tensrStatus: 'live',
      competitor: 'Yes; .sav, .sps, Triple-S, Excel, .mdd and CSV',
    },
    {
      feature: 'Banner tables / tab books',
      tensr: 'Yes, including nested banners and nets',
      tensrStatus: 'live',
      competitor: 'Yes; banner questions, batched tables and Smart Tables',
    },
    {
      feature: 'Rim weighting',
      tensr: 'Yes, saved as a new dataset version',
      tensrStatus: 'live',
      competitor: 'Constructs and applies multi-variable weights',
    },
    {
      feature: 'Plain-English agent',
      tensr: 'Yes, builds and explains analyses',
      tensrStatus: 'live',
      competitor: 'Not listed publicly for the Q desktop product',
    },
    {
      feature: 'Cell provenance + R script',
      tensr: 'Cell-to-respondent drill-through plus downloadable R',
      tensrStatus: 'live',
      competitor:
        'Analyses update with refreshed data; respondent click-through is not listed publicly',
    },
    {
      feature: 'MaxDiff / conjoint',
      tensr: 'Yes, on your own data',
      tensrStatus: 'live',
      competitor: 'MaxDiff, anchored MaxDiff and choice/logit analyses',
    },
    {
      feature: 'Excel / PowerPoint export',
      tensr: 'Yes',
      tensrStatus: 'live',
      competitor: 'Excel, PowerPoint, Word, PDF, SPSS and CSV',
    },
    {
      feature: 'Team collaboration',
      tensr: 'Shared workspaces and presence on Teams',
      tensrStatus: 'live',
      competitor: 'Desktop licence; online dashboards are through Displayr',
    },
    {
      feature: 'Public price',
      tensr: 'From £79/month',
      tensrStatus: 'live',
      competitor: 'US$3,359 per user/year',
    },
    {
      feature: 'Free trial',
      tensr: '30 days, no card',
      tensrStatus: 'live',
      competitor: '14 days, no card',
    },
  ],
  whySwitch: {
    title: 'Move the tab room into the browser',
    body: 'Tensr gives the team one shared project instead of a licence tied to one computer. The agent builds repeatable tables and each result remains inspectable.',
  },
  movingOver: {
    title: 'Start with the same labelled .sav',
    body: 'Upload the .sav you would open in Q. Tensr preserves its labels and missing codes, then produces weighted banner books for Excel and PowerPoint.',
  },
  cta: {
    headline: ['Run your Q workflow', 'without the desktop handoff.'],
    body: 'Try Tensr for 30 days with your own survey file.',
    button: 'Try Tensr free',
  },
  sources: [
    { label: 'Q Research Software', href: 'https://www.qresearchsoftware.com/' },
    { label: 'Q features', href: 'https://www.qresearchsoftware.com/features' },
    { label: 'Q pricing', href: 'https://www.qresearchsoftware.com/pricing' },
    {
      label: 'Q help',
      href: 'https://help.qresearchsoftware.com/hc/en-us/articles/4446052465551-How-to-Teach-Yourself-Q-in-a-Few-Hours',
    },
    { label: 'Tensr pricing', href: '/pricing' },
  ],
  faqs: [
    {
      question: 'Can Tensr replace Q for agency tab books?',
      answer:
        'Tensr covers weighted banners, significance letters, nets, MaxDiff, conjoint and Excel or PowerPoint export in the browser.',
    },
    {
      question: 'Does Q still matter if Displayr exists?',
      answer:
        'Q is the desktop product from the same family. Many teams still use it for tabulation and Office export; Displayr is the cloud product promoted on Q’s pricing page.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        'Tensr starts at a £79 monthly founding price. Q publishes US$3,359 per user per year for a standard one-computer licence.',
    },
    {
      question: 'Is there a free trial for both?',
      answer: 'Yes. Tensr offers 30 days; Q lists 14 days with no card.',
    },
  ],
  alternatives: {
    title: 'Q Research Software alternatives',
    description:
      'Options for teams that need survey-native crosstabs and tab books without relying on Q.',
    entries: [
      {
        slug: null,
        name: 'Tensr',
        badge: 'Best for shared review',
        blurb: 'Browser tabs, an analysis agent and respondent-level provenance.',
        price: 'From £79/month',
        trial: '30 days',
      },
      {
        slug: 'displayr',
        name: 'Displayr',
        badge: 'Same product family',
        blurb: 'The cloud analysis and reporting product associated with Q.',
        price: 'From US$3,359/year',
        trial: '14 days',
      },
      {
        slug: 'wincross',
        name: 'WinCross',
        badge: 'Desktop',
        blurb: 'Established Windows tabulation with extensive formatting and tests.',
        price: 'US$3,595 first licence',
        trial: '7-day evaluation',
      },
      {
        slug: 'krossiq',
        name: 'KrossIQ',
        badge: 'Windows',
        blurb: 'Offline tabulation with MaxDiff and conjoint features.',
        price: 'US$1,499/year',
        trial: '14 days',
      },
    ],
  },
  rankBlurb:
    'A mature desktop choice for market-research tabulation, Smart Tables and Office delivery; priced per user annually.',
  rankBadge: 'Desktop standard',
  publicPrice: 'US$3,359/user/year',
  publicTrial: '14 days, no card',
} satisfies CompetitorCompare;

export default qResearchSoftware;
