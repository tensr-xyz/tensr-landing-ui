import type { Metadata } from 'next';
import { LegalDocument, MailLink } from '@/components/paper/legal-document';
import {
  HELLO_EMAIL,
  LEGAL_LAST_UPDATED,
  legalContactOrAddress,
  termsAgreementLead,
} from '@/lib/legal';
import { pageCanonical } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of service',
  description:
    'The agreement between your team and Tensr. Plain English where we can manage it, and the legal bits kept short.',
  alternates: {
    canonical: pageCanonical('/terms'),
  },
  robots: { index: true, follow: true },
};

const nav = [
  { id: 'agreement', label: '1. The agreement' },
  { id: 'account', label: '2. Your account' },
  { id: 'plans', label: '3. Plans, trials and payment' },
  { id: 'your-data', label: '4. Your data' },
  { id: 'fair-use', label: '5. Fair use' },
  { id: 'agent', label: '6. The agent and its answers' },
  { id: 'uptime', label: '7. Keeping Tensr running' },
  { id: 'liability', label: '8. Liability' },
  { id: 'ending', label: '9. Ending the agreement' },
  { id: 'law', label: '10. Law, changes and contact' },
];

export default function Page() {
  const contactOrAddress = legalContactOrAddress();

  return (
    <LegalDocument
      title="Terms of service"
      intro="The agreement between your team and Tensr. Plain English where we can manage it, and the legal bits kept short."
      contactEmail={HELLO_EMAIL}
      facts={[
        { label: 'Last updated', value: LEGAL_LAST_UPDATED },
        { label: 'Contract', value: 'Monthly, cancel any time' },
        {
          label: 'Questions',
          value: <MailLink email={HELLO_EMAIL} />,
        },
      ]}
      nav={nav}
      sections={[
        {
          id: 'agreement',
          title: '1. The agreement',
          body: (
            <>
              {termsAgreementLead()} Tensr is built for business use. If you sign up for an
              organisation, you&apos;re confirming you can agree to these terms for it. Our privacy
              policy explains how we handle personal data and forms part of this agreement.
            </>
          ),
        },
        {
          id: 'account',
          title: '2. Your account',
          body: (
            <>
              Keep your sign-in to yourself and tell us straight away if you think someone else has
              used it. Each seat is for one named person. Whoever owns the workspace is responsible
              for who they invite and what those people do in it.
            </>
          ),
        },
        {
          id: 'plans',
          title: '3. Plans, trials and payment',
          rows: [
            {
              label: 'Billing',
              body: 'Monthly or annual, paid in advance through Stripe. Prices on the pricing page are before VAT.',
            },
            {
              label: 'Free trial',
              body: "30 days. We'll remind you before it ends, and you won't be charged unless you choose a plan.",
            },
            {
              label: 'Cancelling',
              body: "Any time from billing settings. You keep access until the end of the period you've paid for. We don't refund part-used periods unless the law says we have to.",
            },
            {
              label: 'Price changes',
              body: "We'll give you at least 30 days' notice by email, and the new price starts at your next renewal.",
            },
            {
              label: 'Late payment',
              body: "If a payment fails we'll let you know and try again. If it still isn't paid after 14 days we may pause the workspace until it is. Your data stays put.",
            },
          ],
        },
        {
          id: 'your-data',
          title: '4. Your data',
          body: (
            <>
              You own the files you upload and everything you make from them. You give us permission
              to store and process them only so we can run Tensr for you. You&apos;re responsible
              for having the right to upload your data, including any consent you need from survey
              respondents. We never use your data to train AI models. If your clients need a data
              processing agreement, we&apos;ll sign ours with you.
            </>
          ),
        },
        {
          id: 'fair-use',
          title: '5. Fair use',
          body: (
            <>
              Please don&apos;t use Tensr to break the law or anyone&apos;s rights, upload malware,
              try to get into other customers&apos; data or our systems, overload the service on
              purpose, scrape it, or resell access without our written OK. Plans include generous
              agent usage. If one account&apos;s usage is far beyond normal, we&apos;ll get in touch
              to sort out a plan that fits before we limit anything.
            </>
          ),
        },
        {
          id: 'agent',
          title: '6. The agent and its answers',
          body: (
            <>
              The agent shows every step it takes and every number links back to the rows behind it,
              so you can check its work. It can still get things wrong. Check results before they go
              into a client deliverable or a decision. What you do with the output is your call and
              your responsibility.
            </>
          ),
        },
        {
          id: 'uptime',
          title: '7. Keeping Tensr running',
          body: (
            <>
              We work hard to keep Tensr up and your data safe, but we can&apos;t promise it will
              never go down unless we&apos;ve agreed an uptime commitment with you in writing. We
              ship changes often. If we ever remove something you rely on, we&apos;ll tell you in
              advance.
            </>
          ),
        },
        {
          id: 'liability',
          title: '8. Liability',
          body: (
            <>
              Nothing here limits liability for death or personal injury caused by negligence, for
              fraud, or for anything else the law doesn&apos;t allow us to limit. Apart from that,
              neither of us is liable for indirect losses such as lost profits, revenue or goodwill,
              and our total liability to you under this agreement is capped at what you paid us in
              the 12 months before the claim.
            </>
          ),
        },
        {
          id: 'ending',
          title: '9. Ending the agreement',
          body: (
            <>
              You can stop using Tensr and close your account at any time. We can suspend or close
              an account that seriously breaks these terms or stays unpaid, and where we can
              we&apos;ll warn you first and give you a chance to fix it. After an account closes you
              have 30 days to export your projects before we delete them.
            </>
          ),
        },
        {
          id: 'law',
          title: '10. Law, changes and contact',
          body: (
            <>
              These terms are governed by the law of England and Wales, and the courts of England
              and Wales handle any disputes. If we change these terms in a way that matters,
              we&apos;ll email workspace owners at least 30 days before the change takes effect.
              Questions go to <MailLink email={HELLO_EMAIL} />
              {contactOrAddress}.
            </>
          ),
        },
      ]}
    />
  );
}
