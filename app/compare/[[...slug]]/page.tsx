import { getMDXComponents } from '@/components/mdx';
import { compareSource } from '@/lib/source';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { faqPageJsonLd, JsonLd } from '@/lib/structured-data';

type CompareRouteProps = {
  params: Promise<{ slug?: string[] }>;
};

export default async function Page(props: CompareRouteProps) {
  const params = await props.params;
  const page = compareSource.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const faqs = page.data.faqs as { question: string; answer: string }[] | undefined;

  return (
    <article className="max-w-[760px] pb-16 mobile:pb-2">
      {faqs?.length ? (
        <JsonLd data={faqPageJsonLd(faqs.map(f => [f.question, f.answer] as const))} />
      ) : null}
      <h1 className="text-[48px] leading-none tracking-[-0.04em] mobile:text-[44px] mobile:leading-[46px] mobile:tracking-[-0.045em]">
        {page.data.title}
      </h1>
      {page.data.description ? (
        <p className="mt-4 text-[18px] leading-7 text-[#3D6A5E] mobile:text-[17px] mobile:leading-[26px]">
          {page.data.description}
        </p>
      ) : null}
      <div className="mt-8 flex flex-col gap-4 text-[17px] leading-7 text-[#3D6A5E] [&_a]:text-[#14473A] [&_a]:underline [&_h2]:mt-8 [&_h2]:text-[28px] [&_h2]:leading-9 [&_h2]:text-[#14473A] [&_h2]:no-underline [&_h2_a]:no-underline [&_h3]:mt-6 [&_h3]:text-[22px] [&_h3]:leading-7 [&_h3]:text-[#14473A] [&_li]:ml-5 [&_li]:list-disc [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-[#14473A33] [&_td]:px-3 [&_td]:py-2 [&_td]:align-top [&_th]:border [&_th]:border-[#14473A33] [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:text-[#14473A]">
        <MDX
          components={getMDXComponents({
            a: createRelativeLink(compareSource, page),
          })}
        />
      </div>
    </article>
  );
}

export function generateStaticParams() {
  return compareSource.generateParams();
}

export async function generateMetadata(props: CompareRouteProps): Promise<Metadata> {
  const params = await props.params;
  const page = compareSource.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    alternates: {
      canonical: `https://www.tensr.xyz${page.url}`,
    },
  };
}
