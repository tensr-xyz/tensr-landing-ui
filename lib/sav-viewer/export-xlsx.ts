import { buildLabelLookups, labelledCellText, valueLabelLines } from './format';
import type { RawCell } from './format';
import type { VariableInfo } from './types';

const MAX_XLSX_ROWS = 1_048_575; // one row is the header
const MAX_XLSX_COLUMNS = 16_384;
const MAX_CELL_CHARS = 32_000;

/**
 * Sheet 1 "Data" holds every respondent; sheet 2 "Variables" lists every variable with its label,
 * type and value labels. exceljs is imported here, and this module only runs inside the worker.
 */
export async function buildXlsxBlob(
  variables: VariableInfo[],
  rows: RawCell[][],
  labels: boolean
): Promise<Blob> {
  if (rows.length > MAX_XLSX_ROWS || variables.length > MAX_XLSX_COLUMNS) {
    throw new Error(
      'This file is larger than an Excel sheet can hold (1,048,575 rows or 16,384 columns). Download the CSV instead.'
    );
  }
  const mod = await import('exceljs');
  const ExcelJS = mod.default ?? mod;
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'Tensr .sav viewer';

  const data = workbook.addWorksheet('Data', { views: [{ state: 'frozen', ySplit: 1 }] });
  data.addRow(variables.map(v => v.name)).font = { bold: true };
  const lookups = labels ? buildLabelLookups(variables) : [];
  for (const row of rows) {
    data.addRow(
      variables.map((variable, i) => {
        const cell = row[i] ?? null;
        if (labels) {
          const text = labelledCellText(cell, lookups[i]);
          if (text === '') return null;
          // A label replaces the code; unlabelled numbers and dates keep their native type.
          if (lookups[i]?.(cell) != null) return text;
        }
        if (cell === null || cell === undefined) return null;
        if (cell instanceof Date) return Number.isNaN(cell.getTime()) ? null : cell;
        if (typeof cell === 'string') return cell.trimEnd().slice(0, MAX_CELL_CHARS) || null;
        return cell;
      })
    );
  }

  const sheet = workbook.addWorksheet('Variables', { views: [{ state: 'frozen', ySplit: 1 }] });
  sheet.columns = [
    { header: 'Variable', key: 'name', width: 24 },
    { header: 'Label', key: 'label', width: 56 },
    { header: 'Type', key: 'type', width: 14 },
    { header: 'Value labels', key: 'values', width: 64 },
  ];
  sheet.getRow(1).font = { bold: true };
  for (const variable of variables) {
    const values = valueLabelLines(variable).join('\n');
    const row = sheet.addRow({
      name: variable.name,
      label: variable.label,
      type: variable.typeLabel,
      values: values.length > MAX_CELL_CHARS ? `${values.slice(0, MAX_CELL_CHARS)}…` : values,
    });
    row.getCell('values').alignment = { wrapText: true, vertical: 'top' };
  }

  const buffer = await workbook.xlsx.writeBuffer();
  return new Blob([buffer as ArrayBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
}
