import { getMDXComponents } from '@/components/mdx';
import { DocsFrame } from '@/components/paper/docs-frame';
import { legalSource } from '@/lib/source';
import { notFound } from 'next/navigation';

export async function LegalPage({ slug }: { slug: string }) {
  const page = legalSource.getPage([slug]);
  if (!page) notFound();

  const MDX = page.data.body;
  const tree = legalSource.getPageTree();

  return (
    <DocsFrame tree={tree} navLabel="Legal">
      <article className="max-w-[760px] pb-16 mobile:pb-2">
        <h1 className="text-[48px] leading-none tracking-[-0.04em] mobile:text-[44px] mobile:leading-[46px] mobile:tracking-[-0.045em]">
          {page.data.title}
        </h1>
        {page.data.description ? (
          <p className="mt-4 text-[18px] leading-7 text-[#3D6A5E] mobile:text-[17px] mobile:leading-[26px]">
            {page.data.description}
          </p>
        ) : null}
        <div className="mt-8 flex flex-col gap-4 text-[17px] leading-7 text-[#3D6A5E] [&_a]:text-[#14473A] [&_a]:underline [&_h2]:mt-8 [&_h2]:text-[28px] [&_h2]:leading-9 [&_h2]:text-[#14473A] [&_h3]:mt-6 [&_h3]:text-[22px] [&_h3]:leading-7 [&_h3]:text-[#14473A] [&_li]:ml-5 [&_li]:list-disc">
          <MDX components={getMDXComponents()} />
        </div>
      </article>
    </DocsFrame>
  );
}
