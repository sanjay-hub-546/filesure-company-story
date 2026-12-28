import { parseData } from './services/analysis.js';
import { analyse } from './services/validation.js';
import { render } from './components/ui.js';
import { download } from './utils/download.js';

const $ = s => document.querySelector(s);
const MAX_FILE_BYTES = 5 * 1024 * 1024;
let raw = '', issues = [];

function showError(message) {
  // Never leave a previous company's report visible after a failed load.
  raw = '';
  issues = [];
  $('main').hidden = true;
  $('#error').textContent = message;
  $('#error').hidden = false;
}

function load(text) {
  try {
    const data = parseData(text), found = analyse(data);
    render(data, found);
    raw = text;
    issues = found;
    $('#error').hidden = true;
    $('main').hidden = false;
    return true;
  } catch (e) {
    showError(`Could not load the data. ${e.message}`);
    return false;
  }
}

$('#dl').onclick = () => raw && download('nexora-filings-original.json', raw);
$('#dlr').onclick = () => raw && download('data-quality-report.json', JSON.stringify(issues, null, 2));

$('#file').onchange = async e => {
  const f = e.target.files?.[0];
  if (!f) return;
  if (f.size > MAX_FILE_BYTES) {
    showError(`This file is too large (${(f.size / 1024 / 1024).toFixed(1)} MB). Please choose a JSON file smaller than 5 MB.`);
    e.target.value = '';
    return;
  }
  try {
    const text = await f.text();
    load(text);
  } catch {
    showError('The selected file could not be read. Please try another JSON file.');
  }
};

fetch('src/data/filings.json')
  .then(r => {
    if (!r.ok) throw new Error();
    return r.text();
  })
  .then(load)
  .catch(() => showError('Sample data could not be fetched. Run "npm start" instead of opening the file directly.'));
