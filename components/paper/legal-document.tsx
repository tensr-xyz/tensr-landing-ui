import Link from 'next/link';
import type { ReactNode } from 'react';
import { mobile } from '@/components/paper/mobile';
import { PaperShell } from '@/components/paper/shell';
import { LEGAL_LAST_UPDATED } from '@/lib/legal';

export type LegalFact = { label: string; value: ReactNode };
export type LegalNavItem = { id: string; label: string };
export type LegalRow = { label: string; body: ReactNode };
export type LegalProviderRow = { name: string; whatFor: string; where: string };
export type LegalSection = {
  id: string;
  title: string;
  body?: ReactNode;
  rows?: LegalRow[];
  providerRows?: LegalProviderRow[];
  callout?: ReactNode;
  afterRows?: ReactNode;
};

export function LegalDocument({
  title,
  intro,
  facts,
  nav,
  sections,
  contactEmail,
}: {
  title: string;
  intro: string;
  facts: LegalFact[];
  nav: LegalNavItem[];
  sections: LegalSection[];
  contactEmail: string;
}) {
  return (
    <PaperShell>
      <header
        className={`flex flex-col gap-6 border-b border-[#14473A] px-10 pt-14 pb-12 ${mobile.hero}`}
      >
        <p className="w-fit rounded-[999px] border border-[#14473A] px-3.5 py-1.5 text-[16px] leading-5">
          Legal
        </p>
        <div className={`flex items-end justify-between gap-10 ${mobile.row}`}>
          <div className="flex min-w-0 flex-col gap-5">
            <h1 className={`text-[96px] leading-none tracking-[-0.045em] ${mobile.h1}`}>{title}</h1>
            <p className={`max-w-[720px] text-[22px] leading-8 text-[#3D6A5E] ${mobile.lede}`}>
              {intro}
            </p>
          </div>
          <dl className="w-[360px] shrink-0 border-t border-[#14473A] mobile:w-full">
            {facts.map(fact => (
              <div
                key={fact.label}
                className="flex justify-between gap-4 border-b border-[#14473A33] py-3 text-[16px] leading-5"
              >
                <dt className="text-[#3D6A5E]">{fact.label}</dt>
                <dd className="text-right">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div
        className={`flex items-start gap-[120px] px-10 pt-14 pb-[120px] mobile:flex-col mobile:gap-10 ${mobile.section}`}
      >
        <nav
          aria-label="On this page"
          className="hidden w-[280px] shrink-0 flex-col gap-3 lg:sticky lg:top-6 lg:flex"
        >
          <p className="border-b border-[#14473A33] pb-2 text-[14px] leading-5 text-[#3D6A5E]">
            On this page
          </p>
          {nav.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`text-[16px] leading-5 ${index === 0 ? 'text-[#14473A]' : 'text-[#3D6A5E] hover:text-[#14473A]'}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex w-full flex-col gap-3 border-b border-[#14473A33] pb-4 lg:hidden">
          <p className="text-[14px] leading-5 text-[#3D6A5E]">On this page</p>
          {nav.map(item => (
            <a key={item.id} href={`#${item.id}`} className="text-[16px] leading-5 text-[#3D6A5E]">
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex w-full max-w-[760px] flex-col gap-12">
          {sections.map(section => (
            <section key={section.id} id={section.id} className="flex scroll-mt-8 flex-col gap-3.5">
              <h2 className="text-[28px] leading-[34px] tracking-[-0.02em]">{section.title}</h2>
              {section.body ? (
                <div className="text-[17px] leading-7 text-[#3D6A5E] [&_a]:underline">
                  {section.body}
                </div>
              ) : null}
              {section.rows ? (
                <div className="border-t border-[#14473A]">
                  {section.rows.map(row => (
                    <div
                      key={row.label}
                      className="flex gap-6 border-b border-[#14473A33] py-3.5 mobile:flex-col mobile:gap-1"
                    >
                      <p className="w-[200px] shrink-0 text-[16px] leading-6">{row.label}</p>
                      <div className="min-w-0 text-[16px] leading-6 text-[#3D6A5E]">{row.body}</div>
                    </div>
                  ))}
                </div>
              ) : null}
              {section.providerRows ? (
                <div className="border-t border-[#14473A]">
                  <div className="flex gap-6 border-b border-[#14473A33] py-3 text-[14px] leading-5 text-[#3D6A5E] mobile:hidden">
                    <p className="w-[200px] shrink-0">Provider</p>
                    <p className="w-[300px] shrink-0">What for</p>
                    <p>Where</p>
                  </div>
                  {section.providerRows.map(row => (
                    <div
                      key={row.name}
                      className="flex gap-6 border-b border-[#14473A33] py-3.5 mobile:flex-col mobile:gap-1"
                    >
                      <p className="w-[200px] shrink-0 text-[16px] leading-6">{row.name}</p>
                      <p className="w-[300px] shrink-0 text-[16px] leading-6 text-[#3D6A5E] mobile:w-auto">
                        {row.whatFor}
                      </p>
                      <p className="text-[16px] leading-6 text-[#3D6A5E]">{row.where}</p>
                    </div>
                  ))}
                </div>
              ) : null}
              {section.callout ? (
                <div className="border border-[#14473A] px-5 py-4 text-[16px] leading-6 [&_a]:underline">
                  {section.callout}
                </div>
              ) : null}
              {section.afterRows ? (
                <div className="text-[17px] leading-7 text-[#3D6A5E] [&_a]:underline">
                  {section.afterRows}
                </div>
              ) : null}
            </section>
          ))}
        </div>
      </div>

      <span className="sr-only">
        Last updated {LEGAL_LAST_UPDATED}. Contact {contactEmail}.
      </span>
    </PaperShell>
  );
}

export function MailLink({ email }: { email: string }) {
  return (
    <Link href={`mailto:${email}`} className="underline">
      {email}
    </Link>
  );
}
