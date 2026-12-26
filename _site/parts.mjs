// Pieces shared by more than one page.
export const SAMPLE = 'Sample audit. Not a client project.';

const rows = [
  ['Broad search', 25, 500], ['LinkedIn', 55, 440], ['High-intent search', 80, 160],
];
const bars = (col, max) => rows.map((r) =>
  `<div class="bar"><span>${r[0]}</span><i style="width:${Math.round((r[col] / max) * 100)}%"></i><b>$${r[col]}</b></div>`).join('');

export const leadChart = () => `<figure class="chart">
      <div class="chart-cols">
        <div><h3>Cost per lead</h3>${bars(1, 80)}</div>
        <div class="chart-true"><h3>Cost per qualified lead</h3>${bars(2, 500)}</div>
      </div>
      <figcaption><strong>${SAMPLE}</strong> Figures are illustrative.</figcaption>
    </figure>`;

export const levelTable = (levels) => `<div class="levels" data-currency="usd">
      <div class="switch" role="group" aria-label="Show budgets in"><button type="button" data-set="usd" aria-pressed="true">US dollars</button><button type="button" data-set="inr" aria-pressed="false">Indian rupees</button></div>
      <div class="levels-grid">
${levels.map((l) => `        <div class="level"><h3>${l.name}</h3><p class="amount"><span class="usd">${l.usd}</span><span class="inr">${l.inr}</span></p><p class="per">monthly ad budget, excluding our fee</p><p class="best">${l.best}</p><ul>${l.run.map((r) => `<li>${r}</li>`).join('')}</ul></div>`).join('\n')}
      </div>
    </div>`;
