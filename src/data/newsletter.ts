// Mailchimp sign-up shared by the footer and the newsletter page
export const MAILCHIMP_URL =
  'https://seedsaverskenya.us2.list-manage.com/subscribe/post?u=f5b8f5616c5e9392c677bdcf2&id=67e58bdfd2&f_id=007f7be1f0';
export const HONEYPOT = 'b_f5b8f5616c5e9392c677bdcf2_67e58bdfd2';

export type SubscribeStatus = 'idle' | 'loading' | 'success' | 'error';

// Mailchimp blocks CORS, so the response itself cannot be read
export const sendToMailchimp = (form: HTMLFormElement) =>
  fetch(MAILCHIMP_URL, { method: 'POST', mode: 'no-cors', body: new FormData(form) });
