import type { Metadata } from 'next';
import { PricingPage } from '@/components/paper/pricing';
import { pricingQuestions } from '@/lib/plans';
import { pageCanonical } from '@/lib/site';
import { faqPageJsonLd, JsonLd } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: { absolute: 'Pay per researcher, not per table · Tensr' },
  description:
    'Founding prices for Tensr survey analysis: Pro £79/month, Pro+ £149/month, Teams £119/seat. Weighted crosstabs, banner books, sig testing and a 30-day free trial on every plan.',
  alternates: {
    canonical: pageCanonical('/pricing'),
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={faqPageJsonLd(pricingQuestions)} />
      <PricingPage />
    </>
  );
}
