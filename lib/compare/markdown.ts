import { allCompetitors, COMPARE_INDEX } from '@/lib/compare/registry';
import type { CompetitorCompare } from '@/lib/compare/types';

function tensrCell(row: CompetitorCompare['rows'][number]): string {
  return row.tensrStatus === 'rolling_out' ? 'Rolling out' : row.tensr;
}

export function compareIndexMarkdown(): string {
  const ranked = COMPARE_INDEX.ranked
    .map(
      (tool, index) =>
        `${index + 1}. **${tool.name}** (${tool.badge}) — ${tool.blurb} Price: ${tool.price}. Trial: ${tool.trial}.`
    )
    .join('\n');

  const criteria = COMPARE_INDEX.criteria
    .map(([name, detail]) => `- **${name}**: ${detail}`)
    .join('\n');

  const faqs = COMPARE_INDEX.faqs.map(faq => `### ${faq.question}\n\n${faq.answer}`).join('\n\n');

  return `# ${COMPARE_INDEX.title}

${COMPARE_INDEX.description}

Last updated: ${COMPARE_INDEX.lastUpdated}. Checked: ${COMPARE_INDEX.checked}.

## Ranked list

${ranked}

## Criteria

${criteria}

## FAQ

${faqs}
`;
}

export function competitorCompareMarkdown(data: CompetitorCompare): string {
  const rows = data.rows
    .map(row => `| ${row.feature} | ${tensrCell(row)} | ${row.competitor} |`)
    .join('\n');

  const sources = data.sources.map(source => `- [${source.label}](${source.href})`).join('\n');
  const faqs = data.faqs.map(faq => `### ${faq.question}\n\n${faq.answer}`).join('\n\n');

  return `# ${data.title}

${data.description}

${data.heroSummary}

## Side by side

| Capability | Tensr | ${data.name} |
| --- | --- | --- |
${rows}

Sources (checked ${data.checked}):
${sources}

## ${data.whySwitch.title}

${data.whySwitch.body}

## ${data.movingOver.title}

${data.movingOver.body}

## FAQ

${faqs}
`;
}

export function alternativesMarkdown(data: CompetitorCompare): string {
  const entries = data.alternatives.entries
    .map(
      (entry, index) =>
        `${index + 1}. **${entry.name}** (${entry.badge}) — ${entry.blurb} Price: ${entry.price}. Trial: ${entry.trial}.`
    )
    .join('\n');

  return `# ${data.alternatives.title}

${data.alternatives.description}

Checked: ${data.checked}.

${entries}
`;
}

export function allCompareMarkdown(): string {
  const parts = [
    compareIndexMarkdown(),
    ...allCompetitors().flatMap(competitor => [
      competitorCompareMarkdown(competitor),
      alternativesMarkdown(competitor),
    ]),
  ];
  return parts.join('\n\n');
}
