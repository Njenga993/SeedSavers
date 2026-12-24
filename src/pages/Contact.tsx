import { useState } from 'react';
import SEO from '../components/SEO';
import { ADDRESS, DONATION_LINK, EMAIL, HOURS, PHONE_DISPLAY, PHONE_LINK, POSTAL } from '../data/site';
import hqLarge from '../assets/opt/hq-1400.webp';
import hqSmall from '../assets/opt/hq-800.webp';
import '../styles/contact.css';

const DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=Seed+Savers+Network+Training+and+Stay+Gilgil+Kenya';

// Each one opens an email with the subject already filled in
const TOPICS = [
  { title: 'Seed banks and farmer groups', text: 'Join the network or start a community seed bank.', subject: 'Community seed bank enquiry' },
  { title: 'Seed School', text: 'Dates, fees and group bookings for the boot camps.', subject: 'Seed School enquiry' },
  { title: 'Partnerships and funding', text: 'Collaborate with us on a project or programme.', subject: 'Partnership enquiry' },
  { title: 'Volunteering and research', text: 'Placements, fellowships and study visits.', subject: 'Volunteering enquiry' },
  { title: 'Media and policy', text: 'Interviews, position papers and background information.', subject: 'Media enquiry' },
];

const FAQS = [
  ['What is Seed Savers Network Kenya?', 'We are a non-governmental organization dedicated to preserving indigenous seeds and promoting sustainable agriculture practices across Kenya.'],
  ['How can I get involved?', 'You can volunteer, donate seeds or support our conservation programs. The Volunteership page has more details.'],
  ['Do you offer training programs?', 'Yes. We conduct regular workshops on seed saving, organic farming and sustainable agriculture techniques.'],
  ['Do you distribute seeds to farmers?', 'Yes, we work with smallholder farmers to provide access to indigenous seed varieties.'],
  ['Are your seeds organic?', 'Yes, all seeds in our collection are organically grown and free from genetic modification.'],
  ['Can I donate seeds?', 'Yes. We accept donations of indigenous seeds that meet our conservation criteria.'],
  ['How do you preserve seeds?', 'We use both traditional methods and modern seed bank techniques to ensure long-term viability.'],
  ['How can I support your work financially?', 'You can make a donation through our website or take part in our adoption programs.'],
];

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <div className="sn sn-contact">
      <SEO
        title="Contact Seed Savers Network Kenya | Get in Touch for Seed Conservation & Training"
        description="Contact Seed Savers Network Kenya for inquiries on indigenous seed conservation, Seed School training, farmer partnerships, volunteering, and community seed banking. Our team is ready to help."
        url="https://seedsaverskenya.org/contact"
        image="https://seedsaverskenya.org/og-image.jpg"
        keywords={['Seed Savers Kenya contact', 'volunteer agriculture Kenya', 'seed donation Kenya']}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Seed Savers Network Kenya',
          url: 'https://seedsaverskenya.org',
          logo: 'https://seedsaverskenya.org/ssklogo.png',
          email: EMAIL,
          telephone: '+254712451777',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Diatomite, Off Nakuru – Nairobi Highway',
            addressLocality: 'Gilgil',
            addressRegion: 'Nakuru',
            postalCode: '20116',
            addressCountry: 'KE',
          },
          contactPoint: {
            '@type': 'ContactPoint',
            telephone: '+254712451777',
            email: EMAIL,
            contactType: 'customer support',
            areaServed: ['KE', 'Africa'],
            availableLanguage: ['English', 'Swahili'],
          },
        }}
      />

      <section className="sn-contact-top">
        <div className="sn-wrap sn-contact-intro">
          <h1>Talk to our team in Gilgil</h1>
          <p>
            Whether you’re a farmer looking to join a seed bank, a partner exploring collaboration or a supporter wanting
            to contribute, we’d love to hear from you.
          </p>
        </div>
      </section>

      <div className="sn-wrap sn-contact-main">
        <img
          src={hqLarge}
          srcSet={`${hqSmall} 800w, ${hqLarge} 1400w`}
          sizes="(min-width: 900px) 50vw, 100vw"
          width="1400"
          height="788"
          alt="The Seed Savers Network headquarters, an earth-walled seed bank among trees in Gilgil"
          fetchPriority="high"
        />
        <dl className="sn-direct">
          <div>
            <dt>Call</dt>
            <dd>
              <a className="sn-direct-big" href={PHONE_LINK}>
                {PHONE_DISPLAY}
              </a>
              <span>{HOURS}</span>
            </dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <a className="sn-direct-big" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
              <button type="button" className="sn-link" onClick={copyEmail}>
                {copied ? 'Copied' : 'Copy address'}
              </button>
            </dd>
          </div>
          <div>
            <dt>Visit</dt>
            <dd>
              {ADDRESS}
              <span>{POSTAL}</span>
              <a className="sn-link" href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
                Get directions
              </a>
            </dd>
          </div>
        </dl>
      </div>

      <section className="sn-section sn-wrap sn-topics" aria-labelledby="topics-title">
        <div>
          <h2 id="topics-title">What is it about?</h2>
          <p>Pick a subject and we’ll start the email for you.</p>
        </div>
        <ul>
          {TOPICS.map((t) => (
            <li key={t.title}>
              <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(t.subject)}`}>
                <strong>{t.title}</strong>
                <span>{t.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="sn-map" aria-label="Map">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.695390960483!2d36.26753727437194!3d-0.44976953528270935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1829a149b3e5b3e5%3A0xcde1f0a37810fe6e!2sSeed%20Savers%20Network%20Training%20and%20Stay!5e0!3m2!1sen!2ske!4v1754466094580!5m2!1sen!2ske"
          loading="lazy"
          allowFullScreen
          title="Map showing Seed Savers Network in Gilgil"
        />
      </section>

      <section className="sn-section sn-wrap sn-faqs" aria-labelledby="faq-title">
        <h2 id="faq-title">Common questions</h2>
        <div>
          {FAQS.map(([q, a]) => (
            <details key={q} name="faq">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="sn-give" aria-labelledby="give-title">
        <div className="sn-wrap">
          <h2 id="give-title">Support our mission</h2>
          <p>Your contributions help us preserve indigenous seeds and support local farmers.</p>
          <a className="sn-btn sn-btn-dark" href={DONATION_LINK} target="_blank" rel="noopener noreferrer">
            Donate
          </a>
        </div>
      </section>
    </div>
  );
};

export default Contact;
