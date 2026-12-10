/**
 * Web Worker for the .sav viewer. Parsing and export both happen here so a 50 MB file never
 * blocks the tab, and the decoded data never leaves this thread's memory.
 *
 * Parser: `datareader-spss`. It is pure TypeScript with no dependencies, reads .sav and .zsav,
 * and keeps value labels, user-missing declarations and long strings. It is checked value for
 * value against R haven/ReadStat. It is imported dynamically below so it only ever loads in
 * this worker, never in the page bundle. `exceljs` (xlsx output) is loaded the same way.
 */
import { buildCsvParts, buildPreview, describeVariable } from './format';
import type { RawCell } from './format';
import { PREVIEW_ROWS } from './types';
import type { VariableInfo, WorkerRequest, WorkerResponse } from './types';

type Loaded = { variables: VariableInfo[]; rows: RawCell[][] };

const scope = self as unknown as {
  onmessage: ((event: MessageEvent<WorkerRequest>) => void) | null;
  postMessage: (message: WorkerResponse) => void;
};

let loaded: Loaded | null = null;

function reply(message: WorkerResponse) {
  scope.postMessage(message);
}

function friendlyError(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  const name = error instanceof Error ? error.name : '';
  if (name === 'SavError') {
    return `This file is too large to open in the browser (${message}). Open it in Tensr instead.`;
  }
  if (/RangeError|allocation|memory/i.test(`${name} ${message}`)) {
    return 'This file is too large for your browser to open. Open it in Tensr instead.';
  }
  return `We could not read this file as an SPSS .sav or .zsav. (${message})`;
}

async function parse(id: number, file: File) {
  loaded = null;
  const { readSav } = await import('datareader-spss');
  // Read the file here rather than on the page thread, so the page never holds a second copy.
  const parsed = await readSav(await file.arrayBuffer());
  const sheet = parsed.sheets[0];
  if (!sheet) throw new Error('No data found in the file.');
  const variables = sheet.variables.map(describeVariable);
  // User-missing codes (such as 99 Don't know) are kept as recorded, matching what SPSS shows.
  loaded = { variables, rows: sheet.rows as RawCell[][] };
  reply({
    type: 'parsed',
    id,
    summary: {
      variables,
      rowCount: sheet.rows.length,
      ...buildPreview(variables, loaded.rows, PREVIEW_ROWS),
    },
  });
}

async function runExport(id: number, format: 'csv' | 'xlsx', labels: boolean) {
  if (!loaded) throw new Error('Open a file first.');
  reply({ type: 'stage', id, stage: 'building' });
  if (format === 'csv') {
    const parts = buildCsvParts(loaded.variables, loaded.rows, labels);
    reply({ type: 'exported', id, blob: new Blob(parts, { type: 'text/csv;charset=utf-8' }) });
    return;
  }
  const { buildXlsxBlob } = await import('./export-xlsx');
  reply({ type: 'exported', id, blob: await buildXlsxBlob(loaded.variables, loaded.rows, labels) });
}

scope.onmessage = event => {
  const request = event.data;
  if (request.type === 'parse') {
    parse(request.id, request.file).catch(error =>
      reply({ type: 'error', id: request.id, message: friendlyError(error) })
    );
    return;
  }
  runExport(request.id, request.format, request.labels).catch(error =>
    reply({
      type: 'error',
      id: request.id,
      message: error instanceof Error ? error.message : 'The download could not be built.',
    })
  );
};
