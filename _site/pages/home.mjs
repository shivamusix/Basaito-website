import { services } from '../config.mjs';
import { esc, loop, auditButton, faq, closing } from '../layout.mjs';
import { leadChart } from '../parts.mjs';

const [lead, ...rest] = services;

export default {
  path: '/',
  title: 'Basaito | Performance-led digital marketing agency',
  ogTitle: 'Marketing that turns attention into revenue',
  description: 'Basaito is a performance-led marketing agency. We run paid media, social and creators, websites and search as one system, built around profitable customers.',
  body: `
<section class="hero">
  <div class="wrap">
    <div class="hero-copy">
      <h1>Marketing that turns attention into revenue</h1>
      <p class="lead">We bring in the right customers, fix what happens after the click, and put more money only behind what is proven. One team, from the first ad to the final sale.</p>
      <div class="actions">
        ${auditButton('hero')}
        <a class="btn btn-line" href="/how-we-work">See how we work</a>
      </div>
      <p class="note">Free, 30 minutes. You leave with the three changes we would make first.</p>
    </div>
    <div class="hero-loop">${loop({ id: 'hero', center: ['One number:', 'the sale'], moving: true })}</div>
  </div>
</section>

<section class="band forest">
  <div class="wrap">
    <h2 class="wide">Every report looks good. So where did the profit go?</h2>
    <div class="reports">
      <div><h3>The ads team</h3><p class="ok">Clicks are up</p><p>But nobody checked what those clicks bought.</p></div>
      <div><h3>The social team</h3><p class="ok">Reach is up</p><p>But the people reached never saw a reason to buy.</p></div>
      <div><h3>The website team</h3><p class="ok">Launched on time</p><p>But visitors still leave at the checkout or the form.</p></div>
      <div class="gap"><h3>The sale</h3><p class="ok">Nobody’s job</p><p>This is the gap we close. One team, answerable for the whole path.</p></div>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="head"><h2>Performance marketing leads. Everything else makes it work harder.</h2></div>
    <div class="svc">
      <a class="svc-lead" href="/services/${lead.slug}">
        <h3>${lead.name}</h3>
        <p>We plan and run paid campaigns around what a customer is worth to you. Tracking comes first, creative is tested every week, and budgets rise only when the numbers support it.</p>
        <ul class="tags">${lead.items.map((i) => `<li>${i}</li>`).join('')}</ul>
        <span class="go">See performance marketing</span>
      </a>
      <div class="svc-rest">
${rest.map((s) => `        <a href="/services/${s.slug}"><h3>${esc(s.name)}</h3><p>${s.line}</p></a>`).join('\n')}
      </div>
    </div>
  </div>
</section>

<section class="band white">
  <div class="wrap loop-section" data-loop>
    <div class="loop-art">${loop({ id: 'home' })}</div>
    <div>
      <h2>The Basaito Loop</h2>
      <p class="lead">Growth breaks when channels work alone. The Loop connects them, so every result feeds the next decision.</p>
      <div class="steps">
        <div class="step" data-step="drive"><h3>Drive</h3><p>Bring the right people in through paid media, social, creators and search.</p></div>
        <div class="step" data-step="convert"><h3>Convert</h3><p>Turn that attention into customers with better pages, offers, checkouts and forms.</p></div>
        <div class="step" data-step="scale"><h3>Scale</h3><p>Put more budget behind what is proven, then use what we learned in the next round.</p></div>
      </div>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap split">
    <div>
      <h2>The cheapest lead can be the most expensive one</h2>
      <p>This is the kind of thing an audit finds. One source looks like the bargain until you count only the leads that sales could use.</p>
      <p><a class="link" href="/work#lead-quality">Read the full sample audit</a></p>
    </div>
    ${leadChart()}
  </div>
</section>

<section class="band white">
  <div class="wrap split">
    <h2>What you can hold us to</h2>
    <dl class="promises">
      <div><dt>You own everything</dt><dd>Ad accounts, pixels and data stay in your name, during and after our work.</dd></div>
      <div><dt>You see what we see</dt><dd>Weekly updates and shared dashboards, in plain English.</dd></div>
      <div><dt>We stop what does not work</dt><dd>Budget moves to what is proven. We will tell you when the answer is to spend less.</dd></div>
      <div><dt>No long lock-in</dt><dd>We would rather keep you with results than with paperwork.</dd></div>
    </dl>
  </div>
</section>
${faq([
  ['Do you only run ads?', 'No. Performance marketing is our lead service. We also run social and creators, build and improve websites and apps, and work on search. You can start with one and add others when the numbers call for it.'],
  ['What budget do I need?', 'As a guide, ₹1 lakh a month in India or $1,500 a month elsewhere, for ads alone. Below that, a fixed project or the free audit is a better use of your money. <a href="/how-we-work#levels">See the three levels</a>.'],
  ['How soon will I see results?', 'Quick fixes often show up in the first few weeks. Dependable results usually take 60 to 90 days of testing. Anyone who promises a date before seeing your account is guessing.'],
  ['Which industries do you work with?', 'We choose by stage and need more than by industry. If you have a real product, a way to serve customers and a budget to grow, we can talk.'],
])}
${closing('Let’s find what is leaking first', 'Bring your ads, your content and your website. In 30 minutes we will show you the three changes we would make first, whether or not you hire us.', 'home_close')}`,
};
