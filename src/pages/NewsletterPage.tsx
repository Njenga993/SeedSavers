import { useState } from 'react';
import type { FormEvent } from 'react';
import SEO from '../components/SEO';
import PageHead from '../components/PageHead';
import { HONEYPOT, MAILCHIMP_URL, sendToMailchimp } from '../data/newsletter';
import type { SubscribeStatus } from '../data/newsletter';
import beat from '../assets/opt/school-b.webp';

const INTERESTS = [
  'Community Seed Banking',
  'Agroecology Entrepreneurship',
  'Policy & Advocacy',
  'Research & Education',
  'General Updates',
];

const NewsletterPage = () => {
  const [status, setStatus] = useState<SubscribeStatus>('idle');

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('loading');
    try {
      await sendToMailchimp(form);
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="sn">
      <SEO
        title="Newsletter | Seed Sovereignty Updates, Agroecology Insights & Community Stories"
        description="Explore the Seed Savers Kenya newsletter featuring insights on seed sovereignty, agroecology innovations, farmer stories, policy updates, and community seed bank impact across Kenya and Africa."
        url="https://seedsaverskenya.org/newsletter"
        image="https://seedsaverskenya.org/og-image.jpg"
        keywords={['seed savers kenya newsletter', 'seed sovereignty updates', 'food system transformation']}
      />

      <PageHead
        title="The Seed Savers newsletter"
        intro="Join 1,000+ subscribers following seed sovereignty, agroecology and the communities behind them."
      />

      <section className="sn-section sn-wrap sn-halves" style={{ alignItems: 'start' }} aria-labelledby="subscribe-title">
        <div>
          <h2 id="subscribe-title">Subscribe</h2>
          <ul className="sn-bullets">
            <li>A quarterly digital newsletter with in-depth articles</li>
            <li>Early notice of events and registrations</li>
            <li>Interviews with seed guardians and experts</li>
            <li>Policy updates and ways to take action</li>
            <li>Stories from our network of community seed banks</li>
          </ul>
          <p style={{ marginTop: '2rem' }}>
            <a className="sn-link" href="/docs/Newsletters.pdf" target="_blank" rel="noopener noreferrer">
              Read a past newsletter (PDF, 8.8 MB)
            </a>
          </p>
        </div>

        <form className="sn-form" onSubmit={submit} action={MAILCHIMP_URL} method="post" aria-label="Subscribe to the newsletter">
          <label>
            Full name
            <input className="sn-field" type="text" name="FNAME" autoComplete="name" required />
          </label>
          <label>
            Email address
            <input className="sn-field" type="email" name="EMAIL" autoComplete="email" required />
          </label>
          <label>
            What interests you most? (optional)
            <select className="sn-field" name="INTEREST" defaultValue="">
              <option value="">Choose one</option>
              {INTERESTS.map((i) => (
                <option key={i}>{i}</option>
              ))}
            </select>
          </label>
          <label className="sn-check">
            <input type="checkbox" required />I agree to receive email updates and newsletters
          </label>
          <input className="sn-honeypot" type="text" name={HONEYPOT} tabIndex={-1} defaultValue="" aria-hidden="true" />
          <button type="submit" className="sn-btn sn-btn-dark" disabled={status === 'loading'}>
            {status === 'loading' ? 'Subscribing' : 'Subscribe'}
          </button>
          <p role="status">
            {status === 'success' && 'Thank you for subscribing.'}
            {status === 'error' && 'That did not go through. Check your connection and try again.'}
            {status === 'idle' && 'We never share your details, and you can unsubscribe at any time.'}
          </p>
        </form>
      </section>

      <section className="sn-tint" aria-labelledby="issue-title">
        <div className="sn-section sn-wrap sn-halves" style={{ alignItems: 'start' }}>
          <img src={beat} width="800" height="572" loading="lazy" alt="Farmers and trainees in discussion under a tent" />
          <div className="sn-prose">
            <h2 id="issue-title">From our 2025 issue</h2>
            <h3 style={{ marginTop: '1.5rem' }}>121+ community seed banks and growing</h3>
            <p style={{ marginTop: '0.75rem' }}>
              From the arid lands of Turkana to the fertile highlands of Kakamega, farmers are reclaiming seed sovereignty
              and building resilient food systems. Our network has added 15 new seed banks in Baringo County alone, each a
              hub for knowledge exchange, seed multiplication and community empowerment.
            </p>
            <h3 style={{ marginTop: '1.75rem' }}>Progress on farmer seed rights</h3>
            <p style={{ marginTop: '0.75rem' }}>
              After years of advocacy, policy is shifting to recognize farmer-managed seed systems and farmers’ rights to
              save, use, exchange and sell their seeds. Seed ambassadors and partner organizations took part in
              stakeholder meetings, submitted policy briefs and mobilized communities across the country.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewsletterPage;
