// Receives the enquiry form on /contact and emails it to the team through Cloudflare Email Service.
//
// Sending is done by the Worker in _site/enquiry-mail-worker.js, bound to the Pages project as ENQUIRY_MAIL.
//
// If it is missing, or sending fails, the visitor is told so and shown other ways to reach us.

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

  if (!env.ENQUIRY_MAIL) {
    console.error('Enquiry form is not set up: the ENQUIRY_MAIL binding is missing.');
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
    await env.ENQUIRY_MAIL.send({ replyTo: email, subject: `[${budget[0]}] Audit request from ${company}`, text });
  } catch (error) {
    console.error('Enquiry email failed:', error.message);
    return fail(502, 'We could not send your message.');
  }
  return done();
}
