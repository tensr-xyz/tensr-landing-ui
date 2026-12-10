import Link from 'next/link';
import { AppCtaLink } from '@/components/app-cta-link';
import { mobile } from '@/components/paper/mobile';
import { APP_LOGIN, Arrow, PaperShell, SectionRule } from '@/components/paper/shell';
import type { CompetitorCompare } from '@/lib/compare/types';
import { faqPageJsonLd, JsonLd } from '@/lib/structured-data';

function tensrCell(row: CompetitorCompare['rows'][number]): string {
  return row.tensrStatus === 'rolling_out' ? 'Rolling out' : row.tensr;
}

export function ComparePage({ data }: { data: CompetitorCompare }) {
  return (
    <PaperShell>
      <JsonLd data={faqPageJsonLd(data.faqs.map(f => [f.question, f.answer] as const))} />

      <section className={`flex flex-col items-start gap-7 px-10 pt-14 pb-22 ${mobile.hero}`}>
        <p className="rounded-[999px] border border-[#14473A] px-3.5 py-1.5 text-[16px] leading-5">
          {data.tag}
        </p>
        <div className={`flex w-full items-end justify-between gap-10 ${mobile.row}`}>
          <div className="flex flex-col gap-7 mobile:gap-5">
            <h1
              className={`whitespace-pre-wrap text-[96px] leading-24 tracking-[-0.045em] ${mobile.h1}`}
            >
              {data.heroHeadline[0]}
              {'\n'}
              {data.heroHeadline[1]}
            </h1>
            <p className={`w-180 text-[22px] leading-8 text-[#3D6A5E] ${mobile.lede}`}>
              {data.heroSummary}
            </p>
          </div>
          <dl className="w-90 shrink-0 border-t border-[#14473A] mobile:w-full">
            {data.summaryTable.map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between gap-4 border-b border-[#14473A33] py-3 text-[16px] leading-5"
              >
                <dt className="text-[#3D6A5E]">{label}</dt>
                <dd className="text-right">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`flex flex-col px-10 pb-30 ${mobile.section}`}>
        <SectionRule left="Side by side" right={data.priceFootnote} />

        <div className="flex border-b border-[#14473A] pt-4.5 pb-3.5 mobile:hidden">
          <div className="w-100 shrink-0" />
          <p className="grow basis-0 pr-8 text-[24px] leading-7.5 tracking-[-0.02em]">Tensr</p>
          <p className="grow basis-0 text-[24px] leading-7.5 tracking-[-0.02em] text-[#3D6A5E]">
            {data.name}
          </p>
        </div>

        <div className="flex flex-col">
          {data.rows.map(row => (
            <div
              key={row.feature}
              className="grid grid-cols-[400px_1fr_1fr] border-b border-[#14473A33] py-5 mobile:grid-cols-1 mobile:gap-2 mobile:py-4"
            >
              <p className="text-[18px] leading-6.5">{row.feature}</p>
              <div className="pr-8 mobile:pr-0">
                <p className="hidden text-[13px] leading-4 text-[#3D6A5E] mobile:mb-1 mobile:block">
                  Tensr
                </p>
                <p className="text-[17px] leading-6.5">{tensrCell(row)}</p>
              </div>
              <div>
                <p className="hidden text-[13px] leading-4 text-[#3D6A5E] mobile:mb-1 mobile:block">
                  {data.name}
                </p>
                <p className="text-[17px] leading-6.5 text-[#3D6A5E]">{row.competitor}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={`flex gap-10 pt-14 pb-2 ${mobile.row}`}>
          <div className="flex grow basis-0 flex-col gap-3.5">
            <h2 className="text-[32px] leading-9.5 tracking-[-0.03em] mobile:text-[24px] mobile:leading-8">
              {data.whySwitch.title}
            </h2>
            <p className="text-[18px] leading-7 text-[#3D6A5E]">{data.whySwitch.body}</p>
          </div>
          <div className="flex grow basis-0 flex-col gap-3.5">
            <h2 className="text-[32px] leading-9.5 tracking-[-0.03em] mobile:text-[24px] mobile:leading-8">
              {data.movingOver.title}
            </h2>
            <p className="text-[18px] leading-7 text-[#3D6A5E]">{data.movingOver.body}</p>
          </div>
        </div>

        {data.sources.length > 0 ? (
          <p className="mt-10 text-[15px] leading-6 text-[#3D6A5E]">
            Sources (checked {data.checked}):{' '}
            {data.sources.map((source, index) => (
              <span key={source.href}>
                {index > 0 ? ', ' : null}
                <Link href={source.href} className="underline">
                  {source.label}
                </Link>
              </span>
            ))}
            .
          </p>
        ) : null}

        {data.faqs.length > 0 ? (
          <div className="mt-16 flex gap-10 mobile:mt-12 mobile:flex-col mobile:gap-6">
            <h2 className="w-115 shrink-0 text-[40px] leading-11 tracking-[-0.035em] mobile:w-auto mobile:text-[28px] mobile:leading-8">
              Common questions
            </h2>
            <div className="flex grow flex-col">
              {data.faqs.map(faq => (
                <div
                  key={faq.question}
                  className="flex flex-col gap-2 border-b border-[#14473A33] py-5.5 first:pt-0"
                >
                  <h3 className="text-[20px] leading-7">{faq.question}</h3>
                  <p className="text-[17px] leading-6.5 text-[#3D6A5E]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <p className="mt-10 text-[15px] leading-6 text-[#3D6A5E]">
          Looking for a shortlist? See{' '}
          <Link href={`/alternatives/${data.slug}`} className="underline">
            {data.alternatives.title}
          </Link>{' '}
          or the{' '}
          <Link href="/compare" className="underline">
            best crosstab software ranking
          </Link>
          .
        </p>
      </section>

      <section className="flex flex-col gap-10 bg-[#14473A] px-10 pt-24 pb-26 text-[#F9F4EB] mobile:gap-6 mobile:px-5 mobile:pt-12 mobile:pb-16">
        <h2
          className={`max-w-[1100px] whitespace-pre-wrap text-[120px] leading-28 tracking-[-0.055em] ${mobile.display}`}
        >
          {data.cta.headline[0]}
          {'\n'}
          {data.cta.headline[1]}
        </h2>
        <div className={`flex items-end justify-between gap-10 ${mobile.row}`}>
          <p className={`w-155 text-[20px] leading-7.5 text-[#F9F4EB]/85 ${mobile.lede}`}>
            {data.cta.body}
          </p>
          <AppCtaLink
            href={APP_LOGIN}
            location={`compare_${data.slug}`}
            label={data.cta.button}
            className={`inline-flex items-center gap-3 bg-[#F9F4EB] px-6.5 py-4.5 text-[20px] leading-6 text-[#14473A] ${mobile.primary}`}
          >
            {data.cta.button}
            <Arrow />
          </AppCtaLink>
        </div>
      </section>
    </PaperShell>
  );
}
