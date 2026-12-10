import type { Metadata } from 'next';
import { CompareIndexPage } from '@/components/compare/compare-index-page';
import { COMPARE_INDEX } from '@/lib/compare/registry';
import { pageCanonical } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: `${COMPARE_INDEX.title} · Tensr` },
  description: COMPARE_INDEX.description,
  alternates: { canonical: pageCanonical('/compare') },
};

export default function Page() {
  return <CompareIndexPage data={COMPARE_INDEX} />;
}
