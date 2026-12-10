import type { CompetitorCompare } from '@/lib/compare/types';

const marketSight = {
  slug: 'marketsight',
  name: 'MarketSight',
  shortName: 'MarketSight',
  tag: 'Tensr vs MarketSight',
  title: 'Tensr vs MarketSight: survey crosstabs compared',
  description:
    'Compare Tensr and MarketSight using publicly visible crosstab examples and vendor information.',
  checked: 'December 2026',
  heroHeadline: [
    'Everything you use MarketSight for,',
    'with current public pricing and provenance.',
  ],
  heroSummary:
    'Public MarketSight crosstab outputs confirm weighted banners and confidence levels, but many current product and buying details are not listed publicly.',
  summaryTable: [
    ['Verified publicly', 'Weighted crosstabs and confidence levels'],
    ['Tensr workflow', 'Agent-assisted browser tabs'],
    ['Tensr price', 'From £79/month'],
    ['MarketSight price', 'Not listed publicly'],
  ],
  priceFootnote: 'Most current MarketSight product details require vendor confirmation.',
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
      competitor: 'Public MarketSight outputs show large crosstab banners',
    },
    {
      feature: 'Rim weighting',
      tensr: 'Yes, saved as a new dataset version',
      tensrStatus: 'live',
      competitor:
        'Public outputs show weight variables; weight construction is not listed publicly',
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
      competitor: 'Not listed publicly',
    },
    {
      feature: 'MaxDiff / conjoint',
      tensr: 'Yes, on your own data',
      tensrStatus: 'live',
      competitor: 'Not listed publicly',
    },
    {
      feature: 'Excel / PowerPoint export',
      tensr: 'Yes',
      tensrStatus: 'live',
      competitor: 'Not listed publicly on the cited pages',
    },
    {
      feature: 'Team collaboration',
      tensr: 'Shared workspaces and presence on Teams',
      tensrStatus: 'live',
      competitor:
        'Public share links are visible; current collaboration features are not listed publicly',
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
    title: 'Use a crosstab product with a verifiable current contract',
    body: 'Tensr publishes its capabilities, price and trial, and each result carries respondent evidence plus reproducible R.',
  },
  movingOver: {
    title: 'Benchmark one existing weighted banner',
    body: 'Bring the source study and its target distributions, then compare bases, percentages and significance results before moving recurring reports.',
  },
  cta: {
    headline: ['Make your crosstabs', 'easy to verify.'],
    body: 'Try Tensr for 30 days on your own survey.',
    button: 'Try Tensr free',
  },
  sources: [
    {
      label: 'MarketSight public crosstab example',
      href: 'https://application.marketsight.com/app/ItemView.aspx?SharedBy=34090&SharedFor=public%40bigdatapoll.com&id=c5855fe7-d37b-49c7-94c4-b4c70116594d',
    },
    {
      label: 'MarketSight public weighted example',
      href: 'https://application.marketsight.com/app/ItemView.aspx?SharedBy=34090&SharedFor=public%40bigdatapoll.com&id=44a6b48d-d263-4d61-856d-affe00332e78',
    },
    { label: 'Tensr pricing', href: '/pricing' },
  ],
  faqs: [
    {
      question: 'Does MarketSight support weighted crosstabs?',
      answer:
        'Public MarketSight outputs show weight variables, variable-specific weighting indicators and 95% confidence levels.',
    },
    {
      question: 'Does MarketSight publish current pricing?',
      answer: 'No current list price was found on the cited public pages.',
    },
    {
      question: 'Why are many cells marked Not listed publicly?',
      answer:
        'The available public evidence is primarily shared output rather than a current feature, pricing or trial page. Unknowns are not inferred.',
    },
    {
      question: 'How can I evaluate a move?',
      answer:
        'Rebuild one existing weighted banner in Tensr and compare its bases, tests and export before moving a larger tracker.',
    },
  ],
  alternatives: {
    title: 'MarketSight alternatives',
    description: 'Survey crosstab products with clearer current product documentation.',
    entries: [
      {
        slug: null,
        name: 'Tensr',
        badge: 'Transparent workflow',
        blurb: 'Published monthly pricing, 30-day trial and cell provenance.',
        price: 'From £79/month',
        trial: '30 days',
      },
      {
        slug: 'displayr',
        name: 'Displayr',
        badge: 'Cloud suite',
        blurb: 'Broad, publicly documented survey analysis and reporting.',
        price: 'From US$3,359/year',
        trial: '14 days',
      },
      {
        slug: 'crunch-io',
        name: 'Crunch.io',
        badge: 'Cloud delivery',
        blurb: 'Weighted analysis, tab books and interactive delivery.',
        price: 'Not listed publicly',
        trial: 'Not listed publicly',
      },
      {
        slug: 'infotools-harmoni',
        name: 'Infotools Harmoni',
        badge: 'Research teams',
        blurb: 'Web crosstabs, significance and editable Office outputs.',
        price: 'From US$2,140/user/year',
        trial: 'Not listed publicly',
      },
    ],
  },
  rankBlurb:
    'Public shared outputs demonstrate serious weighted crosstabs, but current features, pricing and trial terms are difficult to verify.',
  rankBadge: 'Limited public detail',
  publicPrice: 'Not listed publicly',
  publicTrial: 'Not listed publicly',
} satisfies CompetitorCompare;

export default marketSight;
