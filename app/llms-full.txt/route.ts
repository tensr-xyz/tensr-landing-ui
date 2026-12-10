import { compareLlms, docsLlms } from '@/lib/source';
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
  ['/demo', 'Demo'],
  ['/changelog', 'Changelog'],
] as const;

export async function GET() {
  const [docsFull, compareFull] = await Promise.all([docsLlms.full(), compareLlms.full()]);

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

${compareFull}

## Docs

${docsFull}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
