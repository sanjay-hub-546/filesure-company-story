import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseData, validFinancialYear, calculateYearOnYearChange as yoy, financialSeries } from '../src/services/analysis.js';
import * as v from '../src/services/validation.js';
import { parseDate } from '../src/utils/format.js';
import { download } from '../src/utils/download.js';
const raw = readFileSync(new URL('../src/data/filings.json', import.meta.url), 'utf8');
const d = parseData(raw), issues = v.analyse(d);
const of = t => issues.filter(i => i.type === t).map(i => i.affected);
test('year on year, including zero and missing', () => {
  assert.equal(yoy(150, 100), 50);
  assert.equal(yoy(5, 0), null);
  assert.equal(yoy(null, 100), null);
  assert.equal(yoy(5, -10), null);
});
test('gaps stay null', () => {
  const s = financialSeries(d.filings);
  assert.equal(s.find(r => r.fy === '2021-22').revenue, null);
  assert.equal(s.find(r => r.fy === '2022-23').revenueChange, null);
  assert.equal(s.find(r => r.fy === '2024-25').profitAfterTax, null);
});
test('planted problems are detected', () => {
  assert.deepEqual(of('duplicate'), ['AOC-4 FY 2022-23']);
  assert.deepEqual(of('missing-year'), ['FY 2021-22']);
  assert.deepEqual(of('missing-value'), ['FY 2024-25']);
  assert.deepEqual(of('late'), ['MGT-7 FY 2023-24']);
  assert.deepEqual(of('inconsistent'), ['FY 2023-24']);
  assert.deepEqual(of('unusual'), ['FY 2025-26']);
  assert.deepEqual(of('date').sort(), ['AOC-4 FY 2020-21', 'MGT-7 FY 2022-23']);
  assert.equal(of('board').length, 1);
});
test('date and due-date boundaries', () => {
  assert.equal(parseDate('2023-11-31'), null);
  assert.ok(parseDate('2024-02-29'));
  const f = date => v.detectLateFilings([{ formType: 'AOC-4', financialYear: '2023-24', filingDate: date }]).length;
  assert.equal(f('2024-10-29'), 0);
  assert.equal(f('2024-10-30'), 1);
});
test('director conflict', () => assert.equal(v.detectDirectorConflicts([{ date: '2020-01-01', name: 'X', action: 'Resigned' }])[0].type, 'director-conflict'));
test('empty and invalid input', () => {
  assert.deepEqual(v.analyse(parseData('{"filings":[]}')), []);
  assert.throws(() => parseData('{oops'), /valid JSON/);
  assert.throws(() => parseData('{}'), /filings/);
  assert.throws(() => parseData('{"filings":[null]}'), /object/);
});
test('long history', () => assert.equal(v.analyse({ filings: Array(5000).fill(d.filings[0]) }).filter(i => i.type === 'duplicate').length, 1));
test('download passes original text through', async () => {
  const a = { click() { this.clicked = true; } };
  let blob; URL.createObjectURL = b => (blob = b, 'blob:x'); URL.revokeObjectURL = () => {};
  download('x.json', raw, { createElement: () => a });
  assert.ok(a.clicked);
  assert.equal(await blob.text(), raw);
});

test('financial year must contain consecutive calendar years', () => {
  assert.equal(validFinancialYear('2023-24'), true);
  assert.equal(validFinancialYear('2099-00'), true);
  assert.equal(validFinancialYear('2023-25'), false);
  assert.equal(validFinancialYear('2023-3'), false);
  assert.equal(validFinancialYear('FY2023-24'), false);
});

test('schema validation gives useful field-specific errors', () => {
  assert.throws(() => parseData('{"company":[],"filings":[]}'), /company.*object/);
  assert.throws(() => parseData('{"filings":[{"formType":"AOC-4","financialYear":"2023-25"}]}'), /Filing 1.*financial year/);
  assert.throws(() => parseData('{"filings":[{"formType":"AOC-4","financialYear":"2023-24","financials":[]}]}'), /financials.*object/);
  assert.throws(() => parseData('{"filings":[{"formType":"AOC-4","financialYear":"2023-24","financials":{"revenue":"500"}}]}'), /financials.revenue.*number/);
  assert.throws(() => parseData('{"filings":[],"directorEvents":{}}'), /directorEvents.*list/);
});

test('excessive filing histories are rejected with a clear limit', () => {
  const filings = Array.from({ length: 10001 }, () => ({ formType: 'AOC-4', financialYear: '2023-24' }));
  assert.throws(() => parseData(JSON.stringify({ filings })), /limit is 10,000 records/);
});
