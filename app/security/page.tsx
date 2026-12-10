import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { mobile } from '@/components/paper/mobile';
import { PaperShell, SectionRule } from '@/components/paper/shell';

const ANTHROPIC_POLICY =
  'https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training';
const OPENAI_POLICY = 'https://developers.openai.com/api/docs/guides/your-data';

export const metadata: Metadata = {
  title: { absolute: "Your client's data stays your client's · Tensr" },
  description:
    'How Tensr protects survey data: AES-256 at rest, HTTPS in transit, AWS US East hosting, no model training on customer data, and private mode that keeps respondent answers away from the AI.',
  alternates: {
    canonical: 'https://www.tensr.xyz/security',
  },
};

const blocks: { kicker: string; title: string; body: ReactNode }[] = [
  {
    kicker: 'Encryption',
    title: 'Encrypted at rest with AES-256',
    body: 'Encrypted at rest with AES-256 and in transit over HTTPS, hosted in AWS US East. Everything you upload is encrypted, whether it is sitting in storage or moving between your browser and our servers.',
  },
  {
    kicker: 'Your data stays yours',
    title: 'Tensr never trains models on your data',
    body: (
      <>
        Respondent data is there to answer your questions. Tensr does not train models on customer
        data. Private mode sends the AI only column names and types, never your respondents&apos;
        answers.{' '}
        <a className="underline" href={ANTHROPIC_POLICY}>
          See Anthropic&apos;s policy
        </a>
        .{' '}
        <a className="underline" href={OPENAI_POLICY}>
          See OpenAI&apos;s policy
        </a>
        .
      </>
    ),
  },
  {
    kicker: 'Access',
    title: 'You decide who gets in',
    body: 'Sign in with an email one-time code, or Google, Microsoft or GitHub. Share a session by link as a viewer or an editor. Team workspaces have shared seats and live presence, so you can see who is in. SSO is on the roadmap.',
  },
  {
    kicker: 'Provenance',
    title: 'When a client asks where a number came from',
    body: 'Every number traces back to the respondents and rows behind it. Each analysis comes with a reproducible R script you can take away. Weights are versioned, so you can see which one a table used.',
  },
  {
    kicker: 'Plugins',
    title: 'Plugins run sandboxed',
    body: 'Plugins from the marketplace add toolkits the agent and ⌘K can call. You can publish one and charge for it. Plugins run in a sandbox with no network access, installed per workspace.',
  },
  {
    kicker: 'Retention',
    title: 'Older copies drop off',
    body: 'Older copies of a file drop after 30 days. Unfinished uploads are cleared after 7 days. Dataset logs are kept for 90 days.',
  },
];

export default function SecurityPage() {
  return (
    <PaperShell>
      <section className={`flex flex-col gap-7 px-10 pb-16 pt-14 ${mobile.hero}`}>
        <p className="w-fit rounded-[999px] border border-[#14473A] px-3.5 py-1.5 text-[16px] leading-5">
          Security
        </p>
        <div className={`flex items-end justify-between gap-10 ${mobile.row}`}>
          <div className="flex flex-col gap-7 mobile:gap-5">
            <h1
              className={`whitespace-pre-wrap text-[96px] leading-24 tracking-[-0.045em] ${mobile.h1}`}
            >
              Your client&apos;s data{'\n'}stays your client&apos;s
            </h1>
            <p className={`w-180 text-[22px] leading-8 text-[#3D6A5E] ${mobile.lede}`}>
              Research agencies hold respondent data under NDAs and client contracts. Here is how
              Tensr stores it, who can see it, and what the agent does with it.
            </p>
          </div>
          <dl className="w-90 shrink-0 border-t border-[#14473A] mobile:w-full">
            {[
              ['At rest', 'SSE-S3 AES-256'],
              ['Region', 'us-east-1'],
              ['In transit', 'HTTPS'],
              ['Plugin network', 'None'],
            ].map(([label, value]) => (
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
      <section className={`flex flex-col gap-2 px-10 pb-24 ${mobile.section}`}>
        <SectionRule left="How it is kept" right="Security" />
        {blocks.map(block => (
          <article
            key={block.kicker}
            className="grid grid-cols-[280px_1fr] gap-10 border-t border-[#14473A] py-8 mobile:grid-cols-1 mobile:gap-4 mobile:py-6"
          >
            <p className="text-[15px] leading-5 text-[#3D6A5E] mobile:hidden">{block.kicker}</p>
            <p className="hidden size-11 items-center justify-center border border-[#14473A] text-[16px] mobile:flex">
              {block.kicker.slice(0, 1)}
            </p>
            <div>
              <h2 className="text-[32px] leading-10 tracking-[-0.03em] mobile:text-[24px] mobile:leading-8">
                {block.title}
              </h2>
              <p className="mt-3 max-w-[720px] text-[17px] leading-7 text-[#3D6A5E]">
                {block.body}
              </p>
            </div>
          </article>
        ))}
      </section>
      <section className="flex flex-col gap-8 bg-[#14473A] px-10 pb-26 pt-24 text-[#F9F4EB] mobile:gap-6 mobile:px-5 mobile:pt-12 mobile:pb-16">
        <h2
          className={`max-w-[900px] text-[72px] leading-none tracking-[-0.045em] ${mobile.display}`}
        >
          Questions from your client&apos;s IT team?
        </h2>
        <p className={`max-w-[640px] text-[18px] leading-7 text-[#F9F4EB]/85 ${mobile.lede}`}>
          Send us their security questionnaire or a list of questions. You&apos;ll get straight
          answers from the people who built Tensr.
        </p>
        <Link
          href="mailto:help@tensr.xyz?subject=Security%20questions"
          className={`w-fit bg-[#F9F4EB] px-6 py-4 text-center text-[17px] leading-5.5 text-[#14473A] ${mobile.primary}`}
        >
          Email help@tensr.xyz
        </Link>
      </section>
    </PaperShell>
  );
}
