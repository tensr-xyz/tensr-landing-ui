import type { CompetitorCompare } from '@/lib/compare/types';

const infotoolsHarmoni = {
  slug: 'infotools-harmoni',
  name: 'Infotools Harmoni',
  shortName: 'Harmoni',
  tag: 'Tensr vs Infotools Harmoni',
  title: 'Tensr vs Infotools Harmoni: survey analysis compared',
  description:
    'Compare Tensr and Infotools Harmoni for weighted crosstabs, significance testing, Office exports, collaboration and pricing.',
  checked: 'December 2026',
  heroHeadline: ['Everything you use Harmoni for,', 'with cell-level respondent provenance.'],
  heroSummary:
    'Build weighted, tested survey tables in the browser with a plain-English agent and a lower published entry price.',
  summaryTable: [
    ['Best for', 'Agent-assisted tabs with respondent drill-through'],
    ['Workflow', 'Plain English plus inspectable controls'],
    ['Tensr price', 'From £79/month'],
    ['Harmoni price', '2027 Explorer from US$2,140/user/year'],
  ],
  priceFootnote:
    'Infotools publishes annual named-user pricing; setup and training can cost extra.',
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
      competitor: 'Cross-tab analyses, stories and dashboards are documented',
    },
    {
      feature: 'Rim weighting',
      tensr: 'Yes, saved as a new dataset version',
      tensrStatus: 'live',
      competitor:
        'Weighted values and effective sample size are documented; weight construction is not verified here',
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
      competitor: 'Direct editable Excel and PowerPoint export, including significance markers',
    },
    {
      feature: 'Team collaboration',
      tensr: 'Shared workspaces and presence on Teams',
      tensrStatus: 'live',
      competitor: 'Creator, Explorer and Viewer roles are publicly priced',
    },
    {
      feature: 'Public price',
      tensr: 'From £79/month',
      tensrStatus: 'live',
      competitor: '2027 Explorer US$2,140/user/year; Creator US$5,380/user/year',
    },
    {
      feature: 'Free trial',
      tensr: '30 days, no card',
      tensrStatus: 'live',
      competitor: 'Not listed publicly',
    },
  ],
  whySwitch: {
    title: 'Put the evidence beside the analysis',
    body: 'Tensr links every cell to respondents and provides generated R, so a reviewer can check more than the displayed test marker.',
  },
  movingOver: {
    title: 'Rebuild one story as a banner book',
    body: 'Import its source data, recreate the weight and tables, then compare the editable PowerPoint or Excel delivery before migrating more work.',
  },
  cta: {
    headline: ['Build survey tables', 'that explain themselves.'],
    body: 'Try Tensr for 30 days, no card required.',
    button: 'Try Tensr free',
  },
  sources: [
    {
      label: 'Harmoni public pricing PDF',
      href: 'https://www.infotools.com/hubfs/Harmoni%20Pricing%20-%202027%20-%20US.pdf',
    },
    {
      label: 'Harmoni significance tests',
      href: 'https://support.infotools.com/hc/en-us/articles/4402031192985-Statistical-Significance-Tests',
    },
    {
      label: 'Harmoni multi-reference significance',
      href: 'https://support.infotools.com/hc/en-us/articles/360060090573-Multi-Reference-Statistical-Significance-in-Harmoni-M-SIG',
    },
    {
      label: 'Harmoni Office export',
      href: 'https://support.infotools.com/hc/en-us/articles/360038318553-Direct-export-to-Excel-and-PowerPoint',
    },
    { label: 'Tensr pricing', href: '/pricing' },
  ],
  faqs: [
    {
      question: 'Does Harmoni support statistical significance?',
      answer:
        'Yes. Infotools documents chi-square tests for categorical variables, t-tests for continuous variables and 95% confidence by default.',
    },
    {
      question: 'Can Harmoni export to Excel and PowerPoint?',
      answer:
        'Yes. Direct editable Office exports and exported significance markers are documented.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        'Tensr starts at £79/month. Infotools’ public 2027 US sheet lists Explorer from US$2,140 and Creator at US$5,380 per named user per year, with potential setup and training fees.',
    },
    {
      question: 'Does Harmoni offer a public trial?',
      answer: 'A current public trial term was not found on the cited pages.',
    },
  ],
  alternatives: {
    title: 'Infotools Harmoni alternatives',
    description: 'Browser survey-analysis tools for tables, testing and client delivery.',
    entries: [
      {
        slug: null,
        name: 'Tensr',
        badge: 'Best for provenance',
        blurb: 'Plain-English tabs with respondent drill-through and R.',
        price: 'From £79/month',
        trial: '30 days',
      },
      {
        slug: 'displayr',
        name: 'Displayr',
        badge: 'Broad suite',
        blurb: 'Cloud analysis, visualization and advanced choice methods.',
        price: 'From US$3,359/year',
        trial: '14 days',
      },
      {
        slug: 'crunch-io',
        name: 'Crunch.io',
        badge: 'Data delivery',
        blurb: 'Shared survey datasets, tab books and interactive outputs.',
        price: 'Not listed publicly',
        trial: 'Not listed publicly',
      },
      {
        slug: 'mtab',
        name: 'mTab Halo',
        badge: 'Enterprise trackers',
        blurb: 'Governed crosstabs and reports across complex tracker programs.',
        price: 'Not listed publicly',
        trial: 'Not listed publicly',
      },
    ],
  },
  rankBlurb:
    'A research-focused web platform with well-documented significance testing and Office delivery; annual named-user pricing.',
  rankBadge: 'Client reporting',
  publicPrice: '2027 Explorer from US$2,140/user/year',
  publicTrial: 'Not listed publicly',
} satisfies CompetitorCompare;

export default infotoolsHarmoni;
