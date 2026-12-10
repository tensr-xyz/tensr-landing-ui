import { getChangelogEntries, source, compareSource } from '@/lib/source';
import { siteUrl } from '@/lib/site';
import { frontmatterDate, gitLastModified } from '@/lib/last-modified';
import { MetadataRoute } from 'next';

type Entry = MetadataRoute.Sitemap[number];

function entry(
  path: string,
  lastModified: Date | undefined,
  priority: number,
  changeFrequency: Entry['changeFrequency']
): Entry {
  return {
    url: path === '/' ? siteUrl : `${siteUrl}${path}`,
    lastModified: lastModified ?? gitLastModified('app'),
    changeFrequency,
    priority,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const latestChangelog = getChangelogEntries()[0]?.date;
  const changelogDate = frontmatterDate(latestChangelog);

  const marketing: Entry[] = [
    entry('/', gitLastModified('app/page.tsx', 'components/paper/landing.tsx'), 1, 'weekly'),
    entry(
      '/product',
      gitLastModified('app/product/page.tsx', 'components/paper/product.tsx'),
      0.9,
      'monthly'
    ),
    entry(
      '/agencies',
      gitLastModified('app/agencies/page.tsx', 'components/paper/agencies.tsx'),
      0.8,
      'monthly'
    ),
    entry(
      '/integrations',
      gitLastModified('app/integrations/page.tsx', 'components/paper/integrations.tsx'),
      0.8,
      'monthly'
    ),
    entry('/security', gitLastModified('app/security/page.tsx'), 0.7, 'monthly'),
    entry('/demo', gitLastModified('app/demo/page.tsx'), 0.8, 'monthly'),
    entry(
      '/pricing',
      gitLastModified('app/pricing/page.tsx', 'components/paper/pricing.tsx', 'lib/plans.ts'),
      0.9,
      'monthly'
    ),
    entry('/changelog', changelogDate ?? gitLastModified('content/changelog'), 0.7, 'weekly'),
    entry(
      '/privacy',
      gitLastModified('content/legal/privacy.mdx', 'app/privacy/page.tsx'),
      0.3,
      'yearly'
    ),
    entry(
      '/terms',
      gitLastModified('content/legal/terms.mdx', 'app/terms/page.tsx'),
      0.3,
      'yearly'
    ),
  ];

  const comparePages = compareSource
    .getPages()
    .map(page =>
      entry(
        page.url,
        frontmatterDate((page.data as { date?: string }).date) ??
          gitLastModified(`content/compare/${page.path}`),
        page.url === '/compare' ? 0.8 : 0.7,
        'monthly'
      )
    );

  const docsPages = source
    .getPages()
    .map(page =>
      entry(
        page.url,
        frontmatterDate((page.data as { date?: string }).date) ??
          gitLastModified(`content/docs/${page.path}`),
        page.url === '/docs' ? 0.8 : 0.6,
        'weekly'
      )
    );

  return [...marketing, ...comparePages, ...docsPages];
}
