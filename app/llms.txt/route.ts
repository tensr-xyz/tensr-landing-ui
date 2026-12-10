import { compareSource, docsLlms } from '@/lib/source';
import { POSITIONING } from '@/lib/plans';
import { siteUrl } from '@/lib/site';

export const revalidate = false;

export async function GET() {
  const docsIndex = await docsLlms.index();
  const comparePages = compareSource.getPages();

  const header = `# Tensr

${POSITIONING} Tensr is for market research agencies, DP/tabs teams, and independent researchers who need client-ready tables. It replaces Displayr, Q, and SPSS for day-to-day tabulation work when you want weighted, significance-tested crosstabs and banner books in the browser.

## Key pages

- [Product](${siteUrl}/product): Workspace for import, weights, banners, open ends and exports
- [Pricing](${siteUrl}/pricing): Founding GBP plans and 30-day free trial
- [Agencies](${siteUrl}/agencies): Tracker waves, concept tests and agency tab books
- [Integrations](${siteUrl}/integrations): .sav, Stata, Excel/CSV, Triple-S, Parquet, PowerPoint
- [Security](${siteUrl}/security): Encryption, no training on customer data, private mode
- [Changelog](${siteUrl}/changelog): What shipped, newest first
- [Compare](${siteUrl}/compare): Index of competitor comparisons
${comparePages
  .filter(p => p.url !== '/compare')
  .map(p => `- [${p.data.title}](${siteUrl}${p.url}): ${p.data.description ?? ''}`.trimEnd())
  .join('\n')}
- [Docs](${siteUrl}/docs): Product and analysis documentation
- [Full text](${siteUrl}/llms-full.txt): All docs plus key pages as plain markdown

## Documentation

`;

  // docsLlms.index() already starts with "# Docs" — keep that body after our header.
  const docsBody = docsIndex.replace(/^#\s+.+\n/, '');

  return new Response(`${header}${docsBody}`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
