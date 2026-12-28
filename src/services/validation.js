import { num, parseDate, money, pct, fmtDate } from '../utils/format.js';
import { startYear, fyLabel, financialSeries } from './analysis.js';
const DUE = { 'AOC-4': '10-29', 'MGT-7': '11-28' }; // assumes AGM on 30 September
const issue = (type, severity, kind, title, affected, detected, why, handled, verify = true) =>
  ({ type, severity, kind, title, affected, detected, why, handled, verify });
const E = 'Confirmed data error', P = 'Pattern to verify';

export function detectDuplicateFilings(filings) {
  const groups = {};
  filings.forEach(f => (groups[`${f.formType} FY ${f.financialYear}`] ??= []).push(f));
  return Object.entries(groups).filter(([, g]) => g.length > 1).map(([key, g]) => {
    const same = new Set(g.map(f => JSON.stringify([f.filingDate, f.srn, f.financials]))).size === 1;
    return issue('duplicate', same ? 'Warning' : 'Critical', same ? E : P, same ? 'Duplicate filing' : 'Multiple versions of a filing', key,
      `${g.length} records (${g.map(f => f.id).join(', ')}), ${same ? 'identical in date, reference and figures' : 'with differing details; one may be a revision'}.`,
      'Counting both would overstate filing activity or hide which figures are final.',
      'Figures use the first record only. All records are kept in history and downloads.');
  });
}
export function detectMissingFinancialInformation(filings) {
  return filings.filter(f => f.formType === 'AOC-4').flatMap(f => {
    const gaps = ['revenue', 'totalExpenses', 'profitBeforeTax', 'profitAfterTax'].filter(k => !num(f.financials?.[k]));
    return gaps.length ? [issue('missing-value', 'Warning', E, 'Missing financial figure', `FY ${f.financialYear}`,
      `${f.id} has no usable value for: ${gaps.join(', ')}.`, 'Performance cannot be fully assessed.',
      'Shown as "Not reported" and left as a gap in charts. Not treated as zero or estimated.')] : [];
  });
}
export function detectMissingFinancialYears(filings) {
  const have = new Set(filings.map(f => startYear(f.financialYear)).filter(y => y !== null));
  const out = [];
  for (let y = Math.min(...have); y < Math.max(...have); y++) if (!have.has(y))
    out.push(issue('missing-year', 'Critical', E, 'Financial year missing', `FY ${fyLabel(y)}`,
      'No filing of any type appears for this year, although years before and after do.',
      'It may point to an unfiled return or an incomplete data extract.', 'The gap is shown. No growth rate is calculated across it.'));
  return out;
}
export function detectLateFilings(filings) {
  return filings.flatMap(f => {
    const date = parseDate(f.filingDate), y = startYear(f.financialYear);
    if (!date || y === null || !DUE[f.formType]) return [];
    const due = `${y + 1}-${DUE[f.formType]}`, days = Math.round((date - parseDate(due)) / 864e5);
    return days > 0 ? [issue('late', 'Warning', P, 'Filed after the expected due date', `${f.formType} FY ${f.financialYear}`,
      `Filed ${fmtDate(f.filingDate)}, ${days} days after ${fmtDate(due)}.`, 'Late filing can attract additional fees.',
      'Flagged against a standard due date. Extensions and actual AGM dates are not modelled.')] : [];
  });
}
export function detectInvalidDates(filings, events = []) {
  const all = [...filings.map(f => [f.filingDate, `${f.formType} FY ${f.financialYear}`, f.financialYear]), ...events.map(e => [e.date, `Director event: ${e.name}`])];
  return all.flatMap(([s, where, fy]) => {
    const d = parseDate(s), y = startYear(fy);
    const bad = !d ? `"${s ?? ''}" is not a real calendar date.` : y !== null && d < parseDate(`${y + 1}-03-31`) ? `Dated ${fmtDate(s)}, before the financial year ended.` : null;
    return bad ? [issue('date', 'Critical', E, 'Invalid or impossible date', where, bad, 'Timelines and compliance checks depend on correct dates.',
      'Original value kept. Not guessed or corrected.')] : [];
  });
}
export function validateFinancialConsistency(filings) {
  return filings.filter(f => f.formType === 'AOC-4').flatMap(f => {
    const { revenue: r, totalExpenses: x, profitBeforeTax: p } = f.financials ?? {};
    return [r, x, p].every(num) && Math.abs(r - x - p) > 1 ? [issue('inconsistent', 'Critical', E, 'Figures do not add up', `FY ${f.financialYear}`,
      `Revenue ${money(r)} minus expenses ${money(x)} is ${money(r - x)}, but profit before tax says ${money(p)}.`,
      'At least one figure may be wrong.', 'Reported values are displayed unchanged.')] : [];
  });
}
export function detectFinancialAnomalies(series) {
  return series.flatMap(r => [['Revenue', r.revenueChange, 40], ['Profit after tax', r.patChange, 75]]
    .filter(([, c, limit]) => num(c) && Math.abs(c) > limit).map(([label, c, limit]) => issue('unusual', 'Information', P, `Unusual change in ${label.toLowerCase()}`, `FY ${r.fy}`,
      `${label} moved ${pct(c)} in one year (threshold ${limit}%).`, 'Large swings may be genuine growth, a one-off or an error.', 'Included as reported.')));
}
export function detectDirectorConflicts(events) {
  const board = new Set(), out = [];
  const sorted = events.filter(e => parseDate(e.date)).sort((a, b) => a.date.localeCompare(b.date));
  sorted.forEach((e, i) => {
    const key = e.din || e.name, joined = e.action === 'Appointed';
    if (joined === board.has(key)) out.push(issue('director-conflict', 'Critical', E, 'Conflicting director record', e.name,
      joined ? 'Appointed while already on the board.' : 'Resigned without a recorded appointment.', 'The board composition is unreliable.', 'Both events are kept.'));
    joined ? board.add(key) : board.delete(key);
    if (!joined && board.size < 2 && sorted[i + 1]?.date !== e.date) out.push(issue('board', 'Warning', P, 'Board may have fallen below two directors', `${e.name}, ${fmtDate(e.date)}`,
      `Records show ${board.size} director(s) after this resignation.`, 'A private limited company needs at least two directors.', 'Highlighted for review. Records may be incomplete.'));
  });
  return out;
}
export function analyse({ filings, directorEvents = [] }) {
  const rank = { Critical: 0, Warning: 1, Information: 2 };
  return [...detectDuplicateFilings(filings), ...detectMissingFinancialInformation(filings), ...detectMissingFinancialYears(filings),
    ...detectLateFilings(filings), ...detectInvalidDates(filings, directorEvents), ...validateFinancialConsistency(filings),
    ...detectFinancialAnomalies(financialSeries(filings)), ...detectDirectorConflicts(directorEvents)]
    .sort((a, b) => rank[a.severity] - rank[b.severity]);
}
