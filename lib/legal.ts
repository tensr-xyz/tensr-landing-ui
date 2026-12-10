/** Single source for legal-page placeholders and shared facts. */

/** Company name shown on /privacy and /terms. */
export const LEGAL_ENTITY_NAME = 'Tensr';

/**
 * Registered office address (without country). Empty until we have one —
 * copy must read cleanly without dangling commas or placeholder brackets.
 */
export const REGISTERED_ADDRESS = '';

/** Production AWS region from tensr-api CDK (`bin/index.ts` → us-east-1). */
export const AWS_REGION = 'United States (us-east-1)';

/** PostHog cloud region (platform-web uses us.i.posthog.com). */
export const POSTHOG_REGION = 'United States';

export const ACCOUNT_DELETE_DAYS = 30;
export const BACKUP_DELETE_EXTRA_DAYS = 35;
export const PRODUCT_USAGE_MONTHS = 24;

export const LEGAL_LAST_UPDATED = '10 December 2026';

export const PRIVACY_EMAIL = 'privacy@tensr.xyz';
export const HELLO_EMAIL = 'hello@tensr.xyz';

export type LegalProvider = {
  name: string;
  whatFor: string;
  where: string;
};

/**
 * Third parties that receive user data. OpenAI is included because production
 * still calls it for open-end coding, explain/suggest helpers, and agent fallback
 * when Anthropic is unavailable (see tensr-api app/assistant and open_end_coding).
 */
export const LEGAL_PROVIDERS: LegalProvider[] = [
  {
    name: 'Amazon Web Services',
    whatFor: 'Hosting, file storage, analysis',
    where: AWS_REGION,
  },
  {
    name: 'Anthropic',
    whatFor: 'The agent (Claude API)',
    where: 'United States',
  },
  {
    name: 'OpenAI',
    whatFor: 'Open-end coding, some agent helpers',
    where: 'United States',
  },
  {
    name: 'Stytch',
    whatFor: 'Sign-in',
    where: 'United States',
  },
  {
    name: 'Stripe',
    whatFor: 'Payments and invoices',
    where: 'UK, EU and United States',
  },
  {
    name: 'PostHog',
    whatFor: 'Product analytics, no file contents',
    where: POSTHOG_REGION,
  },
  {
    name: 'Vercel',
    whatFor: 'Hosting this website',
    where: 'Global',
  },
];

/** Privacy §1 opener — omit address until REGISTERED_ADDRESS is set. */
export function privacyWhoWeAreLead(): string {
  if (REGISTERED_ADDRESS) {
    return `Tensr is survey analysis software run by ${LEGAL_ENTITY_NAME}, ${REGISTERED_ADDRESS}, United Kingdom ("Tensr", "we", "us").`;
  }
  return 'Tensr is survey analysis software based in the United Kingdom ("Tensr", "we", "us").';
}

/** Terms §1 opener — omit address until REGISTERED_ADDRESS is set. */
export function termsAgreementLead(): string {
  if (REGISTERED_ADDRESS) {
    return `These terms are between ${LEGAL_ENTITY_NAME}, ${REGISTERED_ADDRESS} ("Tensr", "we", "us") and the person or organisation using Tensr ("you").`;
  }
  return `These terms are between ${LEGAL_ENTITY_NAME} ("Tensr", "we", "us") and the person or organisation using Tensr ("you").`;
}

/**
 * Optional "or Name, Address" after the contact email. Empty when no address.
 */
export function legalContactOrAddress(): string {
  if (!REGISTERED_ADDRESS) return '';
  return ` or ${LEGAL_ENTITY_NAME}, ${REGISTERED_ADDRESS}`;
}
