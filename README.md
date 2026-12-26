# Basaito website

Static site on Cloudflare Pages (project `basaito-website`). Pages serves the repository root as it is, with no build command. A push to `main` goes live on basaito.com. A push to any other branch creates a public preview.

## Main site

Page text lives in `_site/pages/`. Shared facts (email, phone, booking link, services, budget levels) live in `_site/config.mjs`, and the header, footer and Loop graphic in `_site/layout.mjs`.

After any change, run this and commit the result:

```
node _site/build.mjs
```

It has no dependencies. It writes the `.html` files in the root and `services/`, plus `sitemap.xml`. **Do not edit those files by hand**, because the next build overwrites them. `css/site.css` and `js/site.js` are edited directly.

## /growth-audit

`growth-audit.html`, `css/growth-audit.css` and `js/growth-audit.js` are the original one-page site, kept as a landing page. They are edited by hand and hidden from search. The booking link is `BOOKING_URL` at the top of the script.

## Enquiry form

`/contact` posts to `functions/api/enquiry.js`, which emails the enquiry through Cloudflare Email Service. Sending is done by the Worker `basaito-enquiry-mail` (source: `_site/enquiry-mail-worker.js`), bound to the Pages project as `ENQUIRY_MAIL`. Emails go from website@forms.basaito.com to contact@basaito.com. If sending fails, the form offers the visitor a ready WhatsApp message.

## Before launch

- Add the booking link to `_site/config.mjs` and `js/growth-audit.js`
- Create the contact@basaito.com mailbox
- Have the privacy policy and website terms checked by a lawyer
- Update the privacy policy before switching on analytics or ad tracking

Fonts are self-hosted under the SIL Open Font License (`fonts/LICENSE-*.txt`).
