// The Worker "basaito-enquiry-mail". It sends enquiry emails for functions/api/enquiry.js.
//
// It is deployed separately from the site, has no public address, and is reached only through the
// Pages service binding ENQUIRY_MAIL. Its EMAIL binding can send only from and to the addresses below.
import { WorkerEntrypoint } from 'cloudflare:workers';

const FROM = { email: 'website@forms.basaito.com', name: 'Basaito website' };
const TO = 'contact@basaito.com';

export default class extends WorkerEntrypoint {
  async fetch() {
    return new Response(null, { status: 404 });
  }

  async send({ replyTo, subject, text }) {
    const { messageId } = await this.env.EMAIL.send({ from: FROM, to: TO, replyTo, subject, text });
    return messageId;
  }
}
