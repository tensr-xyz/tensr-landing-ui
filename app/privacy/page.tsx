import type { Metadata } from 'next';
import { LegalDocument, MailLink } from '@/components/paper/legal-document';
import {
  ACCOUNT_DELETE_DAYS,
  BACKUP_DELETE_EXTRA_DAYS,
  LEGAL_LAST_UPDATED,
  LEGAL_PROVIDERS,
  PRIVACY_EMAIL,
  PRODUCT_USAGE_MONTHS,
  legalContactOrAddress,
  privacyWhoWeAreLead,
} from '@/lib/legal';
import { pageCanonical } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description:
    'What we collect when you use Tensr, what we do with your survey data, and who else touches it.',
  alternates: {
    canonical: pageCanonical('/privacy'),
  },
  robots: { index: true, follow: true },
};

const nav = [
  { id: 'who-we-are', label: '1. Who we are' },
  { id: 'what-we-collect', label: '2. What we collect' },
  { id: 'survey-data', label: '3. Your survey data' },
  { id: 'agent-and-ai', label: '4. The agent and AI models' },
  { id: 'providers', label: '5. Who else handles your data' },
  { id: 'cookies', label: '6. Cookies' },
  { id: 'retention', label: '7. How long we keep things' },
  { id: 'rights', label: '8. Your rights' },
  { id: 'changes', label: '9. Changes and contact' },
];

export default function Page() {
  const contactOrAddress = legalContactOrAddress();

  return (
    <LegalDocument
      title="Privacy policy"
      intro="What we collect when you use Tensr, what we do with your survey data, and who else touches it. Written to be read, not skimmed past."
      contactEmail={PRIVACY_EMAIL}
      facts={[
        { label: 'Last updated', value: LEGAL_LAST_UPDATED },
        { label: 'Your data trains AI models', value: 'Never' },
        {
          label: 'Questions',
          value: <MailLink email={PRIVACY_EMAIL} />,
        },
      ]}
      nav={nav}
      sections={[
        {
          id: 'who-we-are',
          title: '1. Who we are',
          body: (
            <>
              {privacyWhoWeAreLead()} For your account details we are the data controller. For the
              survey files you upload, you are the controller and we process that data on your
              behalf, only to run Tensr for you.
            </>
          ),
        },
        {
          id: 'what-we-collect',
          title: '2. What we collect',
          rows: [
            {
              label: 'Account',
              body: 'Your name, work email, organisation and team members, and sign-in records.',
            },
            {
              label: 'Billing',
              body: 'Plan, invoices and billing address. Card details go straight to Stripe and never reach our servers.',
            },
            {
              label: 'Your files',
              body: 'The .sav, CSV and Excel files you upload, plus the tables, weights, reports and chats you make from them.',
            },
            {
              label: 'Product usage',
              body: 'Which features you use and errors you hit, so we can fix things. This never includes the contents of your files.',
            },
            {
              label: 'Messages',
              body: 'Emails and support conversations you send us.',
            },
          ],
        },
        {
          id: 'survey-data',
          title: '3. Your survey data',
          body: (
            <>
              Your files and everything you build from them belong to you. We only use them to run
              Tensr for you: reading them, running the tables and analyses you ask for, and showing
              you the results. We don&apos;t sell them, we don&apos;t look at them unless you ask us
              to help with something, and we never use them to train AI models. Files are stored on
              Amazon Web Services and encrypted at rest. You can delete a project at any time and
              its files go with it.
            </>
          ),
          callout: (
            <>
              Need a data processing agreement for a client? Email{' '}
              <MailLink email={PRIVACY_EMAIL} /> and we&apos;ll send ours.
            </>
          ),
        },
        {
          id: 'agent-and-ai',
          title: '4. The agent and AI models',
          body: (
            <>
              When you ask the agent something, it sends the parts of your project it needs to
              answer to our AI providers: Anthropic&apos;s Claude API, and OpenAI for open-end
              coding and a few helper steps. That can include variable names, value labels, a small
              sample of rows and the results of tables it has run. The agent shows you each step it
              reads before it runs. Neither provider trains on data sent through its API, and each
              only keeps it for a short time for abuse monitoring. If you don&apos;t use the agent
              or open-end coding, your file contents aren&apos;t sent to any AI provider.
            </>
          ),
        },
        {
          id: 'providers',
          title: '5. Who else handles your data',
          body: 'We use a small number of providers to run Tensr. Each one only gets what it needs.',
          providerRows: LEGAL_PROVIDERS,
          afterRows: (
            <>
              Where data leaves the UK we rely on the UK International Data Transfer Addendum or an
              adequacy decision. We may also share data if the law requires it, or with a buyer if
              Tensr is ever sold, under the same promises as this policy.
            </>
          ),
        },
        {
          id: 'cookies',
          title: '6. Cookies',
          body: (
            <>
              We use cookies that keep you signed in and keep the app working. Analytics cookies are
              only set if you say yes to them, and you can change your mind at any time from the
              cookie settings link in the footer.
            </>
          ),
        },
        {
          id: 'retention',
          title: '7. How long we keep things',
          body: (
            <>
              Project files stay until you delete them or close your account. When you close your
              account we delete your files within {ACCOUNT_DELETE_DAYS} days, and they leave our
              backups within a further {BACKUP_DELETE_EXTRA_DAYS} days. We keep invoices for six
              years because UK tax law requires it. Product usage data is kept for up to{' '}
              {PRODUCT_USAGE_MONTHS} months.
            </>
          ),
        },
        {
          id: 'rights',
          title: '8. Your rights',
          body: (
            <>
              Under UK GDPR you can ask to see the data we hold about you, correct it, delete it,
              take a copy with you, or object to how we use it. Email{' '}
              <MailLink email={PRIVACY_EMAIL} /> and we&apos;ll reply within a month. If you&apos;re
              not happy with how we&apos;ve handled it, you can complain to the Information
              Commissioner&apos;s Office at ico.org.uk. If your data is in Tensr because one of our
              customers uploaded it, contact them first and we&apos;ll help them answer you.
            </>
          ),
        },
        {
          id: 'changes',
          title: '9. Changes and contact',
          body: (
            <>
              If we change this policy in a way that matters, we&apos;ll email account owners before
              it takes effect and update the date at the top. Questions go to{' '}
              <MailLink email={PRIVACY_EMAIL} />
              {contactOrAddress}.
            </>
          ),
        },
      ]}
    />
  );
}
