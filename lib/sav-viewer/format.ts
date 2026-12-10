import type { SavSummary, ValueLabel, VariableInfo } from './types';

/** Minimal structural shape of a datareader-spss variable, so this file needs no parser import. */
export type RawVariable = {
  name: string;
  label?: string;
  type: 'numeric' | 'string';
  format: { isDate: boolean };
  valueLabels?: Array<{ label: string; value: string | number | Date | null }>;
};

export type RawCell = string | number | Date | null;

export function describeVariable(raw: RawVariable): VariableInfo {
  const valueLabels: ValueLabel[] = [];
  for (const entry of raw.valueLabels ?? []) {
    if (typeof entry.value === 'number' || typeof entry.value === 'string') {
      valueLabels.push({ value: entry.value, label: entry.label });
    }
  }
  const kind = raw.type === 'string' ? 'text' : raw.format.isDate ? 'date' : 'numeric';
  return {
    name: raw.name,
    label: raw.label ?? '',
    kind,
    typeLabel: typeLabel(kind, valueLabels),
    valueLabels,
  };
}

function typeLabel(kind: VariableInfo['kind'], labels: ValueLabel[]): string {
  if (kind === 'text') return 'Text';
  if (kind === 'date') return 'Date';
  const codes = labels.map(l => l.value).filter((v): v is number => typeof v === 'number');
  if (codes.length < 2 || codes.length !== labels.length)
    return labels.length ? 'Single' : 'Numeric';
  const min = Math.min(...codes);
  const max = Math.max(...codes);
  if (codes.length === 2 && min === 0 && max === 1) return 'Multi';
  // Scale: whole-number codes where only some of the range is labelled (usually the end points).
  const wholeNumbers = codes.every(Number.isInteger);
  if (wholeNumbers && max - min >= 4 && codes.length < max - min + 1) return `Scale ${min}–${max}`;
  return 'Single';
}

/** SPSS pads string values with spaces, so match labels on the trimmed value. */
function labelKey(value: string | number): string {
  return typeof value === 'string' ? `s:${value.trimEnd()}` : `n:${value}`;
}

export type LabelLookup = (cell: RawCell) => string | null;

export function buildLabelLookups(variables: VariableInfo[]): (LabelLookup | null)[] {
  return variables.map(variable => {
    if (variable.valueLabels.length === 0) return null;
    const map = new Map<string, string>();
    for (const { value, label } of variable.valueLabels) map.set(labelKey(value), label);
    return (cell: RawCell) =>
      typeof cell === 'number' || typeof cell === 'string'
        ? (map.get(labelKey(cell)) ?? null)
        : null;
  });
}

/** Text for one cell. Dates are ISO (date only at midnight UTC). Missing values are empty. */
export function cellToText(cell: RawCell): string {
  if (cell === null || cell === undefined) return '';
  if (cell instanceof Date) {
    if (Number.isNaN(cell.getTime())) return '';
    const iso = cell.toISOString();
    return iso.endsWith('T00:00:00.000Z') ? iso.slice(0, 10) : iso;
  }
  return typeof cell === 'string' ? cell.trimEnd() : String(cell);
}

export function labelledCellText(cell: RawCell, lookup: LabelLookup | null): string {
  return (lookup && lookup(cell)) ?? cellToText(cell);
}

export function csvField(text: string): string {
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

/** Build the CSV in chunks so a large file never needs one giant string concatenation. */
export function buildCsvParts(
  variables: VariableInfo[],
  rows: RawCell[][],
  labels: boolean
): string[] {
  const lookups = labels ? buildLabelLookups(variables) : [];
  const parts: string[] = ['\uFEFF' + variables.map(v => csvField(v.name)).join(',') + '\r\n'];
  const CHUNK = 2000;
  for (let start = 0; start < rows.length; start += CHUNK) {
    const lines: string[] = [];
    for (const row of rows.slice(start, start + CHUNK)) {
      lines.push(
        variables
          .map((_, i) =>
            csvField(
              labels ? labelledCellText(row[i] ?? null, lookups[i]) : cellToText(row[i] ?? null)
            )
          )
          .join(',')
      );
    }
    parts.push(lines.join('\r\n') + '\r\n');
  }
  return parts;
}

export function buildPreview(
  variables: VariableInfo[],
  rows: RawCell[][],
  limit: number
): Pick<SavSummary, 'previewCodes' | 'previewLabels'> {
  const lookups = buildLabelLookups(variables);
  const head = rows.slice(0, limit);
  return {
    previewCodes: head.map(row => variables.map((_, i) => cellToText(row[i] ?? null))),
    previewLabels: head.map(row =>
      variables.map((_, i) => labelledCellText(row[i] ?? null, lookups[i]))
    ),
  };
}

/** One line per code for the Excel Variables sheet and the table tooltip. */
export function valueLabelLines(variable: VariableInfo): string[] {
  return variable.valueLabels.map(l => `${l.value} ${l.label}`);
}

/** Compact value-label text for the table: first two, an ellipsis, then the last. */
export function summariseValueLabels(variable: VariableInfo): string {
  const lines = valueLabelLines(variable);
  if (lines.length === 0) return 'None';
  if (lines.length <= 3) return lines.join(' · ');
  return `${lines[0]} · ${lines[1]} · … ${lines[lines.length - 1]}`;
}

export type SizeBucket = '<1mb' | '1-5mb' | '5-20mb' | '20-50mb' | '50mb+';

export function sizeBucket(bytes: number): SizeBucket {
  const mb = bytes / (1024 * 1024);
  if (mb < 1) return '<1mb';
  if (mb < 5) return '1-5mb';
  if (mb < 20) return '5-20mb';
  if (mb < 50) return '20-50mb';
  return '50mb+';
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
