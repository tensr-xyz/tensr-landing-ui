import type { Metadata } from 'next';
import { LegalPage } from '@/components/paper/legal-page';
import { pageCanonical } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms governing use of Tensr Inc. services at tensr.xyz, including accounts, acceptable use and dispute resolution.',
  alternates: {
    canonical: pageCanonical('/terms'),
  },
};

export default function Page() {
  return <LegalPage slug="terms" />;
}
