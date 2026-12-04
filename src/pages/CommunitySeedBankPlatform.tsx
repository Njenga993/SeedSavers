import React from "react";
import "../styles/CommunitySeedBankPlatform.css";
import seedExchange from "../assets/kikopey.webp";
import farmersGroup from "../assets/cbs.webp";
import SEO from "../components/SEO";
import SeedBankNetwork from "../components/SeedBankNetwork";

const CommunitySeedBankPlatform: React.FC = () => {
  return (
    <div className="csbp-platform-page">
      <SEO
        title="Community Seed Bank Platform | 121+ Seed Banks Across Kenya | Seed Savers Network"
        description="Explore Kenya's largest network of 121+ community seed banks across 20+ counties. Learn how farmers preserve indigenous seeds, exchange varieties, strengthen seed sovereignty, and build resilient seed systems with Seed Savers Network."
        keywords={[
          "community seed banks kenya",
          "seed savers network kenya",
          "indigenous seed preservation kenya",
          "seed exchange kenya",
          "agro-biodiversity kenya",
          "traditional seeds kenya",
          "seed sovereignty kenya",
          "farmer seed systems kenya",
          "seed mapping kenya",
        ]}
        url="https://seedsaverskenya.org/community-seed-bank-platform"
        image={seedExchange}
      />

      {/* Hero Section */}
      <section className="csbp-hero">
        <div className="csbp-hero-overlay">
          <div className="csbp-container">
            <h1>Community Seed Bank Platform</h1>
            <p className="csbp-hero-subtitle">
              Connecting 121+ community seed banks across Kenya for seed sovereignty and biodiversity conservation
            </p>
            <div className="csbp-hero-stats">
              <div className="csbp-stat">
                <span className="csbp-stat-number">121+</span>
                <span className="csbp-stat-label">Seed Banks</span>
              </div>
              <div className="csbp-stat">
                <span className="csbp-stat-number">20+</span>
                <span className="csbp-stat-label">Counties</span>
              </div>
              <div className="csbp-stat">
                <span className="csbp-stat-number">1000+</span>
                <span className="csbp-stat-label">Seed Varieties</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section id="csbp-overview" className="csbp-platform-content">
        <div className="csbp-container">
          <div className="csbp-content-grid">
            <div className="csbp-text-content">
              <h2>About the Platform</h2>
              <p>
                The Community Seed Banks Platform (CSB) is a self-organized structure within the
                <strong> Seed Savers Network</strong> that brings together <strong>121+ community seed banks</strong> across Kenya
                and beyond for knowledge sharing, collective action, and advocacy in support of
                seed sovereignty and agrobiodiversity conservation.
              </p>
              <p>
                The CSB has grown into a powerful coordination hub, supporting the tireless efforts of
                these 121+ active seed banks. This incredible achievement has been made possible through
                the <strong>Seed Exchange Kenya initiative and the innovative Seed Exchange App</strong>, which have opened
                new doors for seed sharing, collaboration, and empowerment ensuring that the legacy of
                diverse, indigenous seeds thrives for generations to come.
              </p>
              <p>
                It was formed after national dialogue sessions with farmers from <strong>20+ counties</strong> including
                Kakamega, Bungoma, Nakuru, Embu, Siaya, Turkana, and more.
              </p>

              <div className="csbp-impact-section">
                <h3>Our Impact</h3>
                <div className="csbp-impact-grid">
                  <div className="csbp-impact-card">
                    <div className="csbp-impact-icon"></div>
                    <h4>Seed Preservation</h4>
                    <p>Preserving thousands of indigenous seed varieties from extinction</p>
                  </div>
                  <div className="csbp-impact-card">
                    <div className="csbp-impact-icon"></div>
                    <h4>Community Building</h4>
                    <p>Connecting farmers across Kenya for knowledge exchange</p>
                  </div>
                  <div className="csbp-impact-card">
                    <div className="csbp-impact-icon"></div>
                    <h4>Biodiversity</h4>
                    <p>Protecting agricultural biodiversity for future generations</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="csbp-image-content">
              <img src={seedExchange} alt="Farmers exchanging seeds" />
            </div>
          </div>
        </div>
      </section>

      {/* Network Section — extracted component, easy to swap for an HTML widget on WordPress */}
      <SeedBankNetwork />

      {/* Values Section */}
      <section id="csbp-values" className="csbp-platform-content">
        <div className="csbp-container">
          <div className="csbp-values-content">
            <div className="csbp-mission-section">
              <h2>Mission &amp; Values</h2>
              <div className="csbp-mission-card">
                <h3>Our Mission</h3>
                <p>
                  To strengthen the capacity, collaboration, and advocacy of community seed banks by promoting inclusive
                  governance, farmer-led seed systems, and preservation of indigenous seeds.
                </p>
              </div>
            </div>

            <div className="csbp-values-section">
              <h3>Core Values</h3>
              <div className="csbp-values-grid">
                <div className="csbp-value-card">
                  <div className="csbp-value-icon"></div>
                  <h4>Seed Sovereignty</h4>
                  <p>Right to save, use, exchange, and sell seeds</p>
                </div>
                <div className="csbp-value-card">
                  <div className="csbp-value-icon"></div>
                  <h4>Solidarity</h4>
                  <p>Mutual support among members</p>
                </div>
                <div className="csbp-value-card">
                  <div className="csbp-value-icon"></div>
                  <h4>Sustainability</h4>
                  <p>Conservation of biodiversity</p>
                </div>
                <div className="csbp-value-card">
                  <div className="csbp-value-icon"></div>
                  <h4>Inclusivity</h4>
                  <p>Women, youth, and marginalized group participation</p>
                </div>
                <div className="csbp-value-card">
                  <div className="csbp-value-icon"></div>
                  <h4>Transparency</h4>
                  <p>Accountability and open communication</p>
                </div>
                <div className="csbp-value-card">
                  <div className="csbp-value-icon"></div>
                  <h4>Innovation</h4>
                  <p>Learning through training and seed fairs</p>
                </div>
              </div>
            </div>

            <div className="csbp-governance-section">
              <h3>Governance &amp; Operations</h3>
              <div className="csbp-governance-content">
                <img src={farmersGroup} alt="Farmers in governance meeting" />
                <div className="csbp-governance-list">
                  <ul>
                    <li>Led by elected representatives from various regions</li>
                    <li>Holds biannual leadership meetings and regional seed fairs</li>
                    <li>Operates under a code of conduct and democratic representation</li>
                    <li>Farmer-led decision making processes</li>
                    <li>Transparent financial management</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="csbp-contact" className="csbp-platform-content csbp-alt-bg">
        <div className="csbp-container">
          <div className="csbp-contact-content">
            <h2>Get Involved</h2>
            <p className="csbp-contact-intro">
              Join our network of seed guardians or learn how to start your own community seed bank
            </p>

            <div className="csbp-contact-grid">
              <div className="csbp-contact-info">
                <h3>Contact Information</h3>
                <div className="csbp-contact-item">
                  <strong>Email:</strong>
                  <a href="mailto:info@seedsaverskenya.org">info@seedsaverskenya.org</a>
                </div>
                <div className="csbp-contact-item">
                  <strong>Phone:</strong>
                  <a href="tel:+254712451777">+254-712-451777</a>
                </div>
                <div className="csbp-contact-item">
                  <strong>Address:</strong>
                  <span>Seed Savers Network, Gilgil, Kenya</span>
                </div>
              </div>

              <div className="csbp-involvement-options">
                <h3>Ways to Get Involved</h3>
                <div className="csbp-option-card">
                  <div className="csbp-option-icon"></div>
                  <h4>Start a Seed Bank</h4>
                  <p>Get guidance on establishing a community seed bank in your area</p>
                </div>
                <div className="csbp-option-card">
                  <div className="csbp-option-icon"></div>
                  <h4>Join Existing Network</h4>
                  <p>Connect with existing seed banks in your region</p>
                </div>
                <div className="csbp-option-card">
                  <div className="csbp-option-icon"></div>
                  <h4>Volunteer</h4>
                  <p>Support our mission through volunteering opportunities</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CommunitySeedBankPlatform;