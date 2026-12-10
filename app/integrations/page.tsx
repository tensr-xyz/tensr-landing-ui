import type { Metadata } from 'next';
import { IntegrationsPage } from '@/components/paper/integrations';
import { pageCanonical } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'Connect the survey. Keep the workflow. · Tensr' },
  description:
    'Import SPSS .sav, Stata .dta, Excel, CSV, Triple-S and Parquet into Tensr. Export banner books to Excel and PowerPoint. Prolific fielding and live Qualtrics sync are coming soon.',
  alternates: {
    canonical: pageCanonical('/integrations'),
  },
};

export default function Page() {
  return <IntegrationsPage />;
}
