import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AlternativesPage } from '@/components/compare/alternatives-page';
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
    title: { absolute: `${data.alternatives.title} · Tensr` },
    description: data.alternatives.description,
    alternates: { canonical: pageCanonical(`/alternatives/${data.slug}`) },
  };
}

export default async function Page({ params }: Props) {
  const { competitor } = await params;
  const data = getCompetitor(competitor);
  if (!data) notFound();
  return <AlternativesPage data={data} />;
}
