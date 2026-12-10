import type { Metadata } from 'next';
import { LandingPage } from '@/components/paper/landing';
import { POSITIONING } from '@/lib/plans';
import { pageCanonical } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Every number, traced to the people behind it · Tensr',
  },
  description:
    'Weighted, sig-tested tables from survey files you already have. Import .sav today. Prolific fielding, live Qualtrics sync, and Decipher and Alchemer imports are coming soon.',
  alternates: {
    canonical: pageCanonical('/'),
  },
  openGraph: {
    title: 'Every number, traced to the people behind it · Tensr',
    description: POSITIONING,
    url: pageCanonical('/'),
  },
  twitter: {
    title: 'Every number, traced to the people behind it · Tensr',
    description: POSITIONING,
  },
};

export default function HomePage() {
  return <LandingPage />;
}
