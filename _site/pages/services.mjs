import { site, services as list } from '../config.mjs';
import { esc, auditButton, faq, closing } from '../layout.mjs';

const crumbs = (s) => ({ '@type': 'BreadcrumbList', itemListElement: [
  { '@type': 'ListItem', position: 1, name: 'Services', item: `${site.url}/services` },
  { '@type': 'ListItem', position: 2, name: s.name, item: `${site.url}/services/${s.slug}` },
] });

const service = (slug, p) => {
  const s = list.find((x) => x.slug === slug);
  const others = list.filter((x) => x !== s);
  return {
    path: `/services/${slug}`, title: p.title, description: p.description,
    schema: [{ '@type': 'Service', name: s.name, serviceType: s.name, description: p.description, url: `${site.url}/services/${slug}`, provider: { '@id': `${site.url}/#organization` } }, crumbs(s)],
    body: `
<section class="hero-inner">
  <div class="wrap">
    <p class="crumb"><a href="/services">Services</a> / ${esc(s.name)}</p>
    <h1>${p.h1}</h1>
    <p class="lead">${p.lead}</p>
    ${auditButton(`${slug}_hero`)}
  </div>
</section>
${p.body}
<section class="band forest slim">
  <div class="wrap split">
    <h2>What AI does for you here</h2>
    <p class="lead">${p.ai}</p>
  </div>
</section>
${faq(p.faq)}
<section class="band">
  <div class="wrap">
    <h2>What it works with</h2>
    <div class="links3">
${others.map((o) => `      <a href="/services/${o.slug}"><h3>${esc(o.name)}</h3><p>${p.with[o.slug]}</p></a>`).join('\n')}
    </div>
  </div>
</section>
${closing(p.close[0], p.close[1], `${slug}_close`)}`,
  };
};

const field = (id, label, value, attrs = '') => `<label for="${id}">${label}<input id="${id}" type="number" inputmode="decimal" min="0" step="any" value="${value}" ${attrs}></label>`;

const overview = {
  path: '/services',
  title: 'Digital marketing services | Basaito',
  description: 'Performance marketing, social and creators, websites, apps and CRO, and SEO and AI search. Four services run by one team as one system.',
  body: `
<section class="hero-inner">
  <div class="wrap">
    <h1>Four services, run as one system</h1>
    <p class="lead">Performance marketing leads. The other three make every click it buys worth more. You can start with one and add the rest when the numbers call for it.</p>
  </div>
</section>
<section class="band white">
  <div class="wrap rows">
${list.map((s) => `    <a class="row" href="/services/${s.slug}"><h2>${esc(s.name)}</h2><div><p>${s.line}</p><p class="items">${s.items.join(', ')}</p></div></a>`).join('\n')}
  </div>
</section>
<section class="band">
  <div class="wrap">
    <div class="head"><h2>What each service does in the Loop</h2></div>
    <div class="table-box"><table class="stack">
      <thead><tr><th scope="col">Service</th><th scope="col">Drive</th><th scope="col">Convert</th><th scope="col">Scale</th></tr></thead>
      <tbody>
        <tr><th scope="row">Performance Marketing</th><td data-l="Drive">Reaches people who are ready to buy</td><td data-l="Convert">Matches each ad to the right page and offer</td><td data-l="Scale">Moves budget to what is proven</td></tr>
        <tr><th scope="row">Social &amp; Creators</th><td data-l="Drive">Earns attention people choose to give</td><td data-l="Convert">Shows the product in real hands</td><td data-l="Scale">Supplies fresh ads before the old ones tire</td></tr>
        <tr><th scope="row">Websites, Apps &amp; CRO</th><td data-l="Drive">Loads fast and says one clear thing</td><td data-l="Convert">Removes what stops the sale or enquiry</td><td data-l="Scale">Makes each extra visitor worth more</td></tr>
        <tr><th scope="row">SEO &amp; AI Search</th><td data-l="Drive">Answers buyers while they research</td><td data-l="Convert">Gives them the facts they need to choose</td><td data-l="Scale">Builds demand you do not pay for by the click</td></tr>
      </tbody>
    </table></div>
  </div>
</section>
<section class="band white">
  <div class="wrap split">
    <div><h2>Not sure where to start?</h2><p>Find the line that sounds most like your last review meeting.</p></div>
    <ul class="starts">
      <li><a href="/services/performance-marketing"><span>Cost per customer jumps each time we raise the budget</span><b>Performance Marketing</b></a></li>
      <li><a href="/services/social-creators"><span>Our ads look tired and we never have enough new ones</span><b>Social &amp; Creators</b></a></li>
      <li><a href="/services/websites-apps-cro"><span>People click, look around and leave</span><b>Websites, Apps &amp; CRO</b></a></li>
      <li><a href="/services/seo-ai-search"><span>If we stopped the ads tomorrow, the enquiries would stop too</span><b>SEO &amp; AI Search</b></a></li>
    </ul>
  </div>
</section>
${closing('Still not sure? Start with the audit', 'We will look at the whole path and tell you which one to fix first. If the answer is something we do not need to do for you, we will say so.', 'services_close')}`,
};

const performance = service('performance-marketing', {
  title: 'Performance marketing agency | Meta, Google, YouTube, LinkedIn | Basaito',
  description: 'Paid campaigns on Meta, Google, YouTube and LinkedIn, built around what a customer is worth to you. Tracking first, weekly creative tests, budgets raised on proof.',
  h1: 'Paid media that answers to profit, not clicks',
  lead: 'We plan and run campaigns on Meta, Google, YouTube and LinkedIn, built around what a customer is worth to you.',
  body: `
<section class="band white">
  <div class="wrap split">
    <div><h2>Start with what you can afford to pay for a customer</h2>
    <p>A return that looks healthy in the ad account can still lose money. Put in one typical order and see where your line is. This is the first number we agree with you.</p></div>
    <form class="calc" data-calc="margin">
      ${field('order', 'Average order value', 100)}
      ${field('cost', 'Product, delivery and payment costs per order', 40)}
      ${field('profit', 'Profit you want to keep per order', 15)}
      <output for="order cost profit" aria-live="polite">
        <span><b data-out="cpa">45</b>most you can pay in ads for one order</span>
        <span><b data-out="target">2.22</b>return on ad spend you need to keep that profit</span>
        <span><b data-out="even">1.67</b>return on ad spend where you break even</span>
      </output>
      <p class="note">Works in any currency. It covers the first order only, so repeat purchases can move the line.</p>
    </form>
  </div>
</section>
<section class="band">
  <div class="wrap">
    <div class="head"><h2>What we run</h2></div>
    <div class="cols4">
      <div><h3>Meta</h3><p>Facebook and Instagram campaigns with a simple structure and enough creative for the system to learn from.</p></div>
      <div><h3>Google</h3><p>Search, Shopping and Performance Max, with wasted search terms cut and brand searches reported separately.</p></div>
      <div><h3>YouTube</h3><p>Video that builds demand, judged on what it adds and not on views.</p></div>
      <div><h3>LinkedIn</h3><p>For considered B2B sales, where the right job title matters more than a cheap click.</p></div>
    </div>
  </div>
</section>
<section class="band white">
  <div class="wrap split">
    <div><h2>Four checks before we raise a budget</h2><p>Scaling too early is the most common way to turn a good month into a bad quarter.</p></div>
    <ol class="gates">
      <li><h3>Can we trust the tracking?</h3><p>Orders or leads in the ad account are compared with your store or CRM.</p></li>
      <li><h3>Is it still profitable at the next order, not only on average?</h3><p>The average hides what the last bit of spend really bought.</p></li>
      <li><h3>Is there a second winning ad?</h3><p>One ad carrying the account is a risk, not a result.</p></li>
      <li><h3>Can the page and the team handle more?</h3><p>Stock, checkout and sales follow-up come before more traffic.</p></li>
    </ol>
  </div>
</section>`,
  ai: 'We spot tired ads and wasted search terms sooner, so less of your budget goes to what has stopped working. A person makes every budget decision.',
  faq: [
    ['Do I keep my ad accounts?', 'Yes. Accounts, pixels and data stay in your name from the first day. If we part ways, you lose nothing.'],
    ['Do you make the ads too?', 'Yes. We write, brief and produce ads, including creator content. We can also work with a designer or team you already have.'],
    ['Can you promise a return?', 'No, and we would be careful of anyone who does. We agree targets with you, show progress against them every week and tell you early if they look out of reach.'],
    ['We already have an agency. Is an audit still useful?', 'Yes. You will get a clear second opinion, and you can hand the list straight to your current team.'],
  ],
  with: {
    'social-creators': 'Creators give your campaigns new ads to test before the current ones wear out.',
    'websites-apps-cro': 'A better page lowers your cost per customer without touching the bid.',
    'seo-ai-search': 'Paid search shows which terms sell. SEO then earns them without paying per click.',
  },
  close: ['See where your ad budget is leaking', 'We will look inside your account with you and name the three changes we would make first.'],
});

const social = service('social-creators', {
  title: 'Social media, influencer and UGC agency | Basaito',
  description: 'Social media management, influencer campaigns and user-generated content. We test content in your feed, then turn the best of it into ads that sell.',
  h1: 'Content that earns its place in the sales numbers',
  lead: 'We run your social channels, find and brief creators, and produce content people want to watch. The best of it becomes ads.',
  body: `
<section class="band white">
  <div class="wrap">
    <div class="head"><h2>One shoot should not end as one post</h2><p>Here is how a single day of content keeps working.</p></div>
    <ol class="flow">
      <li><h3>Shoot</h3><p>One brief, several openings, several endings. Planned so the parts can be swapped.</p></li>
      <li><h3>Post</h3><p>The first versions run on your channels. Watch time and saves show what holds attention.</p></li>
      <li><h3>Advertise</h3><p>The strongest pieces run as ads, with the creator’s permission in place.</p></li>
      <li><h3>Learn</h3><p>What sold shapes the next brief. The weak ideas stop there.</p></li>
    </ol>
  </div>
</section>
<section class="band">
  <div class="wrap thirds">
    <div><h2>Social media management</h2><p>A content plan tied to what you sell, then design, reels, captions, publishing and replies. Built for Instagram, LinkedIn and YouTube, depending on where your buyers are.</p></div>
    <div><h2>Influencers</h2><p>We find creators whose audience matches your buyer, agree terms and usage rights in writing, brief them and track what each one brings in.</p></div>
    <div><h2>UGC</h2><p>Short, honest videos made for ads: product in use, common doubts answered, before and after where it is true and allowed.</p></div>
  </div>
</section>
<section class="band white">
  <div class="wrap split">
    <div><h2>What we check before we pay a creator</h2><p>Follower count is the easiest number to buy, so it is the last one we look at.</p></div>
    <ul class="checks">
      <li><b>Audience</b> Do their followers live where you sell, and can they afford it?</li>
      <li><b>Comments</b> Are people asking real questions, or posting the same emoji?</li>
      <li><b>Past partnerships</b> Have they promoted a rival, or a new brand every week?</li>
      <li><b>Rights</b> Can we use the video in ads, for how long and in which countries?</li>
      <li><b>Disclosure</b> Will the post be clearly marked as paid, as the rules require?</li>
    </ul>
  </div>
</section>`,
  ai: 'You get more hooks and versions to test from each shoot, so one day of filming goes further. A person checks everything before it goes live.',
  faq: [
    ['Can you only manage our Instagram?', 'Yes, if that is where your buyers are. We will still ask what the page is meant to do for sales, because that changes what we post.'],
    ['How do you measure influencer campaigns?', 'With trackable links and codes, plus a question at checkout or on the form about where people heard of you. We also compare sales before, during and after. No single method catches everything.'],
    ['Do creators own the content?', 'It depends on the agreement, so we settle usage rights in writing before filming. You will know what you can use, where and until when.'],
    ['Do we need to appear on camera?', 'It helps, but it is not required. Creators, customers and product footage can carry most of the work.'],
  ],
  with: {
    'performance-marketing': 'Winning posts become ads, with spend behind them only once they prove themselves.',
    'websites-apps-cro': 'Creator videos and real questions make product pages easier to trust.',
    'seo-ai-search': 'The questions people ask in comments become useful pages on your site.',
  },
  close: ['Find out what your content is really selling', 'Bring your last month of posts. We will show you which ones deserve a budget and what to make next.'],
});

const web = service('websites-apps-cro', {
  title: 'Website, app and conversion (CRO) agency | Basaito',
  description: 'Websites, landing pages, online stores and apps, designed to sell and improved with real visitor data. Turn the traffic you already pay for into more sales.',
  h1: 'Make the traffic you already have worth more',
  lead: 'We design and build websites, landing pages, stores and apps, then improve them with real visitor data.',
  body: `
<section class="band white">
  <div class="wrap split">
    <div><h2>A small lift goes a long way</h2>
    <p>Most teams try to grow by buying more visitors. Try changing the other number and see what happens to sales.</p></div>
    <form class="calc" data-calc="cro">
      ${field('visits', 'Visitors a month', 20000)}
      ${field('rate', 'Visitors who buy today, in %', 1.5, 'max="100"')}
      ${field('newrate', 'Visitors who buy after the fixes, in %', 2, 'max="100"')}
      ${field('value', 'Average order value', 100)}
      <output for="visits rate newrate value" aria-live="polite">
        <span><b data-out="orders">100</b>more orders a month</span>
        <span><b data-out="sales">10,000</b>more sales a month, from the same traffic</span>
      </output>
      <p class="note">This is arithmetic, not a forecast. The lift you can reach depends on what is wrong today.</p>
    </form>
  </div>
</section>
<section class="band">
  <div class="wrap">
    <div class="head"><h2>What we build</h2></div>
    <div class="cols4">
      <div><h3>Websites</h3><p>Clear, quick company sites that explain what you do and bring in enquiries.</p></div>
      <div><h3>Landing pages</h3><p>One visitor, one problem, one action. Matched to the ad that sent them.</p></div>
      <div><h3>Stores</h3><p>Product pages, carts and checkouts that remove the reasons people leave.</p></div>
      <div><h3>Apps</h3><p>Mobile and web apps, from first prototype to release, when an app is truly the better answer.</p></div>
    </div>
  </div>
</section>
<section class="band white">
  <div class="wrap split">
    <div><h2>How we find what to fix</h2><p>We do not redesign on taste. Each change starts with something visitors did.</p></div>
    <ol class="gates">
      <li><h3>Find the biggest drop</h3><p>We follow the path from first visit to sale and see which step loses the most money.</p></li>
      <li><h3>Learn why</h3><p>Recordings, surveys, support questions and trying to buy on an ordinary phone.</p></li>
      <li><h3>Fix the obvious</h3><p>Broken forms, hidden charges and slow pages do not need a test.</p></li>
      <li><h3>Test the rest</h3><p>When there is enough traffic for a fair test. When there is not, we say so and compare before and after with care.</p></li>
    </ol>
  </div>
</section>`,
  ai: 'You see a working first version sooner, and we read recordings, surveys and form drop-offs faster. That leaves more time for the fixes that matter.',
  faq: [
    ['Do we need a whole new website?', 'Often not. If the platform is sound, fixing a few key pages is quicker and cheaper. We will tell you which case you are in before you pay for a rebuild.'],
    ['Which platforms do you work with?', 'We choose based on what you sell and who will update it. If you already have a platform that works, we will usually stay on it.'],
    ['Will we be able to edit it ourselves?', 'Yes. We agree what you need to change on your own, then set up and show your team how to do it.'],
    ['Who owns the website and the code?', 'You do, once the work is paid for. Domain, hosting and analytics should be in your name from the start.'],
  ],
  with: {
    'performance-marketing': 'Ads and pages are planned together, so the promise in the ad is the first thing people see.',
    'social-creators': 'Creator content goes on the pages where buyers hesitate.',
    'seo-ai-search': 'A fast, well-built site is the base that search visibility needs.',
  },
  close: ['Find the page that is costing you sales', 'We will go through your site as a buyer would and show you the three fixes we would make first.'],
});

const seo = service('seo-ai-search', {
  title: 'SEO and AI search agency | Basaito',
  description: 'Get found on Google and in AI answers with a sound site, useful pages and clear facts about your business. No shortcuts, no guaranteed rankings.',
  h1: 'Be the answer when buyers go looking',
  lead: 'We help people find you on Google and in AI answers, through a sound site, useful pages and clear facts about your business.',
  body: `
<section class="band white">
  <div class="wrap split">
    <div><h2>Buyers ask in stages. You need to show up in each one</h2><p>We list the real questions behind a purchase, then check who appears today. This example is for a company that sells standing desks.</p></div>
    <div class="table-box"><table class="stack">
      <thead><tr><th scope="col">Stage</th><th scope="col">What they ask</th><th scope="col">What answers it</th></tr></thead>
      <tbody>
        <tr><th scope="row">Problem</th><td data-l="They ask">Why does my back hurt after working from home?</td><td data-l="Answer">A useful guide written by someone who knows</td></tr>
        <tr><th scope="row">Options</th><td data-l="They ask">Are standing desks worth it?</td><td data-l="Answer">An honest comparison, including who should not buy one</td></tr>
        <tr><th scope="row">Choice</th><td data-l="They ask">Best standing desk for a small room</td><td data-l="Answer">Clear product pages with sizes, prices and reviews</td></tr>
        <tr><th scope="row">Trust</th><td data-l="They ask">Is this brand any good?</td><td data-l="Answer">Consistent facts and reviews across the web</td></tr>
      </tbody>
    </table></div>
  </div>
</section>
<section class="band">
  <div class="wrap thirds">
    <div><h2>A sound site</h2><p>Pages that search engines can reach, read and load quickly. We fix what blocks them before we write anything new.</p></div>
    <div><h2>Useful pages</h2><p>Built around what buyers ask and what you know first-hand. Fewer pages, each with a job.</p></div>
    <div><h2>Clear facts</h2><p>Your prices, products, locations and expertise stated plainly and the same way everywhere, so people and AI tools describe you correctly.</p></div>
  </div>
</section>
<section class="band white">
  <div class="wrap split">
    <div><h2>What we will not sell you</h2><p>AI search has brought old tricks back with new names.</p></div>
    <ul class="checks">
      <li><b>Guaranteed rankings</b> Nobody outside Google controls them.</li>
      <li><b>Hundreds of AI-written pages</b> Pages made in bulk with little value can count as spam and put your whole site at risk.</li>
      <li><b>Special files for AI</b> Google says its Search does not use llms.txt, and that the usual SEO basics still apply. <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener">Read Google’s guide</a>.</li>
      <li><b>Bought links</b> They are against Google’s rules, and you carry the risk, not the seller.</li>
    </ul>
  </div>
</section>`,
  ai: 'We track the questions your buyers ask and whether you appear in the answers, so you can see where you are missing. It shows us what to write next.',
  faq: [
    ['How long does SEO take?', 'Technical fixes can show within weeks. New pages usually need several months to earn their place. If you need sales this month, start with paid media and build search alongside it.'],
    ['Is AI search different from SEO?', 'Mostly it rests on the same work: pages that can be found, useful content and clear facts. What changes is how you measure it, because people may read about you without clicking.'],
    ['How will we know it is working?', 'We report enquiries and sales from search first, then visits and visibility for the questions that matter. A ranking that brings no business is not a win.'],
    ['Do you write the content?', 'Yes, with input from your people. The details only you know are what make a page worth finding.'],
  ],
  with: {
    'performance-marketing': 'Search ads show which terms bring buyers before we spend months earning them.',
    'social-creators': 'Being talked about elsewhere helps people, and AI tools, find and trust you.',
    'websites-apps-cro': 'Visitors from search still need a page that helps them decide.',
  },
  close: ['See which questions you are missing from', 'We will check the searches that matter to your buyers and show you the first three gaps to close.'],
});

export default [overview, performance, social, web, seo];
