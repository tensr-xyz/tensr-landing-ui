import type { CompetitorCompare } from '@/lib/compare/types';

const krossiq = {
  slug: 'krossiq',
  name: 'KrossIQ',
  shortName: 'KrossIQ',
  tag: 'Tensr vs KrossIQ',
  title: 'Tensr vs KrossIQ: survey crosstab software compared',
  description:
    'Compare Tensr and KrossIQ for SPSS crosstabs, banner tables, weighting, MaxDiff, conjoint and pricing.',
  checked: 'December 2026',
  heroHeadline: ['Everything you use KrossIQ for,', 'shared with the whole team.'],
  heroSummary:
    'Move from an offline Windows workflow to browser-based banner books with an agent and respondent-level provenance.',
  summaryTable: [
    ['Best for', 'Collaborative browser tabs and auditable results'],
    ['Deployment', 'Cloud browser app'],
    ['Tensr price', 'From £79/month'],
    ['KrossIQ price', 'US$1,499/year Professional'],
  ],
  priceFootnote: 'KrossIQ also lists Enterprise by quote.',
  rows: [
    {
      feature: '.sav import',
      tensr: 'Yes, with labels and missing codes',
      tensrStatus: 'live',
      competitor: 'Yes; SPSS .sav, Excel and survey exports',
    },
    {
      feature: 'Banner tables / tab books',
      tensr: 'Yes, including nested banners and nets',
      tensrStatus: 'live',
      competitor: 'Banner crosstabs, nets and multiple-response sets',
    },
    {
      feature: 'Rim weighting',
      tensr: 'Yes, saved as a new dataset version',
      tensrStatus: 'live',
      competitor: 'Rim, cell and custom-variable weighting',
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
      competitor: 'Respondent drill-through and an R script are not listed publicly',
    },
    {
      feature: 'MaxDiff / conjoint',
      tensr: 'Yes, on your own data',
      tensrStatus: 'live',
      competitor: 'MaxDiff design, conversion and scoring; CBC with MNL, HB and simulator',
    },
    {
      feature: 'Excel / PowerPoint export',
      tensr: 'Yes',
      tensrStatus: 'live',
      competitor: 'Excel, PowerPoint and PDF',
    },
    {
      feature: 'Team collaboration',
      tensr: 'Shared workspaces and presence on Teams',
      tensrStatus: 'live',
      competitor: 'Not listed publicly beyond custom Enterprise options',
    },
    {
      feature: 'Public price',
      tensr: 'From £79/month',
      tensrStatus: 'live',
      competitor: 'Professional US$1,499/year',
    },
    {
      feature: 'Free trial',
      tensr: '30 days, no card',
      tensrStatus: 'live',
      competitor: '14 days, no card, full features',
    },
  ],
  whySwitch: {
    title: 'One live workspace instead of a Windows install',
    body: 'Tensr keeps tables, decisions and review together in the browser. The analysis agent shows each step and every cell remains traceable.',
  },
  movingOver: {
    title: 'Bring the same .sav and keep delivering Office files',
    body: 'Upload your labelled SPSS file, recreate weights and banners, then export the finished work to Excel or PowerPoint.',
  },
  cta: {
    headline: ['Put your next tab book', 'in a shared workspace.'],
    body: 'Try Tensr for 30 days, no card required.',
    button: 'Try Tensr free',
  },
  sources: [
    { label: 'KrossIQ product and pricing', href: 'https://krossiq.com/' },
    { label: 'Tensr pricing', href: '/pricing' },
    { label: 'Tensr security', href: '/security' },
  ],
  faqs: [
    {
      question: 'Is KrossIQ a Windows desktop tool?',
      answer:
        'Yes. KrossIQ lists Windows 10 and 11, offline use and a downloadable installer. Tensr runs in the browser.',
    },
    { question: 'Do both import .sav?', answer: 'Yes. Both publicly document SPSS .sav import.' },
    {
      question: 'How does pricing compare?',
      answer:
        'Tensr starts at a £79 monthly founding price. KrossIQ lists Professional at US$1,499/year and Enterprise by quote.',
    },
    {
      question: 'Which is better if data must stay on my machine?',
      answer:
        'KrossIQ emphasizes offline Windows use and local data. Tensr is a cloud app with encryption and a documented private mode.',
    },
  ],
  alternatives: {
    title: 'KrossIQ alternatives',
    description: 'Options for survey tabs, weighting and advanced choice analysis.',
    entries: [
      {
        slug: null,
        name: 'Tensr',
        badge: 'Best for collaboration',
        blurb: 'Shared browser workspace, plain-English agent and cell provenance.',
        price: 'From £79/month',
        trial: '30 days',
      },
      {
        slug: 'q-research-software',
        name: 'Q Research Software',
        badge: 'Desktop',
        blurb: 'Established desktop survey analysis and Office reporting.',
        price: 'US$3,359/user/year',
        trial: '14 days',
      },
      {
        slug: 'wincross',
        name: 'WinCross',
        badge: 'Desktop tabs',
        blurb: 'Highly configurable crosstabs and significance testing.',
        price: 'US$3,595 first licence',
        trial: '7-day evaluation',
      },
      {
        slug: 'displayr',
        name: 'Displayr',
        badge: 'Cloud suite',
        blurb: 'Broad web analysis, dashboards, MaxDiff and conjoint.',
        price: 'From US$3,359/year',
        trial: '14 days',
      },
    ],
  },
  rankBlurb:
    'A focused Windows tabs product with unusually strong public detail on weighting, testing, MaxDiff and conjoint.',
  rankBadge: 'Strong desktop value',
  publicPrice: 'US$1,499/year Professional',
  publicTrial: '14 days, no card',
} satisfies CompetitorCompare;

export default krossiq;
