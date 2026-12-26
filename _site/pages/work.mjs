import { closing } from '../layout.mjs';
import { SAMPLE, leadChart } from '../parts.mjs';

const label = `<p class="sample">${SAMPLE}</p>`;

// Real case studies go above the samples, one at a time, once their proof is approved.
export default {
  path: '/work',
  title: 'Our work and sample audits | Basaito',
  description: 'See how Basaito finds and fixes marketing leaks, through two worked sample audits: an online store losing money on ads, and a B2B firm with junk leads.',
  body: `
<section class="hero-inner">
  <div class="wrap">
    <h1>See how we think before you spend anything</h1>
    <p class="lead">Below are two worked audits, one for an online store and one for a B2B company. They are samples with illustrative figures, so you can check our reasoning line by line.</p>
  </div>
</section>
<section class="band white" id="store">
  <div class="wrap">
    ${label}
    <h2 class="wide">The store that sold more and earned less</h2>
    <p class="lead">A skincare store spends ₹5,00,000 a month on ads and gets 500 orders at ₹1,600 each. The ad account shows a 1.6 return. After product and delivery costs, the store keeps 60% of each sale.</p>
    <div class="sum">
      <div><b>₹8,00,000</b><span>sales from ads</span></div>
      <div><b>₹4,80,000</b><span>left after product and delivery costs</span></div>
      <div><b>₹5,00,000</b><span>spent on ads</span></div>
      <div class="bad"><b>−₹20,000</b><span>the month’s real result, before salaries and rent</span></div>
    </div>
    <h3 class="sub">Where people leave</h3>
    <div class="funnel">
      <div style="--w:100%"><b>25,000</b><span>visits from ads</span></div>
      <div style="--w:62%"><b>2,000</b><span>added to cart</span></div>
      <div style="--w:42%"><b>1,000</b><span>reached checkout</span></div>
      <div style="--w:28%"><b>500</b><span>ordered</span></div>
    </div>
    <p class="note">Bars show the order of the steps and are not to scale.</p>
    <div class="finds">
      <div><h3>1. Delivery charge appears at the last step</h3><p>Half of the people who reach checkout leave. A ₹120 charge shows up only there. Show it on the product page, or build it into the price.</p></div>
      <div><h3>2. ₹1,00,000 goes to people who already buy</h3><p>Two campaigns mostly reach past customers, and most of them would come back by email. Cut that spend, then watch whether total orders fall.</p></div>
      <div><h3>3. One ad carries 70% of the spend</h3><p>It has been running for months and costs more each week. Brief three new creator videos before raising any budget.</p></div>
    </div>
    <p class="verdict"><strong>Why the checkout comes first.</strong> If 60% of people finished checkout instead of 50%, the same ad spend would bring 600 orders and ₹9,60,000 in sales. That leaves ₹5,76,000 after costs, and turns a ₹20,000 loss into ₹76,000 before salaries and rent.</p>
  </div>
</section>
<section class="band" id="lead-quality">
  <div class="wrap">
    ${label}
    <h2 class="wide">The cheapest leads were the ones nobody could use</h2>
    <p class="lead">A software company spends $12,000 a month and gets 300 leads at $40 each. The report looks fine. The sales team says the leads are poor. Both are right.</p>
    ${leadChart()}
    <div class="table-box"><table class="stack">
      <thead><tr><th scope="col">Source</th><th scope="col">Spend</th><th scope="col">Leads</th><th scope="col">Qualified</th><th scope="col">Cost per qualified lead</th></tr></thead>
      <tbody>
        <tr><th scope="row">Broad search</th><td data-l="Spend">$5,000</td><td data-l="Leads">200</td><td data-l="Qualified">10</td><td data-l="Per qualified">$500</td></tr>
        <tr><th scope="row">High-intent search</th><td data-l="Spend">$4,800</td><td data-l="Leads">60</td><td data-l="Qualified">30</td><td data-l="Per qualified">$160</td></tr>
        <tr><th scope="row">LinkedIn</th><td data-l="Spend">$2,200</td><td data-l="Leads">40</td><td data-l="Qualified">5</td><td data-l="Per qualified">$440</td></tr>
        <tr class="total"><th scope="row">Total</th><td data-l="Spend">$12,000</td><td data-l="Leads">300</td><td data-l="Qualified">45</td><td data-l="Per qualified">$267</td></tr>
      </tbody>
    </table></div>
    <div class="finds">
      <div><h3>1. Agree what a good lead is</h3><p>Marketing counts every form. Sales counts companies with a need, a budget and a decision maker. Write one definition and use it in both places.</p></div>
      <div><h3>2. Send that answer back to the ads</h3><p>The ad platforms are being asked for forms, so they find form fillers. Report qualified leads instead, so they look for more of those.</p></div>
      <div><h3>3. Move money in steps</h3><p>Shift part of the broad search budget to high-intent terms. Those searches are limited, so watch the cost of each extra qualified lead as spend rises.</p></div>
    </div>
  </div>
</section>
<section class="band forest">
  <div class="wrap split">
    <div><h2>What a Basaito case study must show</h2><p>Real case studies will join this page one at a time, each with all four of these beside it.</p></div>
    <ul class="team">
      <li><b>The brand</b>Its type, and its name when we have permission</li>
      <li><b>The period</b>Exact dates, not “in months”</li>
      <li><b>Our part</b>What we did, and what was already working</li>
      <li><b>The evidence</b>Where each number comes from</li>
    </ul>
  </div>
</section>
${closing('Now try it on your own numbers', 'Your audit follows the same steps, using your account and your site.', 'work_close')}`,
};
