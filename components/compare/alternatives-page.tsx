import Link from 'next/link';
import { AppCtaLink } from '@/components/app-cta-link';
import { mobile } from '@/components/paper/mobile';
import { APP_LOGIN, PaperShell } from '@/components/paper/shell';
import type { CompetitorCompare } from '@/lib/compare/types';
import { faqPageJsonLd, JsonLd } from '@/lib/structured-data';

export function AlternativesPage({ data }: { data: CompetitorCompare }) {
  const { alternatives } = data;

  return (
    <PaperShell>
      <JsonLd data={faqPageJsonLd(data.faqs.map(f => [f.question, f.answer] as const))} />

      <section
        className={`flex flex-col gap-6 border-b border-[#14473A] px-10 pt-14 pb-12 ${mobile.hero}`}
      >
        <p className="w-fit rounded-[999px] border border-[#14473A] px-3.5 py-1.5 text-[16px] leading-5">
          Alternatives
        </p>
        <div className={`flex items-end justify-between gap-10 ${mobile.row}`}>
          <div className="flex flex-col gap-5">
            <h1 className={`text-[96px] leading-24 tracking-[-0.045em] ${mobile.h1}`}>
              {alternatives.title}
            </h1>
            <p className={`w-180 text-[22px] leading-8 text-[#3D6A5E] ${mobile.lede}`}>
              {alternatives.description}
            </p>
          </div>
          <dl className="w-90 shrink-0 border-t border-[#14473A] mobile:w-full">
            <div className="flex justify-between border-b border-[#14473A33] py-3 text-[16px] leading-5">
              <dt className="text-[#3D6A5E]">Tools compared</dt>
              <dd>{alternatives.entries.length}</dd>
            </div>
            <div className="flex justify-between border-b border-[#14473A33] py-3 text-[16px] leading-5">
              <dt className="text-[#3D6A5E]">Checked</dt>
              <dd>{data.checked}</dd>
            </div>
            <div className="flex justify-between border-b border-[#14473A33] py-3 text-[16px] leading-5">
              <dt className="text-[#3D6A5E]">Full side by side</dt>
              <dd>
                <Link href={`/compare/${data.slug}`} className="underline">
                  Tensr vs {data.shortName} →
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className={`flex flex-col px-10 pt-14 pb-24 ${mobile.section}`}>
        <div className="flex justify-between gap-4 border-b border-[#14473A] pb-3.5 text-[14px] leading-5 text-[#3D6A5E] mobile:flex-col">
          <p>Ranked for market research teams running weighted tab books</p>
          <p>Prices from each vendor&apos;s public pricing page</p>
        </div>

        {alternatives.entries.map((entry, index) => {
          const rank = index + 1;
          const isFirst = rank === 1;
          const compareHref =
            entry.slug === null ? undefined : (entry.href ?? `/compare/${entry.slug}`);

          if (isFirst) {
            return (
              <article
                key={entry.name}
                className="flex items-start gap-10 bg-[#14473A] px-8 py-9 text-[#F5F1E8] mobile:flex-col mobile:gap-6 mobile:px-5 mobile:py-7"
              >
                <p className="w-20 shrink-0 text-[64px] leading-16 tracking-[-0.04em] mobile:w-auto mobile:text-[48px] mobile:leading-12">
                  {rank}
                </p>
                <div className="flex grow flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-[36px] leading-10 tracking-[-0.02em] mobile:text-[28px] mobile:leading-8">
                      {entry.name}
                    </h2>
                    <span className="rounded-[999px] border border-[#F5F1E8] px-3 py-1 text-[14px] leading-4.5">
                      {entry.badge}
                    </span>
                  </div>
                  <p className="max-w-[640px] text-[17px] leading-7 text-[#F5F1E8]/80">
                    {entry.blurb}
                  </p>
                </div>
                <div className="flex w-75 shrink-0 flex-col gap-3 mobile:w-full">
                  <div className="flex justify-between border-b border-[#F5F1E833] pb-2.5 text-[15px] leading-5">
                    <span className="text-[#F5F1E8]/80">Price</span>
                    <span>{entry.price}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#F5F1E833] pb-2.5 text-[15px] leading-5">
                    <span className="text-[#F5F1E8]/80">Trial</span>
                    <span>{entry.trial}</span>
                  </div>
                  <AppCtaLink
                    href={APP_LOGIN}
                    location={`alternatives_${data.slug}`}
                    label="Start a free trial"
                    className="bg-[#F5F1E8] px-4 py-3 text-center text-[15px] leading-5 text-[#14473A]"
                  >
                    Start a free trial →
                  </AppCtaLink>
                </div>
              </article>
            );
          }

          return (
            <article
              key={entry.name}
              className="flex items-start gap-10 border-b border-[#14473A33] p-8 mobile:flex-col mobile:gap-5 mobile:px-0 mobile:py-7"
            >
              <p className="w-20 shrink-0 text-[48px] leading-13 tracking-[-0.04em] mobile:w-auto mobile:text-[36px] mobile:leading-10">
                {rank}
              </p>
              <div className="flex grow flex-col gap-2.5">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-[28px] leading-8.5 tracking-[-0.02em] mobile:text-[22px] mobile:leading-7">
                    {entry.name}
                  </h2>
                  <span className="rounded-[999px] border border-[#14473A55] px-3 py-1 text-[14px] leading-4.5 text-[#3D6A5E]">
                    {entry.badge}
                  </span>
                </div>
                <p className="max-w-[640px] text-[16px] leading-6.5 text-[#3D6A5E]">
                  {entry.blurb}
                </p>
              </div>
              <div className="flex w-75 shrink-0 flex-col gap-2.5 mobile:w-full">
                <div className="flex justify-between border-b border-[#14473A22] pb-2.5 text-[15px] leading-5">
                  <span className="text-[#3D6A5E]">Price</span>
                  <span>{entry.price}</span>
                </div>
                <div className="flex justify-between border-b border-[#14473A22] pb-2.5 text-[15px] leading-5">
                  <span className="text-[#3D6A5E]">Trial</span>
                  <span>{entry.trial}</span>
                </div>
                {compareHref ? (
                  <Link href={compareHref} className="text-[15px] leading-5 underline">
                    Tensr vs {entry.name} →
                  </Link>
                ) : null}
              </div>
            </article>
          );
        })}

        <div className="mt-14 flex gap-30 mobile:mt-10 mobile:flex-col mobile:gap-5">
          <h2 className="w-80 shrink-0 text-[28px] leading-8.5 tracking-[-0.02em] mobile:w-auto">
            How we ranked them
          </h2>
          <p className="max-w-[760px] text-[17px] leading-7 text-[#3D6A5E]">
            We build Tensr, so it&apos;s first, and we say so. The others are ranked on what agency
            teams told us matters for tab books: weighting and significance, how fast a banner book
            comes together, whether you can check where a number came from, team working, and price.
            Facts come from each vendor&apos;s public site and were checked {data.checked}.
          </p>
        </div>
      </section>
    </PaperShell>
  );
}
