import { allCompetitors, COMPARE_INDEX } from '@/lib/compare/registry';
import { docsLlms } from '@/lib/source';
import { POSITIONING } from '@/lib/plans';
import { siteUrl } from '@/lib/site';

export const revalidate = false;

export async function GET() {
  const docsIndex = await docsLlms.index();

  const compareLinks = [
    `- [${COMPARE_INDEX.title}](${siteUrl}/compare): ${COMPARE_INDEX.description}`,
    ...allCompetitors().flatMap(competitor => [
      `- [${competitor.title}](${siteUrl}/compare/${competitor.slug}): ${competitor.description}`,
      `- [${competitor.alternatives.title}](${siteUrl}/alternatives/${competitor.slug}): ${competitor.alternatives.description}`,
    ]),
  ].join('\n');

  const header = `# Tensr

${POSITIONING} Tensr is for market research agencies, DP/tabs teams, and independent researchers who need client-ready tables. It replaces Displayr, Q, and SPSS for day-to-day tabulation work when you want weighted, significance-tested crosstabs and banner books in the browser.

## Key pages

- [Product](${siteUrl}/product): Workspace for import, weights, banners, open ends and exports
- [Pricing](${siteUrl}/pricing): Founding GBP plans and 30-day free trial
- [Agencies](${siteUrl}/agencies): Tracker waves, concept tests and agency tab books
- [Integrations](${siteUrl}/integrations): .sav, Stata, Excel/CSV, Triple-S, Parquet, PowerPoint
- [Security](${siteUrl}/security): Encryption, no training on customer data, private mode
- [Free .sav viewer](${siteUrl}/tools/sav-viewer): Open SPSS .sav and .zsav in the browser, download Excel or CSV
- [Changelog](${siteUrl}/changelog): What shipped, newest first
- [Compare](${siteUrl}/compare): Best crosstab and banner table software ranking
${compareLinks}
- [Docs](${siteUrl}/docs): Product and analysis documentation
- [Full text](${siteUrl}/llms-full.txt): All docs plus key pages as plain markdown

## Documentation

`;

  const docsBody = docsIndex.replace(/^#\s+.+\n/, '');

  return new Response(`${header}${docsBody}`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
