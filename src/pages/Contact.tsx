import React from 'react';
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaHandHoldingHeart,
  FaArrowRight
} from 'react-icons/fa';
import '../styles/Contact.css';
import SpectacularImage from '../assets/hero_1.webp';
import SEO from "../components/SEO";

type ContactMethod = {
  icon: React.ReactNode;
  title: string;
  details: string[];
  description?: string;
  href?: string;
};

// CyberSource secure pay-by-link — opens in a new tab so we never leave the site
const DONATION_LINK =
  'https://ebc2.cybersource.com/ebc2/payByLink/pay/KQKnpAFnYJzmTZfmcSH0AbUbYPACHftJGffHAhOYRuEmGdP5fv9oV2mCo9MLB1ha';

const ContactPage: React.FC = () => {
  const contactMethods: ContactMethod[] = [
    {
      icon: <FaMapMarkerAlt className="contact-method-icon" />,
      title: 'Our Headquarters',
      details: ['Diatomite, Off Nakuru – Nairobi Highway, Gilgil, Kenya'],
      description: 'P.O. BOX 334 - 20116 · Main administrative office'
    },
    {
      icon: <FaPhone className="contact-method-icon" />,
      title: 'Call Us',
      details: ['0712 451777'],
      description: 'Monday – Friday, 8am – 5pm EAT',
      href: 'tel:+254712451777'
    },
    {
      icon: <FaEnvelope className="contact-method-icon" />,
      title: 'Email Us',
      details: ['info@seedsaverskenya.org'],
      href: 'mailto:info@seedsaverskenya.org'
    }
  ];

  const handleDonateClick = () => {
    window.open(DONATION_LINK, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="contact-page">
      <SEO
        title="Contact Seed Savers Network Kenya | Get in Touch for Seed Conservation & Training"
        description="Contact Seed Savers Network Kenya for inquiries on indigenous seed conservation, Seed School training, farmer partnerships, volunteering, and community seed banking. Our team is ready to help."
        url="https://seedsaverskenya.org/contact"
        image={SpectacularImage}
        keywords={[
          "Seed Savers Kenya contact",
          "Seed Savers Network Kenya contact",
          "seed conservation Kenya",
          "community seed banks Kenya",
          "volunteer agriculture Kenya",
          "agroecology training Kenya",
          "seed school Kenya",
          "farmer seed systems",
          "seed donation Kenya",
          "seed sovereignty Kenya"
        ]}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Seed Savers Network Kenya",
          url: "https://seedsaverskenya.org",
          logo: "https://seedsaverskenya.org/logo.png",
          email: "info@seedsaverskenya.org",
          telephone: "+254712451777",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Diatomite, Off Nakuru – Nairobi Highway",
            addressLocality: "Gilgil",
            addressRegion: "Nakuru",
            postalCode: "20116",
            addressCountry: "KE"
          },
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+254712451777",
            email: "info@seedsaverskenya.org",
            contactType: "customer support",
            areaServed: ["KE", "Africa"],
            availableLanguage: ["English", "Swahili"]
          }
        }}
      />

      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-overlay">
          <h1>Get in Touch</h1>
          <p className="contact-hero-subtitle">
            Connect with our team to learn more about our seed conservation efforts
          </p>
        </div>
      </section>

      {/* Contact Information — Full Width */}
      <div className="contact-container">
        <section className="contact-info-section contact-info-section--full">
          <div className="contact-info-inner">
            <div className="contact-info-text">
              <h2>Contact Information</h2>
              <p className="contact-info-lead">
                Whether you're a farmer looking to join a seed bank, a partner
                exploring collaboration, or a supporter wanting to contribute —
                we'd love to hear from you.
              </p>
            </div>

            <div className="contact-methods">
              {contactMethods.map((method, index) => {
                const Wrapper = method.href ? 'a' : 'div';
                const wrapperProps = method.href
                  ? { href: method.href, className: 'contact-method' }
                  : { className: 'contact-method' };

                return (
                  <Wrapper key={index} {...wrapperProps}>
                    <div className="contact-method-icon-container">
                      {method.icon}
                    </div>
                    <div className="contact-method-content">
                      <h3>{method.title}</h3>
                      <div className="contact-method-details">
                        {method.details.map((detail, i) => (
                          <p key={i}>{detail}</p>
                        ))}
                      </div>
                      {method.description && (
                        <p className="contact-method-description">{method.description}</p>
                      )}
                    </div>
                  </Wrapper>
                );
              })}
            </div>

            <div className="contact-office-image-container">
              <img
                src={SpectacularImage}
                alt="Seed Savers Network office in Gilgil, Kenya"
                className="contact-office-image"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="contact-map-section">
          <h2>Find Us on the Map</h2>
          <div className="contact-map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.695390960483!2d36.26753727437194!3d-0.44976953528270935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1829a149b3e5b3e5%3A0xcde1f0a37810fe6e!2sSeed%20Savers%20Network%20Training%20and%20Stay!5e0!3m2!1sen!2ske!4v1754466094580!5m2!1sen!2ske"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Our Location on Map"
            ></iframe>
          </div>
        </section>

        {/* Donation CTA */}
        <section className="contact-donation-cta">
          <FaHandHoldingHeart className="contact-donation-icon" aria-hidden="true" />
          <div className="contact-donation-content">
            <h2>Support Our Mission</h2>
            <p>
              Your contributions help us preserve indigenous seeds and support
              local farmers. Join us in promoting seed sovereignty and sustainable agriculture.
            </p>
            <div className="contact-donation-buttons">
              <button
                type="button"
                className="contact-donation-button"
                onClick={handleDonateClick}
                aria-label="Donate Now, opens in a new tab"
              >
                <span>Donate Now</span>
                <FaArrowRight className="contact-donation-button-arrow" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ContactPage;