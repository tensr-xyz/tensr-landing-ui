import type { Metadata } from 'next';
import { LegalPage } from '@/components/paper/legal-page';
import { pageCanonical } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Tensr Inc. collects, uses, stores and safeguards personal information when you use tensr.xyz and related services.',
  alternates: {
    canonical: pageCanonical('/privacy'),
  },
};

export default function Page() {
  return <LegalPage slug="privacy" />;
}
