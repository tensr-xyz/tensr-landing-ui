import { compareLlms, compareSource } from '@/lib/source';
import { notFound } from 'next/navigation';

type MarkdownRouteProps = {
  params: Promise<{ slug?: string[] }>;
};

export const revalidate = false;

export async function GET(_req: Request, { params }: MarkdownRouteProps) {
  const { slug } = await params;
  const slugs = slug?.slice(0, -1) ?? [];
  if (slugs.at(-1) === 'index') slugs.pop();

  const page = compareSource.getPage(slugs);
  if (!page) notFound();

  return new Response(await compareLlms.page(page), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
}

export function generateStaticParams() {
  return compareSource.generateParams().map(item => ({
    ...item,
    slug: [...item.slug, 'content.md'],
  }));
}
