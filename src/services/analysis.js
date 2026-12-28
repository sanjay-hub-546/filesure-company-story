import { num } from '../utils/format.js';
const isObj = x => x !== null && typeof x === 'object' && !Array.isArray(x);
const MAX_FILINGS = 10000;
const FY_RE = /^(\d{4})-(\d{2})$/;

export function parseData(text) {
  if (typeof text !== 'string') throw new Error('The input must be JSON text.');
  let d;
  try { d = JSON.parse(text); } catch { throw new Error('This file is not valid JSON.'); }
  if (!isObj(d)) throw new Error('Expected the top level of the JSON to be an object.');
  if (!isObj(d.company ?? {})) throw new Error('The "company" field must be an object.');
  if (!Array.isArray(d.filings)) throw new Error('Expected an object with a "filings" list.');
  if (d.filings.length > MAX_FILINGS) throw new Error(`This file contains ${d.filings.length.toLocaleString('en-IN')} filings. The limit is ${MAX_FILINGS.toLocaleString('en-IN')} records.`);
  const events = d.directorEvents ?? [];
  if (!Array.isArray(events)) throw new Error('The "directorEvents" field must be a list.');
  if (![...d.filings, ...events].every(isObj)) throw new Error('Every filing and director event must be an object.');

  d.filings.forEach((f, i) => {
    const n = i + 1;
    if (typeof f.formType !== 'string' || !f.formType.trim())
      throw new Error(`Filing ${n}: "formType" must be a non-empty string.`);
    if (typeof f.financialYear !== 'string' || !validFinancialYear(f.financialYear))
      throw new Error(`Filing ${n}: "${f.financialYear ?? ''}" is not a valid financial year. Use YYYY-YY, with consecutive years (for example, 2023-24).`);
    if (f.filingDate !== undefined && typeof f.filingDate !== 'string')
      throw new Error(`Filing ${n}: "filingDate" must be a string when provided.`);
    if (f.financials !== undefined && !isObj(f.financials))
      throw new Error(`Filing ${n}: "financials" must be an object when provided.`);
    if (isObj(f.financials)) {
      for (const key of ['revenue', 'totalExpenses', 'profitBeforeTax', 'profitAfterTax']) {
        const value = f.financials[key];
        if (value !== undefined && value !== null && !num(value))
          throw new Error(`Filing ${n}: financials.${key} must be a finite number or null.`);
      }
    }
  });

  events.forEach((event, i) => {
    if (event.date !== undefined && typeof event.date !== 'string')
      throw new Error(`Director event ${i + 1}: "date" must be a string when provided.`);
    if (event.name !== undefined && typeof event.name !== 'string')
      throw new Error(`Director event ${i + 1}: "name" must be a string when provided.`);
    if (event.action !== undefined && typeof event.action !== 'string')
      throw new Error(`Director event ${i + 1}: "action" must be a string when provided.`);
  });

  return { ...d, company: d.company ?? {}, directorEvents: events };
}

export function validFinancialYear(fy) {
  if (typeof fy !== 'string') return false;
  const match = FY_RE.exec(fy);
  if (!match) return false;
  const start = Number(match[1]);
  const end = Number(match[2]);
  return end === (start + 1) % 100;
}
export const startYear = fy => validFinancialYear(fy) ? Number(fy.slice(0, 4)) : null;
export const fyLabel = y => `${y}-${String((y + 1) % 100).padStart(2, '0')}`;
export function calculateYearOnYearChange(current, previous) {
  return num(current) && num(previous) && previous > 0 ? (current - previous) / previous * 100 : null;
}
/** One row per year, first AOC-4 record wins. Missing years stay null, never zero. */
export function financialSeries(filings) {
  const recs = filings.filter(f => f.formType === 'AOC-4' && startYear(f.financialYear) !== null);
  if (!recs.length) return [];
  const years = recs.map(f => startYear(f.financialYear));
  const rows = [];
  for (let y = Math.min(...years); y <= Math.max(...years); y++) {
    const x = recs.find(f => f.financialYear === fyLabel(y))?.financials ?? {};
    const prev = rows.at(-1);
    const row = { fy: fyLabel(y) };
    for (const k of ['revenue', 'totalExpenses', 'profitBeforeTax', 'profitAfterTax']) row[k] = num(x[k]) ? x[k] : null;
    row.revenueChange = calculateYearOnYearChange(row.revenue, prev?.revenue);
    row.patChange = calculateYearOnYearChange(row.profitAfterTax, prev?.profitAfterTax);
    rows.push(row);
  }
  return rows;
}
