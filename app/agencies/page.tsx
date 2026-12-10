import type { Metadata } from 'next';
import { AgenciesPage } from '@/components/paper/agencies';
import { pageCanonical } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'Stop rebuilding the same tables every wave · Tensr' },
  description:
    'Tensr for market research agencies and DP/tabs teams: reuse banner specs across tracker waves, weighted significance-tested crosstabs, and Excel/PowerPoint deliverables without rebuilding syntax each time.',
  alternates: {
    canonical: pageCanonical('/agencies'),
  },
};

export default function Page() {
  return <AgenciesPage />;
}
