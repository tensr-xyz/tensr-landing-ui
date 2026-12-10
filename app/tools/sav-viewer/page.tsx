import type { Metadata } from 'next';
import { AppCtaLink } from '@/components/app-cta-link';
import { SavViewer } from '@/components/tools/sav-viewer';
import { mobile } from '@/components/paper/mobile';
import { APP_LOGIN, Arrow, PaperShell } from '@/components/paper/shell';
import {
  SAV_VIEWER_DESCRIPTION,
  SAV_VIEWER_PATH,
  SAV_VIEWER_TITLE,
  savViewerFaqs,
  savViewerSteps,
} from '@/lib/sav-viewer/copy';
import { pageCanonical } from '@/lib/site';
import { faqPageJsonLd, freeToolJsonLd, JsonLd } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: { absolute: SAV_VIEWER_TITLE },
  description: SAV_VIEWER_DESCRIPTION,
  alternates: { canonical: pageCanonical(SAV_VIEWER_PATH) },
  openGraph: {
    title: SAV_VIEWER_TITLE,
    description: SAV_VIEWER_DESCRIPTION,
    url: pageCanonical(SAV_VIEWER_PATH),
    type: 'website',
  },
};

const facts = [
  ['Price', 'Free'],
  ['Account needed', 'No'],
  ['Your file', 'Read in your browser'],
  ['Download as', 'Excel, CSV'],
] as const;

export default function SavViewerPage() {
  return (
    <PaperShell>
      <JsonLd
        data={freeToolJsonLd({
          name: 'Tensr .sav viewer',
          description: SAV_VIEWER_DESCRIPTION,
          path: SAV_VIEWER_PATH,
        })}
      />
      <JsonLd data={faqPageJsonLd(savViewerFaqs)} />

      <section className={`flex flex-col items-start gap-7 px-10 pt-14 pb-22 ${mobile.hero}`}>
        <p className="rounded-[999px] border border-[#14473A] px-3.5 py-1.5 text-[16px] leading-5">
          Free tool · no sign-up
        </p>
        <div className={`flex w-full items-end justify-between gap-10 ${mobile.row}`}>
          <div className="flex flex-col gap-7 mobile:gap-5">
            <h1
              className={`whitespace-pre-wrap text-[96px] leading-24 tracking-[-0.045em] ${mobile.h1}`}
            >
              Open a .sav file{'\n'}without SPSS
            </h1>
            <p className={`w-180 text-[22px] leading-8 text-[#3D6A5E] ${mobile.lede}`}>
              Drop in an SPSS data file to see every variable, its label and value labels, and the
              first rows of data. Download it as Excel or CSV with the labels kept.
            </p>
          </div>
          <dl className="w-90 shrink-0 border-t border-[#14473A] mobile:w-full">
            {facts.map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between border-b border-[#14473A33] py-3 text-[16px] leading-5"
              >
                <dt className="text-[#3D6A5E]">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`flex flex-col px-10 pb-30 ${mobile.section}`}>
        <SavViewer />

        <div className="flex gap-10 pt-18 pb-4 mobile:flex-col mobile:gap-6 mobile:pt-12">
          <h2 className="w-115 shrink-0 text-[40px] leading-11 tracking-[-0.035em] mobile:w-auto mobile:text-[32px] mobile:leading-9">
            Common questions
          </h2>
          <div className="flex grow basis-0 flex-col">
            {savViewerFaqs.map(([question, answer]) => (
              <div
                key={question}
                className="flex flex-col gap-2 border-b border-[#14473A33] py-5.5 first:pt-0"
              >
                <h3 className="text-[20px] leading-7">{question}</h3>
                <p className="text-[17px] leading-6.5 text-[#3D6A5E]">{answer}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-10 pt-14 pb-4 mobile:flex-col mobile:gap-6 mobile:pt-10">
          <h2 className="w-115 shrink-0 text-[40px] leading-11 tracking-[-0.035em] mobile:w-auto mobile:text-[32px] mobile:leading-9">
            How to open a .sav file without SPSS
          </h2>
          <ol className="flex grow basis-0 flex-col">
            {savViewerSteps.map(([title, body], index) => (
              <li key={title} className="flex gap-5 border-b border-[#14473A33] py-5.5 first:pt-0">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#14473A] text-[15px] leading-5">
                  {index + 1}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-[20px] leading-7">{title}</h3>
                  <p className="text-[17px] leading-6.5 text-[#3D6A5E]">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="flex flex-col gap-10 bg-[#14473A] px-10 pt-24 pb-26 text-[#F9F4EB] mobile:gap-6 mobile:px-5 mobile:pt-12 mobile:pb-16">
        <h2
          className={`max-w-[1100px] whitespace-pre-wrap text-[120px] leading-28 tracking-[-0.055em] ${mobile.display}`}
        >
          Need the tables,{'\n'}not just the data?
        </h2>
        <div className="flex items-end justify-between gap-10 mobile:flex-col mobile:items-stretch mobile:gap-6">
          <p className={`w-155 shrink-0 text-[20px] leading-7.5 text-[#F9F4EB]/80 ${mobile.lede}`}>
            Tensr turns the same .sav into weighted banner tables with significance letters, and
            every number traces back to the respondents behind it.
          </p>
          <AppCtaLink
            href={APP_LOGIN}
            location="sav-viewer"
            label="Start a free trial"
            className={`flex w-fit items-center gap-3 bg-[#F9F4EB] px-6.5 py-4.5 text-[20px] leading-6 text-[#14473A] ${mobile.primary}`}
          >
            Start a free trial
            <Arrow />
          </AppCtaLink>
        </div>
      </section>
    </PaperShell>
  );
}
