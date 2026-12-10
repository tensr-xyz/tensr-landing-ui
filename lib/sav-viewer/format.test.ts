import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildCsvParts,
  csvField,
  describeVariable,
  sizeBucket,
  summariseValueLabels,
} from './format.ts';

const q4 = describeVariable({
  name: 'Q4',
  label: 'Recommend?',
  type: 'numeric',
  format: { isDate: false },
  valueLabels: [
    { value: 0, label: 'Not at all likely' },
    { value: 10, label: 'Extremely likely' },
  ],
});
const flag = describeVariable({
  name: 'Q1_1',
  type: 'numeric',
  format: { isDate: false },
  valueLabels: [
    { value: 0, label: 'Not selected' },
    { value: 1, label: 'Selected' },
  ],
});
const id = describeVariable({ name: 'ID', type: 'string', format: { isDate: false } });

describe('describeVariable', () => {
  it('infers the type column', () => {
    assert.equal(q4.typeLabel, 'Scale 0–10');
    assert.equal(flag.typeLabel, 'Multi');
    assert.equal(id.typeLabel, 'Text');
  });
});

describe('summariseValueLabels', () => {
  it('collapses long lists to first two and last', () => {
    const labels = Array.from({ length: 12 }, (_, i) => ({ value: i + 1, label: `L${i + 1}` }));
    const variable = describeVariable({
      name: 'REGION',
      type: 'numeric',
      format: { isDate: false },
      valueLabels: labels,
    });
    assert.equal(summariseValueLabels(variable), '1 L1 · 2 L2 · … 12 L12');
    assert.equal(summariseValueLabels(id), 'None');
  });
});

describe('buildCsvParts', () => {
  const variables = [id, flag];
  const rows = [
    ['a,"b"', 1],
    ['c', null],
  ];
  it('writes codes', () => {
    const csv = buildCsvParts(variables, rows, false).join('');
    assert.equal(csv, '\uFEFFID,Q1_1\r\n"a,""b""",1\r\nc,\r\n');
  });
  it('writes labels where they exist', () => {
    const csv = buildCsvParts(variables, rows, true).join('');
    assert.equal(csv, '\uFEFFID,Q1_1\r\n"a,""b""",Selected\r\nc,\r\n');
  });
  it('quotes only when needed', () => {
    assert.equal(csvField('plain'), 'plain');
  });
});

describe('sizeBucket', () => {
  it('buckets by megabytes', () => {
    const mb = 1024 * 1024;
    assert.deepEqual(
      [0.5, 2, 10, 30, 80].map(n => sizeBucket(n * mb)),
      ['<1mb', '1-5mb', '5-20mb', '20-50mb', '50mb+']
    );
  });
});
