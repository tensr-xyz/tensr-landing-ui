import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ComparePage } from '@/components/compare/compare-page';
import { allSlugs, getCompetitor } from '@/lib/compare/registry';
import { pageCanonical } from '@/lib/site';

type Props = { params: Promise<{ competitor: string }> };

export function generateStaticParams() {
  return allSlugs().map(competitor => ({ competitor }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { competitor } = await params;
  const data = getCompetitor(competitor);
  if (!data) notFound();

  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: pageCanonical(`/compare/${data.slug}`) },
  };
}

export default async function Page({ params }: Props) {
  const { competitor } = await params;
  const data = getCompetitor(competitor);
  if (!data) notFound();
  return <ComparePage data={data} />;
}
