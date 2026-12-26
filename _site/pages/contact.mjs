import { site, services, levels, belowLaunch } from '../config.mjs';
import { esc } from '../layout.mjs';

const all = [belowLaunch, ...levels];
const options = (cur) => all.map((l) => `<option value="${l.id}">${l[cur]}</option>`).join('');

const booking = site.bookingUrl ? `
      <div class="book">
        <h2>Prefer to pick a time?</h2>
        <p>Choose a 30-minute slot for your audit. Send the form too if you can, so we can prepare.</p>
        <a class="btn btn-line" href="${site.bookingUrl}" target="_blank" rel="noopener" data-track="booking_click">Choose a time</a>
      </div>` : '';

const contact = {
  path: '/contact',
  title: 'Get your free growth audit | Contact Basaito',
  description: 'Tell us about your brand and monthly ad budget. We will review your ads, content and site, and show you the three changes we would make first.',
  body: `
<section class="hero-inner contact">
  <div class="wrap split">
    <div>
      <h1>Get your free growth audit</h1>
      <p class="lead">30 minutes, three changes we would make first, and no obligation to hire us.</p>
      <ol class="next">
        <li>You send this form.</li>
        <li>We look at your site and public ads, then agree a time with you.</li>
        <li>On the call, we show you what we found and what to fix first.</li>
      </ol>${booking}
      <div class="direct">
        <h2>Or talk to us directly</h2>
        <p><a href="mailto:${site.email}" data-track="email_click">${site.email}</a><br>
        <a href="tel:${site.phoneHref}" data-track="phone_click">${site.phone}</a><br>
        <a href="${site.whatsapp}" target="_blank" rel="noopener" data-track="whatsapp_click">Message us on WhatsApp</a></p>
      </div>
    </div>
    <form class="enquiry" id="enquiry" method="post" action="/api/enquiry" data-whatsapp="${site.whatsapp}">
      <label for="name">Your name<input id="name" name="name" autocomplete="name" required maxlength="100"></label>
      <label for="email">Work email<input id="email" name="email" type="email" autocomplete="email" required maxlength="200"></label>
      <label for="company">Brand or company<input id="company" name="company" autocomplete="organization" required maxlength="150"></label>
      <label for="website"><span>Website <small>optional</small></span><input id="website" name="website" inputmode="url" autocomplete="url" maxlength="200" placeholder="example.com"></label>
      <fieldset>
        <legend>What do you need help with?</legend>
${services.map((s) => `        <label class="tick"><input type="checkbox" name="services" value="${esc(s.name)}"> ${esc(s.name)}</label>`).join('\n')}
        <label class="tick"><input type="checkbox" name="services" value="Not sure yet"> Not sure yet</label>
      </fieldset>
      <fieldset class="budget">
        <legend>Monthly ad budget, excluding our fee</legend>
        <div class="switch"><label><input type="radio" name="currency" value="usd" checked> US dollars</label><label><input type="radio" name="currency" value="inr"> Indian rupees</label></div>
        <label for="budget" class="sr">Budget range</label>
        <select id="budget" name="budget" required data-inr="${esc(JSON.stringify(all.map((l) => l.inr)))}" data-usd="${esc(JSON.stringify(all.map((l) => l.usd)))}"><option value="">Choose a range</option>${options('usd')}</select>
      </fieldset>
      <label for="message"><span>What should we look at first? <small>optional</small></span><textarea id="message" name="message" rows="4" maxlength="3000"></textarea></label>
      <div class="trap" aria-hidden="true"><label for="fax">Leave this empty<input id="fax" name="fax" tabindex="-1" autocomplete="off"></label></div>
      <button class="btn" type="submit">Send and request my audit</button>
      <p class="status" role="alert"></p>
      <p class="note">We use these details only to reply to you. See our <a href="/privacy">privacy policy</a>.</p>
    </form>
  </div>
</section>`,
};

const thanks = {
  path: '/thank-you', index: false,
  title: 'Thank you | Basaito',
  description: 'Your enquiry has reached Basaito.',
  body: `
<section class="hero-inner tall">
  <div class="wrap">
    <h1>Thank you. We have your details</h1>
    <p class="lead">We will look at your site and public ads first, then reply by email to agree a time.</p>
    ${site.bookingUrl ? `<p><a class="btn" href="${site.bookingUrl}" target="_blank" rel="noopener" data-track="booking_click">Choose a time now</a></p>` : ''}
    <p><a class="link" href="/work">See two sample audits while you wait</a></p>
  </div>
</section>`,
};

const missing = {
  path: '/404', index: false,
  title: 'Page not found | Basaito',
  description: 'This page does not exist.',
  body: `
<section class="hero-inner tall">
  <div class="wrap">
    <h1>This page is not here</h1>
    <p class="lead">The link may be old or mistyped. These should help.</p>
    <p class="actions"><a class="btn" href="/">Go to the homepage</a><a class="btn btn-line" href="/services">See our services</a></p>
  </div>
</section>`,
};

export default [contact, thanks, missing];
