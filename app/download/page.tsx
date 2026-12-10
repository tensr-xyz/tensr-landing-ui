import type { Metadata } from 'next';
import DownloadTemplate from '@/components/templates/download';
import { pageCanonical } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Get Started',
  description:
    'Get started with Tensr survey analysis in the browser: sign in, import a .sav or survey export, and build weighted banner tables.',
  alternates: {
    canonical: pageCanonical('/download'),
  },
};

export default function DownloadPage() {
  return <DownloadTemplate />;
}
