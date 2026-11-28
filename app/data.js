// America in Numbers — the figures behind the site.
//
// Every number below comes from a public official source, and each page names
// its source next to the figure: the U.S. Census Bureau, the Bureau of Labor
// Statistics (BLS), the Bureau of Economic Analysis (BEA), the National Center
// for Health Statistics (NCHS) and the World Bank. Figures are for the United
// States (50 states + District of Columbia) unless a state is named.

export const country = {
  name: 'United States of America',
  shortName: 'United States',
  capital: 'Washington, D.C.',
  areaSqKm: 9833517,
  landSqKm: 9147593,
  // 341,784,857 people on 1 July 2025 (Census Bureau Vintage 2025 estimate);
  // the World Bank puts the 2025 total at 341.8 million.
  population2025: 341784857,
  population2025m: 341.8,
  // 2020 Census: 331,449,281.
  population2020: 331449281,
  // World Bank, current US$, 2025.
  gdp2025T: 30.8,
  gdpPerCapita2025: 90027,
  // Census Bureau QuickFacts: median household income in 2024 dollars, 2020-2024.
  medianHouseholdIncome: 80734,
  // BLS, seasonally adjusted, October 2026.
  unemploymentOct2026: 4.1,
  // NCHS: a baby born in 2024 could expect 79.0 years.
  lifeExpectancy2024: 79.0,
  // CIA World Factbook 2025 estimate.
  medianAge: 39.5,
  // World Bank: urban share of population, 2023.
  urbanShare: 83.3,
  // American Community Survey 5-year estimates to 2024: median gross rent.
  medianRent: 1413,
};

// Resident population at each census / estimate, in millions.
export const populationHistory = [
  { year: 1980, pop: 226.5 },
  { year: 1990, pop: 248.7 },
  { year: 2000, pop: 281.4 },
  { year: 2010, pop: 308.7 },
  { year: 2020, pop: 331.4 },
  { year: 2025, pop: 341.8 },
];

// GDP in current US dollars, trillions (World Bank / BEA).
export const gdpHistory = [
  { year: 2000, gdp: 10.3 },
  { year: 2005, gdp: 13.0 },
  { year: 2010, gdp: 15.0 },
  { year: 2015, gdp: 18.2 },
  { year: 2020, gdp: 21.1 },
  { year: 2024, gdp: 29.7 },
  { year: 2025, gdp: 30.8 },
];

// Life expectancy at birth, years (NCHS).
export const lifeExpectancyHistory = [
  { year: 1900, years: 47.3 },
  { year: 1950, years: 68.2 },
  { year: 1980, years: 73.7 },
  { year: 2000, years: 76.8 },
  { year: 2018, years: 78.7 },
  { year: 2023, years: 78.4 },
  { year: 2024, years: 79.0 },
];

// Age structure, 2024 estimate, percent of population (Census Bureau).
export const ageStructure = [
  { group: 'Under 18', share: 21.7 },
  { group: '18 to 64', share: 60.4 },
  { group: '65 and over', share: 17.9 },
];

// The ten largest states. Population: Census Bureau Vintage 2025 estimates
// (millions). GDP: BEA current-dollar GDP by state, 2024 (billions of dollars).
// Unemployment: BLS Local Area Unemployment Statistics, seasonally adjusted,
// October 2026, where published here (null = not shown on this page).
export const states = [
  { name: 'California', abbr: 'CA', pop: 39.36, gdpB: 4103, unemp: 5.0 },
  { name: 'Texas', abbr: 'TX', pop: 31.29, gdpB: 2709, unemp: 4.4 },
  { name: 'Florida', abbr: 'FL', pop: 23.37, gdpB: 1684, unemp: 4.3 },
  { name: 'New York', abbr: 'NY', pop: 19.87, gdpB: 2297, unemp: null },
  { name: 'Pennsylvania', abbr: 'PA', pop: 13.08, gdpB: 990, unemp: null },
  { name: 'Illinois', abbr: 'IL', pop: 12.71, gdpB: 1085, unemp: null },
  { name: 'Ohio', abbr: 'OH', pop: 11.88, gdpB: 872, unemp: null },
  { name: 'Georgia', abbr: 'GA', pop: 11.18, gdpB: 857, unemp: null },
  { name: 'North Carolina', abbr: 'NC', pop: 11.05, gdpB: 806, unemp: null },
  { name: 'Michigan', abbr: 'MI', pop: 10.09, gdpB: 676, unemp: null },
];

// State unemployment extremes, October 2026 (BLS, seasonally adjusted).
export const unemploymentNotes = [
  { label: 'Lowest: South Dakota', value: 2.0 },
  { label: 'Next lowest: North Dakota', value: 2.2 },
  { label: 'Highest: District of Columbia', value: 5.4 },
  { label: 'California', value: 5.0 },
  { label: 'Texas', value: 4.4 },
  { label: 'Florida', value: 4.3 },
];

// Median gross rent a month, ACS 5-year estimates to 2024 (Census Bureau).
export const rentNotes = [
  { label: 'United States', value: 1413 },
  { label: 'California (highest state)', value: 2036 },
  { label: 'Hawaii', value: 1971 },
  { label: 'West Virginia (lowest state)', value: 872 },
];

export const sources = [
  'U.S. Census Bureau — Vintage 2025 population estimates; 2020 Census; QuickFacts; American Community Survey 5-year estimates to 2024',
  'World Bank — World Development Indicators, updated 8 October 2026 (population and GDP through 2025)',
  'U.S. Bureau of Labor Statistics — State Employment and Unemployment, October 2026 (released 20 November 2026)',
  'U.S. Bureau of Economic Analysis — GDP by state, 2024 (current dollars)',
  'National Center for Health Statistics — life expectancy at birth, 1900–2024',
];
