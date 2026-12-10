import { allCompareMarkdown } from '@/lib/compare/markdown';
import { docsLlms } from '@/lib/source';
import { POSITIONING } from '@/lib/plans';
import { siteUrl } from '@/lib/site';

export const revalidate = false;

const keyPages = [
  ['/', 'Home'],
  ['/product', 'Product'],
  ['/pricing', 'Pricing'],
  ['/agencies', 'Agencies'],
  ['/integrations', 'Integrations'],
  ['/security', 'Security'],
  ['/tools/sav-viewer', 'Free .sav viewer'],
  ['/demo', 'Demo'],
  ['/changelog', 'Changelog'],
] as const;

export async function GET() {
  const docsFull = await docsLlms.full();

  const keySection = keyPages
    .map(
      ([path, title]) => `# ${title} (${siteUrl}${path === '/' ? '' : path})

${POSITIONING}
`
    )
    .join('\n');

  const body = `# Tensr — full text for AI systems

${POSITIONING}

## Key marketing pages

${keySection}

## Compare

${allCompareMarkdown()}

## Docs

${docsFull}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
