import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import SocialLinks from './SocialLinks';
import { HONEYPOT, MAILCHIMP_URL, sendToMailchimp } from '../data/newsletter';
import type { SubscribeStatus } from '../data/newsletter';
import { ADDRESS, EMAIL, PHONE_DISPLAY, PHONE_LINK, POSTAL } from '../data/site';
import logo from '../assets/opt/logo.webp';
import strip from '../assets/opt/seed-strip.webp';
import '../styles/footer.css';

const COLUMNS = [
  {
    title: 'Programmes',
    links: [
      ['/CommunitySeedBankPlatform', 'Seed Bank Platform'],
      ['/SeedSchool', 'Seed School'],
      ['/incubation-program', 'Incubation'],
      ['/volunteer', 'Volunteership'],
    ],
  },
  {
    title: 'Learn more',
    links: [
      ['/about', 'Our Work'],
      ['/news-events', 'News & Events'],
      ['/resources', 'Manuals & policy briefs'],
      ['/blog', 'Blog'],
      ['/contact', 'Contact & FAQs'],
    ],
  },
];

const Footer = () => {
  const [status, setStatus] = useState<SubscribeStatus>('idle');

  const subscribe = async (e: FormEvent<HTMLFormElement>) => {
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
    <footer className="sn sn-footer">
      <img className="sn-strip" src={strip} alt="" width="1600" height="108" loading="lazy" />

      <div className="sn-wrap">
        <div className="sn-footer-top">
          <p className="sn-slogan">
            <span>My Seeds.</span> <span>My Food.</span> <span>My Future.</span>
          </p>

          <form className="sn-subscribe" onSubmit={subscribe} action={MAILCHIMP_URL} method="post">
            <label htmlFor="sn-email">Get our newsletter</label>
            <div className="sn-subscribe-row">
              <input id="sn-email" type="email" name="EMAIL" placeholder="you@example.com" autoComplete="email" required />
              <button type="submit" className="sn-btn sn-btn-gold" disabled={status === 'loading'}>
                {status === 'loading' ? 'Subscribing' : 'Subscribe'}
              </button>
            </div>
            <input className="sn-honeypot" type="text" name={HONEYPOT} tabIndex={-1} defaultValue="" aria-hidden="true" />
            <p className="sn-subscribe-status" role="status">
              {status === 'success' && 'Thank you for subscribing.'}
              {status === 'error' && 'That did not go through. Check your connection and try again.'}
            </p>
          </form>
        </div>

        <div className="sn-footer-grid">
          <div className="sn-footer-about">
            <img src={logo} alt="Seed Savers Network" width="72" height="72" loading="lazy" />
            <p>
              Preserving agricultural heritage through seed conservation, education and sustainable farming for future
              generations.
            </p>
            <SocialLinks />
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2>{col.title}</h2>
              <ul>
                {col.links.map(([to, label]) => (
                  <li key={to}>
                    <Link to={to}>{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <address>
            <h2>Visit or call</h2>
            <p>{ADDRESS}</p>
            <p>{POSTAL}</p>
            <p>
              <a href={PHONE_LINK}>{PHONE_DISPLAY}</a>
            </p>
            <p>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
          </address>
        </div>

        <div className="sn-footer-end">
          <p>© {Math.max(2027, new Date().getFullYear())} Seed Savers Network Kenya. All rights reserved.</p>
          <p>
            Website by{' '}
            <a href="https://njenga993.github.io/kspace/" target="_blank" rel="noopener noreferrer">
              Kspace
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
