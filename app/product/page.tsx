import type { Metadata } from 'next';
import { ProductPage } from '@/components/paper/product';
import { pageCanonical } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'From raw responses to the client deck, in one place · Tensr' },
  description:
    'Tensr product: import SPSS .sav and survey exports, rake weights, build significance-tested banner tables and tab books, code open ends, and export to Excel and PowerPoint with every cell traced to respondents.',
  alternates: {
    canonical: pageCanonical('/product'),
  },
};

export default function Page() {
  return <ProductPage />;
}
