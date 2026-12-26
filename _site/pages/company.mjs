import { levels } from '../config.mjs';
import { loop, closing, faq } from '../layout.mjs';
import { levelTable } from '../parts.mjs';

const howWeWork = {
  path: '/how-we-work',
  title: 'How we work: the first 90 days and budgets | Basaito',
  description: 'The Basaito Loop, what happens in each of the first 90 days, what we need from you, and how Launch, Growth and Scale are set by monthly ad budget.',
  body: `
<section class="hero-inner">
  <div class="wrap">
    <h1>No black box. Here is what happens</h1>
    <p class="lead">What we do, in what order, what it needs from you, and what kind of budget it suits.</p>
  </div>
</section>
<section class="band white">
  <div class="wrap">
    <div class="head"><h2>The first 90 days</h2></div>
    <ol class="days">
      <li><p class="when">Before we start</p><h3>Free growth audit</h3><p>We review your ads, content, creators and site. You get a clear list of what is leaking and what to fix first, whether or not you hire us.</p></li>
      <li><p class="when">Week 1</p><h3>Growth plan</h3><p>A 90-day plan with channels, budgets, creative direction and the targets we will hold ourselves to.</p></li>
      <li><p class="when">Weeks 2 to 4</p><h3>Launch and fix</h3><p>Tracking set up properly, campaigns live, and the first page fixes shipped.</p></li>
      <li><p class="when">Weeks 4 to 8</p><h3>Test and improve</h3><p>Creative, audiences, offers and pages tested weekly. What works gets more budget. What does not gets cut.</p></li>
      <li><p class="when">Weeks 8 to 12</p><h3>Scale</h3><p>We put more behind the winners, report what changed in plain English, and plan the next round.</p></li>
    </ol>
  </div>
</section>
<section class="band forest">
  <div class="wrap loop-section" data-loop>
    <div class="loop-art">${loop({ id: 'how' })}</div>
    <div>
      <h2>The question we ask at each turn of the Loop</h2>
      <div class="steps">
        <div class="step" data-step="drive"><h3>Drive</h3><p>Are the right people arriving, at a cost that leaves you a profit?</p></div>
        <div class="step" data-step="convert"><h3>Convert</h3><p>What stops them from buying or enquiring once they arrive?</p></div>
        <div class="step" data-step="scale"><h3>Scale</h3><p>What is proven well enough to deserve more money, and what did it teach us?</p></div>
      </div>
    </div>
  </div>
</section>
<section class="band" id="levels">
  <div class="wrap">
    <div class="head"><h2>Launch, Growth or Scale</h2><p>Your monthly ad budget decides how many things we can do well at once. We would rather do one channel properly than four thinly.</p></div>
    ${levelTable(levels)}
    <p class="note">Below the Launch range, a small budget cannot pay for both the ads and the management. Take the free audit, or ask us about a fixed project instead.</p>
  </div>
</section>
<section class="band white">
  <div class="wrap split">
    <div><h2>What we need from you</h2><p>The work moves at the speed of these five things.</p></div>
    <ul class="checks">
      <li><b>Access</b> To ad accounts, analytics and your site, with you as the owner.</li>
      <li><b>Real numbers</b> Margins, repeat rate or deal value. We cannot aim for profit without them.</li>
      <li><b>One decision maker</b> Someone who can approve ads and changes without a committee.</li>
      <li><b>Feedback on lead quality</b> If you sell through a sales team, we need to know which leads were good.</li>
      <li><b>Honest news</b> Stock problems, price changes and bad reviews. They all show up in the numbers.</li>
    </ul>
  </div>
</section>
${faq([
  ['What will I see every week?', 'A short update in plain English: what we spent, what it brought in, what we changed and what we will do next. You also have the shared dashboard at any time.'],
  ['Do you lock me into a long contract?', 'No long lock-ins. We do ask for enough time to run a fair test, because results usually take 60 to 90 days to settle.'],
  ['Who will work on my account?', 'Our in-house and partner team, chosen for the services you need. You will know who is responsible for your account from the first week.'],
  ['What do you charge?', 'It depends on the number of channels, the creative needed and the size of the budget. You will get a written quote after the audit, separate from your ad spend.'],
], 'Before you ask')}
${closing('Start with the free audit', 'It is the first step of the process above, and it is useful even if it is the only one you take.', 'how_close')}`,
};

const about = {
  path: '/about',
  title: 'About Basaito | Performance-led marketing agency, Gurugram',
  description: 'Basaito is a performance-led marketing agency based in Gurugram, India, working with brands globally. Founded by performance marketer Shivam Prajapati.',
  body: `
<section class="hero-inner">
  <div class="wrap">
    <h1>One team, answerable for the sale</h1>
    <p class="lead">Basaito is a performance-led marketing agency based in Gurugram, India. We work with growing brands around the world.</p>
  </div>
</section>
<section class="band white">
  <div class="wrap split">
    <h2>Why Basaito exists</h2>
    <div class="prose">
      <p class="lead">Basaito was founded by Shivam Prajapati, a performance marketer who has run Meta and Google campaigns for consumer, fintech, education and healthcare brands.</p>
      <p>The same gap kept showing up. The ads team was judged on clicks, the social team on reach, and the website belonged to someone else. When sales stalled, each could show a good report, and nobody was responsible for the sale.</p>
      <p>Basaito puts those jobs in one team with one number to answer for. That idea became the Basaito Loop: drive the right people in, convert them, then scale only what is proven.</p>
    </div>
  </div>
</section>
<section class="band forest">
  <div class="wrap split">
    <div><h2>The team</h2><p>Our in-house and partner team covers all four services. You get the people your work needs, led by performance marketing.</p></div>
    <ul class="team">
      <li><b>Performance marketing</b>Paid media, tracking and reporting</li>
      <li><b>Social and creators</b>Content, creator partnerships and UGC</li>
      <li><b>Websites, apps and CRO</b>Design, development and testing</li>
      <li><b>SEO and AI search</b>Technical work and content</li>
    </ul>
  </div>
</section>
<section class="band">
  <div class="wrap">
    <div class="head"><h2>How we make decisions</h2></div>
    <div class="cols2">
      <div><h3>Money before metrics</h3><p>We lead with customers, cost and profit. Reach and likes come second.</p></div>
      <div><h3>Proof before budget</h3><p>An idea gets a small test before it gets a large budget, including our own ideas.</p></div>
      <div><h3>Plain words</h3><p>If a report needs a translator, we wrote it badly.</p></div>
      <div><h3>No borrowed glory</h3><p>We publish a result only when we can show what it was, when it happened, what our part was and the evidence.</p></div>
    </div>
  </div>
</section>
${closing('Meet us over your own numbers', 'The free audit is the quickest way to see how we think. Bring your account, your site and your hardest question.', 'about_close')}`,
};

export default [howWeWork, about];
