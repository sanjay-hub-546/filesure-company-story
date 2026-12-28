import { money, pct, num, parseDate, fmtDate } from '../utils/format.js';
import { financialSeries, startYear } from './analysis.js';
import { detectLateFilings } from './validation.js';
export function generateCompanyTimeline(d) {
  const ev = [], add = (date, type, text, fy) => ev.push({ date, type, text, fy });
  const fyOf = s => { const x = parseDate(s); if (!x) return 'Undated'; const y = x.getUTCFullYear() - (x.getUTCMonth() < 3); return `${y}-${String((y + 1) % 100).padStart(2, '0')}`; };
  if (d.company.incorporationDate) add(d.company.incorporationDate, 'Company', 'Company incorporated', fyOf(d.company.incorporationDate));
  d.directorEvents.forEach(e => add(e.date, 'Director', `${e.name} ${String(e.action).toLowerCase()} as director`, fyOf(e.date)));
  d.filings.forEach(f => add(f.filingDate, detectLateFilings([f]).length ? 'Late filing' : 'Filing', `${f.formType === 'AOC-4' ? 'Financial statements' : f.formType === 'MGT-7' ? 'Annual return' : f.formType} filed (${f.id})`, f.financialYear));
  financialSeries(d.filings).filter(r => num(r.revenue)).forEach(r => add(`${startYear(r.fy) + 1}-03-31`, 'Financials',
    `Revenue ${money(r.revenue)}${num(r.revenueChange) ? ` (${pct(r.revenueChange)})` : ''}, profit after tax ${money(r.profitAfterTax)}`, r.fy));
  return ev.sort((a, b) => String(a.date).localeCompare(String(b.date)));
}
export function summarise(d, issues) {
  const s = financialSeries(d.filings).filter(r => num(r.revenue)), a = s[0], z = s.at(-1);
  if (!a) return 'No revenue figures are available, so performance cannot be summarised.';
  const crit = issues.filter(i => i.severity === 'Critical').length;
  return `${d.company.name ?? 'This company'} reported revenue of ${money(a.revenue)} in FY ${a.fy} and ${money(z.revenue)} in FY ${z.fy}. ` +
    `The latest profit after tax is ${money(z.profitAfterTax)}. ${issues.length ? `${issues.length} points need attention, ${crit} of them critical.` : 'No issues were detected by these checks.'}`;
}
