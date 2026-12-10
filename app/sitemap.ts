import { allSlugs } from '@/lib/compare/registry';
import { getChangelogEntries, source } from '@/lib/source';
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
  const compareModified = gitLastModified('content/compare', 'lib/compare');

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
    entry(
      '/tools/sav-viewer',
      gitLastModified('app/tools/sav-viewer/page.tsx', 'components/tools/sav-viewer.tsx'),
      0.7,
      'monthly'
    ),
    entry('/demo', gitLastModified('app/demo/page.tsx'), 0.8, 'monthly'),
    entry(
      '/pricing',
      gitLastModified('app/pricing/page.tsx', 'components/paper/pricing.tsx', 'lib/plans.ts'),
      0.9,
      'monthly'
    ),
    entry('/changelog', changelogDate ?? gitLastModified('content/changelog'), 0.7, 'weekly'),
    entry('/privacy', gitLastModified('app/privacy/page.tsx', 'lib/legal.ts'), 0.3, 'yearly'),
    entry('/terms', gitLastModified('app/terms/page.tsx', 'lib/legal.ts'), 0.3, 'yearly'),
  ];

  const comparePages: Entry[] = [
    entry('/compare', compareModified, 0.8, 'monthly'),
    ...allSlugs().flatMap(slug => [
      entry(`/compare/${slug}`, compareModified, 0.7, 'monthly'),
      entry(`/alternatives/${slug}`, compareModified, 0.7, 'monthly'),
    ]),
  ];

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
