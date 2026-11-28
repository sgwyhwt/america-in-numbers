// America in Numbers: hash-routed pages, canvas charts and working controls.
// The figures live in data.js, so the site needs no network.
//
//   #/               Overview
//   #/population     Population
//   #/economy        Economy
//   #/people         People & Health
//   #/compare        Compare states
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { compareResult, comparePage, economyPage, missing, overview, peoplePage, populationPage } from './views.js';
import { gdpHistory, lifeExpectancyHistory, populationHistory, states } from './data.js';

const app = document.getElementById('app');

function drawBars(canvas, points, label, format) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const padL = 56;
  const padB = 28;
  const padT = 12;
  const max = Math.max(...points.map((p) => p.value)) * 1.08;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#5b6b7f';
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'right';
  const slot = (W - padL - 16) / points.length;
  const barW = Math.min(64, slot * 0.6);
  points.forEach((p, i) => {
    const x = padL + i * slot + (slot - barW) / 2;
    const h = ((H - padB - padT) * p.value) / max;
    const y = H - padB - h;
    ctx.fillStyle = i === points.length - 1 ? '#b3202c' : '#1b2a4a';
    ctx.fillRect(x, y, barW, h);
    ctx.fillStyle = '#1b2a4a';
    ctx.textAlign = 'center';
    ctx.fillText(format(p.value), x + barW / 2, y - 6);
    ctx.fillStyle = '#5b6b7f';
    ctx.fillText(String(p.year), x + barW / 2, H - 10);
  });
  ctx.strokeStyle = '#c8d0dc';
  ctx.beginPath();
  ctx.moveTo(padL, H - padB + 0.5);
  ctx.lineTo(W - 8, H - padB + 0.5);
  ctx.stroke();
}

function drawCharts() {
  document.querySelectorAll('canvas.chart').forEach((canvas) => {
    const kind = canvas.dataset.chart;
    if (kind === 'pop') drawBars(canvas, populationHistory.map((p) => ({ year: p.year, value: p.pop })), 'Population', (v) => v.toFixed(1) + 'M');
    if (kind === 'gdp') drawBars(canvas, gdpHistory.map((g) => ({ year: g.year, value: g.gdp })), 'GDP', (v) => '$' + v.toFixed(1) + 'T');
    if (kind === 'life') drawBars(canvas, lifeExpectancyHistory.map((l) => ({ year: l.year, value: l.years })), 'Life expectancy', (v) => v.toFixed(1));
  });
}

function stateByAbbr(abbr) {
  return states.find((s) => s.abbr === abbr) || states[0];
}

function renderCompare() {
  const a = stateByAbbr(document.getElementById('cmp-a').value);
  const b = stateByAbbr(document.getElementById('cmp-b').value);
  document.getElementById('cmp-result').innerHTML = compareResult(a, b);
}

function wireCompare() {
  const selA = document.getElementById('cmp-a');
  const selB = document.getElementById('cmp-b');
  if (!selA || !selB) return;
  selA.value = 'CA';
  selB.value = 'TX';
  selA.addEventListener('change', renderCompare);
  selB.addEventListener('change', renderCompare);
  renderCompare();
}

function wireStateTable() {
  const input = document.getElementById('state-filter');
  const table = document.getElementById('state-table');
  if (!input || !table) return;
  const tbody = table.querySelector('tbody');
  const original = Array.from(tbody.rows);
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    original.forEach((row) => {
      row.style.display = row.cells[0].textContent.toLowerCase().includes(q) ? '' : 'none';
    });
  });
  let sortKey = 'pop';
  let sortDir = -1;
  table.querySelectorAll('th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      sortDir = key === sortKey ? -sortDir : key === 'name' || key === 'abbr' ? 1 : -1;
      sortKey = key;
      const gdppc = (row) => {
        const s = states.find((x) => x.name === row.cells[0].textContent);
        return s ? Math.round(s.gdpB * 1e9 / (s.pop * 1e6)) : 0;
      };
      const value = (row) => {
        if (key === 'name') return row.cells[0].textContent;
        if (key === 'abbr') return row.cells[1].textContent;
        if (key === 'pop') return parseFloat(row.cells[2].textContent);
        return gdppc(row);
      };
      const sorted = [...original].sort((a, b) => {
        const va = value(a);
        const vb = value(b);
        return (va < vb ? -1 : va > vb ? 1 : 0) * sortDir;
      });
      sorted.forEach((row) => tbody.appendChild(row));
    });
  });
}

const routes = {
  '': overview,
  population: populationPage,
  economy: economyPage,
  people: peoplePage,
  compare: comparePage,
};

function render() {
  window.__shotReady = false;
  const page = (location.hash.match(/^#\/([a-z]*)?/) || [])[1] || '';
  const view = routes[page];
  if (view) {
    app.innerHTML = view();
    document.title = page ? `${page[0].toUpperCase()}${page.slice(1)} | America in Numbers` : 'America in Numbers — United States National Statistics';
  } else {
    app.innerHTML = missing();
    document.title = 'Not found | America in Numbers';
  }
  drawCharts();
  wireCompare();
  wireStateTable();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
