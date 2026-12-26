// Receives the enquiry form on /contact and emails it to the team through Cloudflare Email Service.
//
// Needs these settings on the Cloudflare Pages project:
//   CF_ACCOUNT_ID   the Cloudflare account id
//   EMAIL_TOKEN     API token with "Email Sending: Edit" (store it as a secret)
//   ENQUIRY_FROM    sender on a domain set up for Email Sending, e.g. website@basaito.com
//   ENQUIRY_TO      the inbox that receives enquiries, added as a verified destination address
//
// If any is missing, or sending fails, the visitor is told so and shown other ways to reach us.

const BUDGETS = {
  below: ['Below Launch', 'Under $1,500', 'Under ₹1 lakh'],
  launch: ['Launch', '$1,500 to $10,000', '₹1 lakh to ₹5 lakh'],
  growth: ['Growth', '$10,000 to $50,000', '₹5 lakh to ₹20 lakh'],
  scale: ['Scale', 'Above $50,000', 'Above ₹20 lakh'],
};

const line = (value, max) => String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

export async function onRequestPost({ request, env }) {
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');
  const fail = (status, message) => wantsJson
    ? Response.json({ ok: false, message }, { status })
    : new Response(`${message}\n\nPlease go back and try again, or message us on WhatsApp: https://wa.me/919717788984`, { status, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  const done = () => wantsJson
    ? Response.json({ ok: true })
    : Response.redirect(new URL('/thank-you', request.url).href, 303);

  let form;
  try {
    form = await request.formData();
  } catch {
    return fail(400, 'We could not read the form.');
  }

  // Only bots fill in the hidden field. Accept quietly and send nothing.
  if (form.get('fax')) return done();

  const name = line(form.get('name'), 100);
  const email = line(form.get('email'), 200);
  const company = line(form.get('company'), 150);
  const budget = Object.hasOwn(BUDGETS, form.get('budget')) ? BUDGETS[form.get('budget')] : null;
  if (!name || !company || !budget) return fail(400, 'Please fill in your name, company and budget.');
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) return fail(400, 'Please check your email address.');

  const { CF_ACCOUNT_ID, EMAIL_TOKEN, ENQUIRY_FROM, ENQUIRY_TO } = env;
  if (!CF_ACCOUNT_ID || !EMAIL_TOKEN || !ENQUIRY_FROM || !ENQUIRY_TO) {
    console.error('Enquiry form is not set up: a setting is missing.');
    return fail(503, 'We could not send your message.');
  }

  const text = [
    `Level: ${budget[0]}`,
    `Monthly ad budget: ${form.get('currency') === 'inr' ? budget[2] : budget[1]}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company}`,
    `Website: ${line(form.get('website'), 200) || 'not given'}`,
    `Needs: ${form.getAll('services').slice(0, 5).map((s) => line(s, 60)).join(', ') || 'not given'}`,
    `Country (from the connection): ${request.cf?.country || 'unknown'}`,
    '',
    String(form.get('message') || 'No message.').slice(0, 3000),
  ].join('\n');

  try {
    const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/email/sending/send`, {
      method: 'POST',
      headers: { authorization: `Bearer ${EMAIL_TOKEN}`, 'content-type': 'application/json' },
      body: JSON.stringify({ to: ENQUIRY_TO, from: ENQUIRY_FROM, reply_to: email, subject: `[${budget[0]}] Audit request from ${company}`, text }),
    });
    const { success, result } = await res.json();
    const accepted = success && (result.delivered.length || result.queued.length);
    if (!accepted) throw new Error(`Email Service answered ${res.status}`);
  } catch (error) {
    console.error('Enquiry email failed:', error.message);
    return fail(502, 'We could not send your message.');
  }
  return done();
}
