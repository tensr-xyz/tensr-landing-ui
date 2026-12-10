'use client';

import Link from 'next/link';
import { useState } from 'react';
import { mobile } from '@/components/paper/mobile';
import { SwipeRow } from '@/components/paper/swipe-row';
import { APP_LOGIN, Arrow, PaperShell, SectionRule } from '@/components/paper/shell';
import { plans, pricingQuestions } from '@/lib/plans';

const rows: { feature: string; pro: string; plus: string; teams: string }[] = [
  { feature: 'Price, monthly', pro: '£79', plus: '£149', teams: '£119 / seat' },
  { feature: 'Price, annual monthly equivalent', pro: '£63', plus: '£119', teams: '£95 / seat' },
  { feature: 'Agent runs / month', pro: '1,200', plus: '5,000', teams: '10,000' },
  { feature: 'Reports / month', pro: '300', plus: '1,200', teams: '3,000' },
  { feature: 'Rows per dataset', pro: '1,000,000', plus: '1,000,000', teams: '1,000,000' },
  { feature: 'Seats', pro: '1', plus: '1', teams: '3 minimum' },
];

/** Dark pill on light cards; light pill on the dark Pro+ card. */
function FoundingPriceNote({ onDark }: { onDark?: boolean }) {
  return (
    <div className="mt-1.5 flex flex-wrap items-center gap-2">
      <span
        className={`rounded-[999px] px-2.5 py-[3px] text-[13px] leading-[18px] ${
          onDark ? 'bg-[#F9F4EB] text-[#14473A]' : 'bg-[#14473A] text-[#F9F4EB]'
        }`}
      >
        Founding price
      </span>
      <span
        className={`text-[14px] leading-[18px] ${onDark ? 'text-[#F9F4EB]/75' : 'text-[#3D6A5E]'}`}
      >
        Kept while you stay subscribed
      </span>
    </div>
  );
}

export function PricingPage() {
  const [annual, setAnnual] = useState(true);

  return (
    <PaperShell>
      <section className={`flex flex-col gap-7 px-10 pb-16 pt-14 ${mobile.hero}`}>
        <p className="w-fit rounded-[999px] border border-[#14473A] px-3.5 py-1.5 text-[16px] leading-5 text-[#14473A] mobile:text-[15px]">
          <span className="mobile:hidden">Founding prices · 30-day free trial on every plan</span>
          <span className="hidden mobile:inline">Founding prices · 30-day free trial</span>
        </p>
        <div className={`flex items-end justify-between gap-10 ${mobile.row}`}>
          <div className="flex flex-col gap-7 mobile:gap-5">
            <h1
              className={`whitespace-pre-wrap text-[96px] leading-24 tracking-[-0.045em] ${mobile.h1}`}
            >
              Pay per researcher,{'\n'}not per table
            </h1>
            <p className={`w-175 text-[22px] leading-8 text-[#3D6A5E] ${mobile.lede}`}>
              Every plan gets weighted tables, banner books, sig testing and the agent. Pick the one
              that matches how much you lean on it. Prices are in pounds.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1 border border-[#14473A] p-1 mobile:w-full">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`px-4.5 py-2.5 text-[16px] leading-5 mobile:min-h-11 mobile:flex-1 ${annual ? '' : 'bg-[#14473A] text-[#F9F4EB]'}`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`flex items-center gap-2.5 px-4.5 py-2.5 text-[16px] leading-5 mobile:min-h-11 mobile:flex-1 mobile:justify-center ${annual ? 'bg-[#14473A] text-[#F9F4EB]' : ''}`}
            >
              Annual
              <span className="bg-[#C9B48F] px-1.75 py-0.5 text-[13px] leading-4 text-[#14473A]">
                20% off
              </span>
            </button>
          </div>
        </div>
      </section>

      <section className={`flex flex-col gap-4 px-10 pb-20 ${mobile.section}`}>
        <div className="flex items-center justify-between gap-10 border border-[#14473A] px-9 py-7 mobile:flex-col mobile:items-stretch mobile:gap-6 mobile:px-5">
          <div className="flex items-center gap-10 mobile:flex-col mobile:items-start mobile:gap-5">
            <div className="mobile:w-full mobile:border-b mobile:border-[#14473A33] mobile:pb-4">
              <p className="text-[30px] leading-9 tracking-[-0.02em]">Trial</p>
              <p className="text-[15px] leading-5 text-[#3D6A5E]">
                £0 for 30 days · no card needed
              </p>
            </div>
            <div className="h-14 w-px bg-[#14473A33] mobile:hidden" />
            <div className="flex gap-8 mobile:grid mobile:w-full mobile:grid-cols-2 mobile:gap-4">
              {[
                ['5 datasets', '100,000 rows each'],
                ['150', 'tables a month'],
                ['150', 'agent runs'],
                ['150', 'reports'],
                ['8 an hour', 'agent run limit'],
              ].map(([title, note]) => (
                <div key={note}>
                  <p className="text-[22px] leading-7 tracking-[-0.02em]">{title}</p>
                  <p className="text-[14px] leading-4.5 text-[#3D6A5E]">{note}</p>
                </div>
              ))}
            </div>
          </div>
          <Link
            href={APP_LOGIN}
            className={`flex h-14 shrink-0 items-center gap-3 border border-[#14473A] px-6 text-[17px] leading-5.5 ${mobile.secondary}`}
          >
            Start free trial
            <Arrow />
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-2 mobile:hidden">
          {plans.map(plan => {
            const price = annual ? plan.annual : plan.monthly;
            const onDark = plan.name === 'Pro+';
            return (
              <article
                key={plan.name}
                className={`flex flex-col gap-6 p-8 ${onDark ? 'bg-[#14473A] text-[#F9F4EB]' : 'bg-[#EEE8DC]'}`}
              >
                <div>
                  <h2 className="text-[30px] leading-9 tracking-[-0.02em]">{plan.name}</h2>
                  <p className="mt-3 text-[56px] leading-none tracking-[-0.04em]">
                    £{price}
                    <span
                      className={`text-[18px] tracking-normal ${onDark ? 'text-[#D5E4DC]' : 'text-[#3D6A5E]'}`}
                    >
                      {plan.perSeat ? ' / seat' : ''}
                    </span>
                  </p>
                  <p
                    className={`mt-2 text-[15px] leading-5 ${onDark ? 'text-[#D5E4DC]' : 'text-[#3D6A5E]'}`}
                  >
                    {annual
                      ? `£${plan.year}${plan.perSeat ? ' a seat' : ''} billed annually`
                      : 'Billed monthly'}
                  </p>
                  <FoundingPriceNote onDark={onDark} />
                </div>
                <ul
                  className={`flex flex-col gap-2 text-[16px] leading-6 ${onDark ? 'text-[#F9F4EB]' : 'text-[#3D6A5E]'}`}
                >
                  {plan.lines.map(line => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <Link
                  href={APP_LOGIN}
                  className={`mt-auto flex h-14 items-center justify-center text-[17px] leading-5.5 ${
                    onDark
                      ? 'border border-[#F9F4EB] text-[#F9F4EB]'
                      : 'bg-[#14473A] text-[#F9F4EB]'
                  }`}
                >
                  Get started
                </Link>
              </article>
            );
          })}
        </div>
        <div className="hidden mobile:-mx-5 mobile:block">
          <SwipeRow>
            {plans.map(plan => {
              const price = annual ? plan.annual : plan.monthly;
              const onDark = plan.name === 'Pro+';
              return (
                <article
                  key={plan.name}
                  className={`flex min-h-[420px] w-[324px] max-w-full flex-col gap-4 p-5 ${onDark ? 'bg-[#14473A] text-[#F9F4EB]' : 'bg-[#EEE8DC]'}`}
                >
                  <div>
                    <h2 className="text-[28px] leading-8 tracking-[-0.02em]">{plan.name}</h2>
                    <p className="mt-3 text-[52px] leading-none tracking-[-0.04em]">
                      £{price}
                      <span
                        className={`text-[16px] tracking-normal ${onDark ? 'text-[#D5E4DC]' : 'text-[#3D6A5E]'}`}
                      >
                        {plan.perSeat ? ' / seat' : ''}
                      </span>
                    </p>
                    <p
                      className={`mt-2 text-[15px] leading-5 ${onDark ? 'text-[#D5E4DC]' : 'text-[#3D6A5E]'}`}
                    >
                      {annual
                        ? `£${plan.year}${plan.perSeat ? ' a seat' : ''} billed annually`
                        : 'Billed monthly'}
                    </p>
                    <FoundingPriceNote onDark={onDark} />
                  </div>
                  <div
                    className={`border-t ${onDark ? 'border-[#F9F4EB33]' : 'border-[#14473A33]'}`}
                  />
                  <ul
                    className={`flex flex-col gap-2 text-[15px] leading-5 ${onDark ? 'text-[#F9F4EB]' : 'text-[#3D6A5E]'}`}
                  >
                    {plan.lines.map(line => (
                      <li key={line}>✓ {line}</li>
                    ))}
                  </ul>
                  <Link
                    href={APP_LOGIN}
                    className={`mt-auto flex h-14 items-center justify-center border text-[17px] leading-5.5 ${onDark ? 'border-[#F9F4EB] text-[#F9F4EB]' : 'border-[#14473A]'}`}
                  >
                    Get started
                  </Link>
                </article>
              );
            })}
          </SwipeRow>
        </div>

        <div className="flex items-center justify-between bg-[#14473A] px-9 py-7 text-[#F9F4EB] mobile:flex-col mobile:items-stretch mobile:gap-5 mobile:bg-[#C9B48F] mobile:px-5 mobile:text-[#14473A]">
          <div>
            <p className="text-[30px] leading-9 tracking-[-0.02em]">Agencies</p>
            <p className="text-[16px] leading-6 text-[#BFD3C8] mobile:text-[#3D6A5E]">
              Bigger teams, procurement paperwork or questions about data and security. Email
              help@tensr.xyz and we&apos;ll scope it around how you work.
            </p>
          </div>
          <Link
            href="/demo"
            className="border border-[#F9F4EB] px-6 py-3 text-center text-[17px] leading-5.5 mobile:flex mobile:h-14 mobile:items-center mobile:justify-center mobile:border-0 mobile:bg-[#14473A] mobile:text-[#F9F4EB]"
          >
            Talk to us
          </Link>
        </div>
      </section>

      <section className={`flex flex-col gap-10 px-10 pb-20 ${mobile.section}`}>
        <SectionRule left="Compare plans" right="What's in each plan" />
        <h2 className={`text-[56px] leading-14.5 tracking-[-0.04em] ${mobile.h2}`}>
          What&apos;s in each plan
        </h2>
        <p className={`max-w-[720px] text-[18px] leading-7 text-[#3D6A5E] ${mobile.lede}`}>
          The analysis is the same on every plan. The difference is how much you use the agent, and
          working as a team.
        </p>
        <div className="border-t border-[#14473A] mobile:hidden">
          <div className="grid grid-cols-4 py-3 text-[15px] leading-5 text-[#3D6A5E]">
            <span />
            <span>Pro</span>
            <span>Pro+</span>
            <span>Teams</span>
          </div>
          {rows.map(row => (
            <div
              key={row.feature}
              className="grid grid-cols-4 border-t border-[#14473A33] py-4 text-[16px] leading-6"
            >
              <span>{row.feature}</span>
              <span>{row.pro}</span>
              <span>{row.plus}</span>
              <span>{row.teams}</span>
            </div>
          ))}
        </div>
        <div className="hidden border-t border-[#14473A] mobile:block">
          <div className="grid grid-cols-3 py-3 text-[13px] leading-4 text-[#3D6A5E]">
            <span>Pro</span>
            <span>Pro+</span>
            <span>Teams</span>
          </div>
          {rows.map(row => (
            <div key={row.feature} className="border-t border-[#14473A33] py-3">
              <p className="mb-2 text-[15px] leading-5">{row.feature}</p>
              <div className="grid grid-cols-3 text-[15px] leading-5">
                <span>{row.pro}</span>
                <span>{row.plus}</span>
                <span>{row.teams}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={`flex flex-col gap-8 px-10 pb-24 ${mobile.section}`}>
        <SectionRule left="Questions" right="Pricing questions" />
        <PricingQuestions />
      </section>

      <section className="flex flex-col gap-10 bg-[#14473A] px-10 pb-26 pt-24 text-[#F9F4EB] mobile:gap-8 mobile:px-5 mobile:pt-12 mobile:pb-16">
        <h2 className={`text-[96px] leading-24 tracking-[-0.045em] ${mobile.display}`}>
          Bring a .sav. Leave with the tables.
        </h2>
        <Link
          href="/demo"
          className={`w-fit bg-[#F9F4EB] px-6 py-4 text-[17px] leading-5.5 text-[#14473A] ${mobile.primary}`}
        >
          Book a demo →
        </Link>
      </section>
    </PaperShell>
  );
}

function PricingQuestions() {
  const [open, setOpen] = useState(0);

  return (
    <div className="border-b border-[#14473A]">
      {pricingQuestions.map(([question, answer], index) => {
        const expanded = open === index;
        const buttonId = `pricing-question-${index}`;
        const panelId = `pricing-answer-${index}`;
        return (
          <div key={question} className="border-t border-[#14473A]">
            <h3>
              <button
                id={buttonId}
                type="button"
                className="flex w-full items-center justify-between gap-4 py-4 text-left text-[24px] leading-8 tracking-[-0.02em] text-[#14473A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14473A] mobile:text-[20px] mobile:leading-7"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? -1 : index)}
              >
                <span>{question}</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                  className={`shrink-0 transition-transform ${expanded ? 'rotate-180' : ''}`}
                >
                  <path d="M3 6l5 5 5-5" fill="none" stroke="#14473A" strokeWidth="1.5" />
                </svg>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!expanded}>
              <p className="max-w-[720px] pb-4 text-[17px] leading-6.5 text-[#3D6A5E]">{answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
