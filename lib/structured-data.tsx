import { POSITIONING, softwareOffers } from '@/lib/plans';
import { siteUrl, socialLinks } from '@/lib/site';

export function siteGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'Tensr',
        url: siteUrl,
        logo: `${siteUrl}/tensr_icon_light.png`,
        sameAs: socialLinks,
        disambiguatingDescription:
          'Survey analysis software for market research. Not affiliated with tensr.com, Tensor (TNSR) or Google Tensor.',
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${siteUrl}/#software`,
        name: 'Tensr',
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'Survey data analysis / crosstab software',
        operatingSystem: 'Web',
        url: siteUrl,
        description: POSITIONING,
        offers: softwareOffers(),
        publisher: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: 'Tensr',
        url: siteUrl,
        description: POSITIONING,
        publisher: { '@id': `${siteUrl}/#organization` },
      },
    ],
  };
}

export function faqPageJsonLd(faqs: readonly (readonly [string, string])[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  };
}

/** A free, browser-based tool page: SoftwareApplication priced at 0. */
export function freeToolJsonLd(tool: { name: string; description: string; path: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.name,
    description: tool.description,
    url: `${siteUrl}${tool.path}`,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'GBP',
      availability: 'https://schema.org/InStock',
    },
    publisher: { '@id': `${siteUrl}/#organization` },
  };
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
