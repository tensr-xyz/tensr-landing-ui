import type { CompetitorCompare } from '@/lib/compare/types';

const rPython = {
  slug: 'r-python',
  name: 'R/Python (survey / expss / pandas)',
  shortName: 'R or Python',
  tag: 'Tensr vs R/Python',
  title: 'Tensr vs R and Python for survey analysis',
  description:
    'Compare Tensr with R survey and expss packages and Python pandas for weighted crosstabs, testing, reproducibility and delivery.',
  checked: 'December 2026',
  heroHeadline: ['Everything you use R or Python for,', 'without maintaining the pipeline.'],
  heroSummary:
    'Open-source code offers maximum control. Tensr packages common market-research work into a shared product while still providing downloadable R.',
  summaryTable: [
    ['Best for', 'Repeatable survey work without code maintenance'],
    ['Code strength', 'Maximum flexibility and extensibility'],
    ['Tensr price', 'From £79/month'],
    ['R / Python price', 'Free, open source'],
  ],
  priceFootnote: 'Open-source software is free; engineering and review time are not.',
  rows: [
    {
      feature: '.sav import',
      tensr: 'Yes, with labels and missing codes',
      tensrStatus: 'live',
      competitor: 'Available through packages; exact metadata handling depends on the stack',
    },
    {
      feature: 'Banner tables / tab books',
      tensr: 'Yes, including nested banners and nets',
      tensrStatus: 'live',
      competitor: 'expss builds custom tables; pandas.crosstab builds cross-tabulations',
    },
    {
      feature: 'Rim weighting',
      tensr: 'Yes, saved as a new dataset version',
      tensrStatus: 'live',
      competitor:
        'Available in R survey and specialist packages; pandas alone does not provide a complete survey-design workflow',
    },
    {
      feature: 'Plain-English agent',
      tensr: 'Yes, builds and explains analyses',
      tensrStatus: 'live',
      competitor: 'Not part of R, expss, survey or pandas themselves',
    },
    {
      feature: 'Cell provenance + R script',
      tensr: 'Cell-to-respondent drill-through plus downloadable R',
      tensrStatus: 'live',
      competitor: 'Full code control; respondent drill-through must be built',
    },
    {
      feature: 'MaxDiff / conjoint',
      tensr: 'Yes, on your own data',
      tensrStatus: 'live',
      competitor: 'Possible through packages and custom code',
    },
    {
      feature: 'Excel / PowerPoint export',
      tensr: 'Yes',
      tensrStatus: 'live',
      competitor: 'Possible through packages and custom templates',
    },
    {
      feature: 'Team collaboration',
      tensr: 'Shared workspaces and presence on Teams',
      tensrStatus: 'live',
      competitor: 'Requires version control, notebooks or a separately hosted application',
    },
    {
      feature: 'Public price',
      tensr: 'From £79/month',
      tensrStatus: 'live',
      competitor: 'Free, open source',
    },
    {
      feature: 'Free trial',
      tensr: '30 days, no card',
      tensrStatus: 'live',
      competitor: 'Not applicable',
    },
  ],
  whySwitch: {
    title: 'Keep reproducibility without owning every integration',
    body: 'Tensr handles files, labels, weights, tables, tests and Office delivery as one workflow, while retaining respondent evidence and downloadable R.',
  },
  movingOver: {
    title: 'Use your existing code as the benchmark',
    body: 'Run the same study in Tensr, compare weighted bases and tests, then export R to review how the product reproduced the method.',
  },
  cta: {
    headline: ['Keep the method.', 'Lose the pipeline maintenance.'],
    body: 'Try Tensr for 30 days and compare the generated R.',
    button: 'Try Tensr free',
  },
  sources: [
    {
      label: 'R expss significance',
      href: 'https://search.r-project.org/CRAN/refmans/expss/html/significance.html',
    },
    {
      label: 'R expss custom tables',
      href: 'https://search.r-project.org/CRAN/refmans/expss/html/tables.html',
    },
    {
      label: 'pandas crosstab',
      href: 'https://pandas.pydata.org/docs/reference/api/pandas.crosstab.html',
    },
    { label: 'R survey package', href: 'https://cran.r-project.org/package=survey' },
    { label: 'Tensr pricing', href: '/pricing' },
  ],
  faqs: [
    {
      question: 'Can R build weighted survey crosstabs?',
      answer:
        'Yes. Packages such as survey and expss support survey weights, tables and tests. The team must select, code and maintain the workflow.',
    },
    {
      question: 'Can pandas create crosstabs?',
      answer:
        'Yes. pandas.crosstab computes frequency tables and can aggregate supplied values, but pandas alone is not a full survey-design and tab-book product.',
    },
    {
      question: 'Why pay for Tensr if R and Python are free?',
      answer:
        'Tensr packages the recurring file, weighting, banner, testing, provenance, collaboration and Office-export work into a supported product. Open-source licence cost is zero, but implementation and review time remain.',
    },
    {
      question: 'Can I inspect Tensr’s calculation?',
      answer: 'Yes. Cells link to respondents and analyses include downloadable R.',
    },
  ],
  alternatives: {
    title: 'R and Python alternatives',
    description: 'Packaged survey-analysis tools for teams that want less code maintenance.',
    entries: [
      {
        slug: null,
        name: 'Tensr',
        badge: 'Best productized workflow',
        blurb: 'Survey-native agent, provenance and generated R.',
        price: 'From £79/month',
        trial: '30 days',
      },
      {
        slug: 'spss',
        name: 'IBM SPSS Statistics',
        badge: 'General statistics',
        blurb: 'Desktop menus and syntax across a broad methods library.',
        price: 'Base subscription from US$99/user',
        trial: '14 days',
      },
      {
        slug: 'q-research-software',
        name: 'Q Research Software',
        badge: 'Desktop survey tabs',
        blurb: 'Packaged market-research tables and Office export.',
        price: 'US$3,359/user/year',
        trial: '14 days',
      },
      {
        slug: 'julius-ai',
        name: 'Julius AI',
        badge: 'General AI analyst',
        blurb: 'Conversational analysis for uploaded files, including .sav.',
        price: 'From US$16/month annually',
        trial: 'Free tier',
      },
    ],
  },
  rankBlurb:
    'The most flexible and transparent route for technical teams, with no licence fee but meaningful engineering and QA overhead.',
  rankBadge: 'Maximum flexibility',
  publicPrice: 'Free, open source',
  publicTrial: 'Not applicable',
} satisfies CompetitorCompare;

export default rPython;
