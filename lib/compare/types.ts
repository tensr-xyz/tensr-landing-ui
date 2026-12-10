export type TensrStatus = 'live' | 'rolling_out';

export type CompareRow = {
  feature: string;
  tensr: string;
  tensrStatus: TensrStatus;
  competitor: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type AlternativeEntry = {
  slug: string | null;
  name: string;
  badge: string;
  blurb: string;
  price: string;
  trial: string;
  href?: string;
};

export type RankedTool = {
  slug: string | null;
  name: string;
  badge: string;
  blurb: string;
  price: string;
  trial: string;
};

export type CompetitorCompare = {
  slug: string;
  name: string;
  shortName: string;
  tag: string;
  title: string;
  description: string;
  checked: string;
  heroHeadline: [string, string];
  heroSummary: string;
  summaryTable: [string, string][];
  priceFootnote: string;
  rows: CompareRow[];
  whySwitch: { title: string; body: string };
  movingOver: { title: string; body: string };
  cta: { headline: [string, string]; body: string; button: string };
  sources: { label: string; href: string }[];
  faqs: Faq[];
  alternatives: {
    title: string;
    description: string;
    entries: AlternativeEntry[];
  };
  rankBlurb: string;
  rankBadge: string;
  publicPrice: string;
  publicTrial: string;
};

export type CompareIndex = {
  title: string;
  description: string;
  checked: string;
  lastUpdated: string;
  criteria: [string, string][];
  ranked: RankedTool[];
  faqs: Faq[];
};
