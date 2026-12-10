/** Shapes shared by the .sav viewer UI and its Web Worker. Nothing here imports a parser. */

export type ValueLabel = { value: string | number; label: string };

export type VariableInfo = {
  name: string;
  /** Question label, empty string when the file has none. */
  label: string;
  kind: 'text' | 'date' | 'numeric';
  /** Human type shown in the table: Text, Date, Numeric, Single, Multi, Scale 0–10. */
  typeLabel: string;
  valueLabels: ValueLabel[];
};

export type SavSummary = {
  variables: VariableInfo[];
  rowCount: number;
  /** First rows of data with raw codes (numbers as text, dates ISO). */
  previewCodes: string[][];
  /** The same rows with value labels applied where a variable has them. */
  previewLabels: string[][];
};

export type ExportFormat = 'csv' | 'xlsx';

export type WorkerRequest =
  | { type: 'parse'; id: number; file: File }
  | { type: 'export'; id: number; format: ExportFormat; labels: boolean };

export type WorkerStage = 'reading' | 'building';

export type WorkerResponse =
  | { type: 'stage'; id: number; stage: WorkerStage }
  | { type: 'parsed'; id: number; summary: SavSummary }
  | { type: 'exported'; id: number; blob: Blob }
  | { type: 'error'; id: number; message: string };

export const PREVIEW_ROWS = 50;
