// HTML for each page, built from the figures in data.js. Every value is
// escaped before it goes into the page.

import { ageStructure, country, gdpHistory, lifeExpectancyHistory, populationHistory, rentNotes, sources, states, unemploymentNotes } from './data.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const fmtInt = (n) => n.toLocaleString('en-US');
const fmtMoney = (n) => '$' + n.toLocaleString('en-US');

function statCard(value, label, note) {
  return `<div class="card"><div class="big">${esc(value)}</div><div class="lbl">${esc(label)}</div><div class="note">${esc(note)}</div></div>`;
}

function sourceBlock() {
  return `<section class="sources"><h2>Sources</h2><ul>${sources.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
<p>Figures are shown as published by their source; state GDP is rounded to the nearest billion dollars. This site is an independent presentation of public statistics, not an official government publication.</p></section>`;
}

function barRows(items, valueKey, format, maxValue) {
  const max = maxValue || Math.max(...items.map((i) => i[valueKey]));
  return items.map((i) => {
    const pct = Math.round((i[valueKey] / max) * 100);
    return `<div class="bar-row"><span class="bar-label">${esc(i.label)}</span><span class="bar-track"><span class="bar-fill" style="width:${pct}%"></span></span><span class="bar-value">${esc(format(i[valueKey]))}</span></div>`;
  }).join('');
}

export function overview() {
  const density = (country.population2025m * 1e6 / country.landSqKm).toFixed(1);
  const topStates = [...states].slice(0, 5);
  return `<p class="kicker">United States &middot; National statistics &middot; Updated November 2026</p>
<h1>America in Numbers</h1>
<p class="lede">The United States in its own official figures: how many people live here, what the economy produces, how long people live, and how the fifty states compare.</p>
<div class="grid">
${statCard('341.8M', 'Population', '1 July 2025 estimate — Census Bureau')}
${statCard('$30.8T', 'GDP, 2025', 'World Bank, current US dollars')}
${statCard('$90,027', 'GDP per person, 2025', 'World Bank')}
${statCard('4.1%', 'Unemployment', 'October 2026 — Bureau of Labor Statistics')}
${statCard('79.0 yrs', 'Life expectancy', 'Born in 2024 — NCHS')}
${statCard('$80,734', 'Median household income', '2020–2024, 2024 dollars — Census')}
</div>
<h2>Population, 1980–2025</h2>
<canvas class="chart" data-chart="pop" width="860" height="260"></canvas>
<p class="caption">Resident population, millions. 2020 is the decennial census (331,449,281 people); 2025 is the Census Bureau's Vintage 2025 estimate.</p>
<h2>GDP, 2000–2025</h2>
<canvas class="chart" data-chart="gdp" width="860" height="260"></canvas>
<p class="caption">Gross domestic product in current US dollars, trillions. Source: World Bank / Bureau of Economic Analysis.</p>
<h2>The five largest states</h2>
${barRows(topStates.map((s) => ({ label: `${s.name} (${s.abbr})`, v: s.pop })), 'v', (v) => v.toFixed(2) + 'M')}
<p class="caption">Resident population, millions, 2025 estimates. California alone holds more people than the 21 smallest states combined.</p>
<h2>Latest releases</h2>
<ul class="updates">
<li><strong>October 2026 jobs:</strong> national unemployment 4.1%. South Dakota lowest at 2.0%, District of Columbia highest at 5.4%. — BLS, 20 Nov 2026</li>
<li><strong>2025 population:</strong> 341,784,857 people on 1 July 2025, up from 331.4 million at the 2020 Census. — Census Bureau</li>
<li><strong>2025 economy:</strong> GDP $30.8 trillion, $90,027 per person. — World Bank</li>
<li><strong>2024 health:</strong> life expectancy at birth 79.0 years, back above the pre-pandemic level. — NCHS</li>
</ul>
<p><a class="btn" href="#/population">Explore the population &rarr;</a> <a class="btn" href="#/economy">Explore the economy &rarr;</a></p>
${sourceBlock()}`;
}

export function populationPage() {
  const density = (country.population2025m * 1e6 / country.landSqKm).toFixed(1);
  const rows = [...states].sort((a, b) => b.pop - a.pop).map((s) => `<tr><td>${esc(s.name)}</td><td>${esc(s.abbr)}</td><td class="num">${s.pop.toFixed(2)}</td><td class="num">${fmtMoney(Math.round(s.gdpB * 1e9 / (s.pop * 1e6)))}</td></tr>`).join('');
  return `<p><a href="#/">&larr; Overview</a></p>
<h1>Population</h1>
<p class="lede">341.8 million people on 9.8 million square kilometres of land and water — 37.4 people per square kilometre of land.</p>
<div class="grid">
${statCard('341.8M', 'Population, 2025', 'Census Bureau estimate, 1 July 2025')}
${statCard('331.4M', 'Population, 2020', 'Decennial census, 1 April 2020')}
${statCard('39.5 yrs', 'Median age', '2025 estimate — CIA World Factbook')}
${statCard('83.3%', 'Living in urban areas', 'World Bank, 2023')}
${statCard(density, 'People per sq km of land', 'Population ÷ land area')}
${statCard('+10.4M', 'Growth since 2020', '2020 census to 2025 estimate')}
</div>
<h2>How the population grew</h2>
<canvas class="chart" data-chart="pop" width="860" height="260"></canvas>
<table class="tbl"><thead><tr><th>Year</th><th class="num">Population (millions)</th><th>What happened</th></tr></thead><tbody>
${populationHistory.map((p, i) => {
    const prev = i ? populationHistory[i - 1] : null;
    const growth = prev ? `+${(p.pop - prev.pop).toFixed(1)}M since ${prev.year}` : '—';
    return `<tr><td>${p.year}</td><td class="num">${p.pop.toFixed(1)}</td><td>${esc(growth)}</td></tr>`;
  }).join('')}
</tbody></table>
<h2>Age structure, 2024</h2>
${barRows(ageStructure.map((a) => ({ label: a.group, v: a.share })), 'v', (v) => v.toFixed(1) + '%', 100)}
<p class="caption">Share of the population in each age band. About one person in five is under 18, and about one in six is 65 or older.</p>
<h2>States by population</h2>
<p><input id="state-filter" type="search" placeholder="Filter states by name…" aria-label="Filter states by name"></p>
<table class="tbl" id="state-table"><thead><tr><th data-sort="name">State</th><th data-sort="abbr">Abbr.</th><th data-sort="pop" class="num">Population (millions)</th><th data-sort="gdppc" class="num">GDP per person</th></tr></thead><tbody>${rows}</tbody></table>
<p class="caption">Population: Census Bureau Vintage 2025 estimates. GDP per person is state GDP (BEA, 2024) divided by population. Click a column heading to sort.</p>
${sourceBlock()}`;
}

export function economyPage() {
  const gdpRows = [...states].sort((a, b) => b.gdpB - a.gdpB).map((s) => `<tr><td>${esc(s.name)}</td><td class="num">$${fmtInt(s.gdpB)}B</td><td class="num">${s.pop.toFixed(2)}M</td><td class="num">${fmtMoney(Math.round(s.gdpB * 1e9 / (s.pop * 1e6)))}</td></tr>`).join('');
  return `<p><a href="#/">&larr; Overview</a></p>
<h1>Economy</h1>
<p class="lede">The world's largest economy: $30.8 trillion of output in 2025, $90,027 per person, and a labour market with 4.1% unemployment in October 2026.</p>
<div class="grid">
${statCard('$30.8T', 'GDP, 2025', 'World Bank, current US dollars')}
${statCard('$90,027', 'GDP per person', 'World Bank, 2025')}
${statCard('4.1%', 'Unemployment', 'October 2026 — BLS')}
${statCard('$80,734', 'Median household income', '2020–2024 — Census Bureau')}
${statCard('$1,413', 'Median rent a month', 'ACS 5-year estimates to 2024')}
${statCard('$4.10T', 'California GDP', 'Largest state economy — BEA, 2024')}
</div>
<h2>GDP, 2000–2025</h2>
<canvas class="chart" data-chart="gdp" width="860" height="260"></canvas>
<p class="caption">Output nearly tripled in current dollars since 2000, from $10.3 trillion to $30.8 trillion.</p>
<h2>GDP by state, 2024</h2>
<table class="tbl"><thead><tr><th>State</th><th class="num">GDP</th><th class="num">Population</th><th class="num">GDP per person</th></tr></thead><tbody>${gdpRows}</tbody></table>
<p class="caption">Current-dollar GDP by state, Bureau of Economic Analysis. California's economy alone is larger than most countries'.</p>
<h2>Unemployment, October 2026</h2>
${barRows(unemploymentNotes.map((u) => ({ label: u.label, v: u.value })), 'v', (v) => v.toFixed(1) + '%', 6)}
<p class="caption">Unemployment rate, percent of the labour force, seasonally adjusted. National rate 4.1% — BLS, released 20 November 2026. Nineteen states were below the national rate.</p>
<h2>What housing costs</h2>
${barRows(rentNotes.map((r) => ({ label: r.label, v: r.value })), 'v', (v) => '$' + fmtInt(v), 2200)}
<p class="caption">Median gross rent including utilities, dollars a month. Census Bureau, American Community Survey 5-year estimates to 2024.</p>
${sourceBlock()}`;
}

export function peoplePage() {
  return `<p><a href="#/">&larr; Overview</a></p>
<h1>People &amp; Health</h1>
<p class="lede">Americans born in 2024 can expect to live 79.0 years — up from 47.3 years in 1900, and back above the pre-pandemic level after the COVID-19 fall.</p>
<div class="grid">
${statCard('79.0 yrs', 'Life expectancy', 'Born in 2024 — NCHS')}
${statCard('78.4 yrs', 'Life expectancy, 2023', 'NCHS')}
${statCard('47.3 yrs', 'Life expectancy, 1900', 'NCHS')}
${statCard('39.5 yrs', 'Median age', '2025 estimate')}
${statCard('83.3%', 'Urban population', 'World Bank, 2023')}
${statCard('21.7%', 'Under 18', 'Age structure, 2024')}
</div>
<h2>Life expectancy, 1900–2024</h2>
<canvas class="chart" data-chart="life" width="860" height="260"></canvas>
<p class="caption">Life expectancy at birth, years. The sharpest fall in the series came during COVID-19; the 2024 figure is the highest on record.</p>
<table class="tbl"><thead><tr><th>Year</th><th class="num">Life expectancy (years)</th></tr></thead><tbody>
${lifeExpectancyHistory.map((l) => `<tr><td>${l.year}</td><td class="num">${l.years.toFixed(1)}</td></tr>`).join('')}
</tbody></table>
<h2>Age structure, 2024</h2>
${barRows(ageStructure.map((a) => ({ label: a.group, v: a.share })), 'v', (v) => v.toFixed(1) + '%', 100)}
<p class="caption">The 65-and-over share has risen steadily: the median American is now 39.5 years old.</p>
${sourceBlock()}`;
}

export function comparePage() {
  const options = states.map((s) => `<option value="${esc(s.abbr)}">${esc(s.name)}</option>`).join('');
  return `<p><a href="#/">&larr; Overview</a></p>
<h1>Compare states</h1>
<p class="lede">Pick two states and see them side by side: population, output, output per person, and unemployment where published.</p>
<p><label>First state <select id="cmp-a">${options}</select></label>
<label>Second state <select id="cmp-b">${options}</select></label></p>
<div id="cmp-result"></div>
<p class="caption">Population: Census Bureau Vintage 2025 estimates. GDP: BEA, 2024. Unemployment: BLS, October 2026, seasonally adjusted — shown only where this page carries it.</p>
${sourceBlock()}`;
}

export function compareResult(a, b) {
  const gdppc = (s) => Math.round(s.gdpB * 1e9 / (s.pop * 1e6));
  const row = (label, va, vb, fmt) => `<tr><td>${esc(label)}</td><td class="num">${esc(fmt(va))}</td><td class="num">${esc(fmt(vb))}</td></tr>`;
  const unemp = (s) => (s.unemp === null ? '—' : s.unemp.toFixed(1) + '%');
  return `<table class="tbl"><thead><tr><th></th><th class="num">${esc(a.name)}</th><th class="num">${esc(b.name)}</th></tr></thead><tbody>
${row('Population (millions)', a.pop, b.pop, (v) => v.toFixed(2))}
${row('GDP, 2024', a.gdpB, b.gdpB, (v) => '$' + fmtInt(v) + 'B')}
${row('GDP per person', gdppc(a), gdppc(b), (v) => fmtMoney(v))}
${row('Unemployment, Oct 2026', unemp(a), unemp(b), (v) => v)}
</tbody></table>
<p>${esc(a.name)} has <strong>${(a.pop / b.pop).toFixed(2)}&times;</strong> the population of ${esc(b.name)} and <strong>${(a.gdpB / b.gdpB).toFixed(2)}&times;</strong> its GDP. Per person, ${esc(a.name)} produces ${fmtMoney(gdppc(a))} against ${esc(b.name)}'s ${fmtMoney(gdppc(b))}.</p>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no page at this address. <a href="#/">Back to the overview</a>.</p>`;
}
