'use strict';

const totals = [
  [63, 146850], [110, 230890], [95, 234165], [118, 311305], [105, 268760], [103, 236410],
  [105, 230635], [107, 268125], [116, 274770], [151, 321355], [137, 308610], [87, 201080],
  [76, 206020], [83, 180445], [77, 148660], [91, 189645], [79, 212400], [97, 242320],
];
const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const formatTime = (index) => {
  const minutes = 19 * 60 + index * 10;
  return String(Math.floor(minutes / 60)) + ':' + String(minutes % 60).padStart(2, '0');
};
const bars = document.querySelector('#bars');
const table = document.querySelector('#block-table');
const selectedGmv = document.querySelector('#selected-gmv');
const selectedDetail = document.querySelector('#selected-detail');
const peak = totals.reduce((best, current, index) => current[1] > totals[best][1] ? index : best, 0);
let selected = null;

function select(button, amount, label) {
  if (selected) selected.setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-pressed', 'true');
  selected = button;
  selectedGmv.textContent = amount;
  selectedDetail.textContent = label;
}

totals.forEach(([orders, cents], index) => {
  const period = formatTime(index) + '–' + formatTime(index + 1);
  const amount = dollars.format(cents / 100);
  const label = period + ' · ' + orders + ' orders';
  const bar = document.createElement('button');
  bar.type = 'button';
  bar.className = 'bar';
  bar.style.setProperty('--bar', (cents / 4000) + '%');
  bar.setAttribute('aria-label', period + ', ' + orders + ' orders, ' + amount);
  bar.setAttribute('aria-pressed', 'false');
  bar.title = period + ' — ' + amount;
  bar.addEventListener('click', () => select(bar, amount, label));
  bars.append(bar);
  if (index === peak) select(bar, amount, label);

  const row = table.insertRow();
  const heading = document.createElement('th');
  heading.scope = 'row';
  heading.textContent = period;
  row.append(heading);
  row.insertCell().textContent = orders;
  row.insertCell().textContent = amount;
});

