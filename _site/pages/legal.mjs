import { site } from '../config.mjs';

const legal = (path, title, description, intro, sections) => ({
  path, title: `${title} | Basaito`, description,
  body: `
<section class="hero-inner">
  <div class="wrap narrow">
    <h1>${title}</h1>
    <p class="note">Last updated ${site.legalUpdated}</p>
    <div class="prose">
      <p class="lead">${intro}</p>
${sections.map(([h, ...ps]) => `      <h2>${h}</h2>\n${ps.map((p) => p.startsWith('<ul') ? `      ${p}` : `      <p>${p}</p>`).join('\n')}`).join('\n')}
    </div>
  </div>
</section>`,
});

const mail = `<a href="mailto:${site.email}">${site.email}</a>`;

export default [
  legal('/privacy', 'Privacy policy', 'What information basaito.com collects, why, who handles it and how to have it removed.',
    'This policy explains what we collect through basaito.com, why we collect it and what you can ask us to do with it.', [
      ['Who we are', `Basaito is a digital marketing agency based at ${site.address}, India. For anything about your information, write to ${mail}.`],
      ['What we collect', 'When you send our enquiry form, we receive what you type into it: your name, email address, company, website, the services you are interested in, your budget range and your message.',
        'When you email, call or message us, we receive your contact details and whatever you tell us.',
        'Our hosting provider processes technical details such as your IP address and browser type to deliver the site and keep it secure.'],
      ['Why we use it', '<ul><li>To reply to you and prepare your audit</li><li>To send a quote or agreement you ask for</li><li>To keep the site working and protect it from abuse</li></ul>',
        'We rely on your consent when you send us an enquiry, and on our legitimate interest in running a secure website. We do not sell your information or add you to a mailing list because you sent an enquiry.'],
      ['Cookies and tracking', 'This site does not currently use advertising or analytics cookies. If we add them, we will update this policy first and ask for your consent where the law requires it.'],
      ['Who else handles it', 'Cloudflare hosts this site and passes form messages to us. Google provides our business email. If you book a call or message us on WhatsApp, those services handle your details under their own policies. These companies may process information outside your country.'],
      ['How long we keep it', 'We keep enquiries for up to 24 months after our last contact, then delete them, unless you become a client or the law requires us to keep them longer.'],
      ['Your choices', `You can ask us to show you, correct or delete the information we hold about you, or withdraw your consent. Write to ${mail}. Depending on where you live, you may also have the right to complain to your data protection authority.`],
      ['Changes', 'If we change this policy, we will post the new version here with a new date.'],
    ]),
  legal('/terms', 'Website terms', 'The terms for using basaito.com. Client work is covered by a separate written agreement.',
    'These terms cover your use of basaito.com. If you hire us, a separate written agreement covers that work.', [
      ['Using this site', 'You may read, share and link to this site. Please do not try to disrupt it, gain access you should not have, or use the enquiry form to send spam.'],
      ['What the content is for', 'Our pages, calculators and sample audits are general information. The samples use illustrative figures and are not client results. They are not a promise of what you will achieve, and not financial or legal advice.'],
      ['The free audit', 'The audit is a short review based on what you share and what we can see. It is offered at our discretion and creates no obligation for you or for us.'],
      ['Our content', 'The Basaito name, logo, text and design belong to us unless we say otherwise. Please ask before reusing them. Other names and trademarks belong to their owners.'],
      ['Links to other sites', 'We link to other websites where they are useful. We do not control them and are not responsible for their content.'],
      ['Our responsibility', 'We work to keep this site accurate and available, but we cannot promise it will always be either. As far as the law allows, we are not liable for losses that come from relying on it.'],
      ['Law', 'These terms are governed by the laws of India, and the courts of Gurugram, Haryana have jurisdiction. This does not remove rights you have under the consumer law of your own country.'],
      ['Contact', `Questions about these terms can go to ${mail}.`],
    ]),
];
