import { useRef, useEffect } from 'react';
import SEO from '../components/SEO';
import ThreePillars from '../components/ThreePillars';
import '../styles/about.css';

// Import images
import regenerationImg from '../assets/dommy.webp';
import foundingImg from '../assets/main.webp';
import expansionImg from '../assets/seed_pic.webp';
import recognitionImg from '../assets/IPs.webp';
import recent from '../assets/hero_1.webp';
import innovation from '../assets/sunny.webp';
import seedfair from '../assets/seedfair.webp';

const About = () => {
  const journey = [
    {
      year: '2009',
      title: 'Foundation',
      description:
        'Seed Savers Network was established with a vision to preserve indigenous seeds and empower farming communities.',
      image: foundingImg,
      milestones: [
        'First community seed bank established',
        'Initial network of 50 farmers created',
        'Documented first 50 indigenous seed varieties',
      ],
    },
    {
      year: '2013',
      title: 'Expansion',
      description:
        'Expanded operations to three counties, establishing field gene banks and training programs.',
      image: expansionImg,
      milestones: [
        'Expanded to 3 counties',
        'Established 5 field gene banks',
        'Trained first 100 Seed Ambassadors',
        'Launched annual seed fairs',
      ],
    },
    {
      year: '2016',
      title: 'Recognition',
      description:
        'Gained national recognition for seed conservation efforts and began policy advocacy work.',
      image: recognitionImg,
      milestones: [
        'National recognition from Ministry of Agriculture',
        'Began policy advocacy initiatives',
        'Partnership with National Gene Bank',
        '10,000+ farmers in network',
      ],
    },
    {
      year: '2019',
      title: 'Growth',
      description:
        'Significant growth in community seed banks and international partnerships.',
      image: seedfair,
      milestones: [
        '75+ community seed banks established',
        'International partnerships formed',
        'Deposits to Svalbard Global Seed Vault',
        'Digital seed exchange platform launched',
      ],
    },
    {
      year: '2022',
      title: 'Innovation',
      description:
        'Integration of technology and expansion of climate resilience programs.',
      image: innovation,
      milestones: [
        'Mobile training app launched',
        'Climate-resilient seed varieties identified',
        '15,000+ farmers trained in agroecology',
        'Expanded to 8 counties',
        'Started an Incubation Program',
      ],
    },
    {
      year: '2025',
      title: 'Present',
      description:
        'Current achievements and ongoing initiatives across Africa.',
      image: recent,
      milestones: [
        '121+ community seed banks',
        '96,500+ farmers in network',
        '3,000+ seed varieties conserved',
        '4,820 trained Seed Ambassadors',
        '83 seed fairs conducted',
        '3 Seed School Boot camps Hosted',
      ],
    },
  ];

  const aboutRef = useRef<HTMLDivElement>(null);
  const missionRef = useRef<HTMLDivElement>(null);
  const journeyRef = useRef<HTMLDivElement>(null);

  // Smooth scroll on hash change
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === '#about' && aboutRef.current)
        aboutRef.current.scrollIntoView({ behavior: 'smooth' });
      if (hash === '#mission' && missionRef.current)
        missionRef.current.scrollIntoView({ behavior: 'smooth' });
      if (hash === '#journey' && journeyRef.current)
        journeyRef.current.scrollIntoView({ behavior: 'smooth' });
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  return (
    <div className="about-page">
      <SEO
        title="About Seed Savers Network Kenya – Indigenous Seed Preservation, Agroecology & Farmer Empowerment"
        description="Learn about the history, mission, vision, strategy, and impact of Seed Savers Network Kenya. Discover our work in indigenous seed preservation, agrobiodiversity conservation, community seed banks, agroecology training, and farmer-led seed sovereignty advocacy."
        url="https://seedsaverskenya.org/about"
        image="https://seedsaverskenya.org/og-about.jpg"
        keywords={[
          'Seed Savers Network Kenya',
          'indigenous seed preservation Kenya',
          'community seed banks Kenya',
          'agroecology Kenya',
          'traditional seeds Kenya',
          'heirloom seeds Kenya',
          'farmer empowerment Kenya',
          'food sovereignty Kenya',
          'seed sovereignty Kenya',
          'seed conservation Africa',
          'agro-biodiversity Kenya',
          'farmer seed training Kenya',
        ]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About Seed Savers Network Kenya',
          description:
            'Seed Savers Network Kenya preserves indigenous seeds, promotes agroecology, strengthens community seed systems, and empowers farmers across Kenya.',
          url: 'https://seedsaverskenya.org/about',
          publisher: {
            '@type': 'Organization',
            name: 'Seed Savers Network Kenya',
            url: 'https://seedsaverskenya.org',
            logo: 'https://seedsaverskenya.org/logo.png',
          },
        }}
      />

      {/* Hidden H1 for SEO */}
      <h1 className="visually-hidden">
        About Seed Savers Network Kenya – Our Story, Strategy, Mission & Impact
      </h1>

      {/* ── Hero ── */}
      <header className="resources-hero">
        <div className="hero-overlay">
          <h1>About Seed Savers Network</h1>
          <p className="hero-subtitle">
            Preserving indigenous seeds for food sovereignty
          </p>
        </div>
      </header>

      <main className="about-content">
        {/* ── Our Story ── */}
        <section ref={aboutRef} id="about" className="about-intro-section">
          <div className="container">
            <h2 className="section-title">Our Story</h2>
            <div className="about-intro-content">
              <div className="about-text">
                <p>
                  Seed Savers Network is a Civil Society Organisation dedicated to
                  preserving agricultural biodiversity and empowering farming
                  communities across Kenya. Founded on the principle that seed
                  sovereignty is fundamental to food sovereignty, we work directly
                  with smallholder farmers to conserve, regenerate, and exchange
                  indigenous seed varieties that are resilient to climate change
                  and vital for sustainable food systems.
                </p>
                <p>
                  Our journey began with a simple yet powerful realization: the
                  loss of traditional seed varieties represents not just a loss of
                  genetic diversity, but a loss of cultural heritage, traditional
                  knowledge, and community resilience. For over a decade, we have
                  been at the forefront of the seed conservation movement in
                  Africa, establishing a network of community seed banks, training
                  seed ambassadors, and advocating for policies that protect
                  farmers' rights to save, exchange, and sell their seeds.
                </p>
                <p>
                  Today, we work with over 96,500 farmers across Africa,
                  maintaining 121+ community seed banks that safeguard thousands
                  of indigenous varieties. Our approach combines traditional
                  knowledge with modern sustainable practices, creating a
                  holistic model that addresses food security, climate resilience,
                  and economic empowerment simultaneously.
                </p>
                <p>
                  We believe that access to a wide variety of seeds is crucial
                  for enhancing food sovereignty, resilience, and sustainability
                  in agriculture. Our goal is to empower farmers by providing them
                  with the resources and knowledge needed to cultivate diverse
                  crops, thereby preserving biodiversity and adapting to changing
                  climate conditions.
                </p>
              </div>

              <div className="about-image">
                <img
                  src={regenerationImg}
                  alt="Farmers exchanging indigenous seeds in a community seed bank"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── Journey & Milestones ── */}
        <section ref={journeyRef} id="journey" className="journey-milestones">
          <div className="container">
            <h2 className="section-title">Our Journey & Milestones</h2>
            <p className="section-subtitle">
              From humble beginnings to a worldwide movement for seed sovereignty
            </p>

            <div className="journey-timeline">
              {journey.map((period, index) => (
                <div
                  key={index}
                  className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
                >
                  <div className="timeline-year">{period.year}</div>
                  <div className="timeline-content">
                    <h3>{period.title}</h3>
                    <p>{period.description}</p>

                    {period.image && (
                      <div className="timeline-image">
                        <img
                          src={period.image}
                          alt={`${period.year} milestone – ${period.title}`}
                        />
                      </div>
                    )}

                    <div className="milestones-list">
                      <h4>Key Achievements:</h4>
                      <ul>
                        {period.milestones.map((milestone, i) => (
                          <li key={i}>{milestone}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="journey-stats">
              <h3>Our Impact Over the Years</h3>
              <div className="stats-grid">
                <div className="stat-box">
                  <div className="stat-number">16</div>
                  <div className="stat-label">Years of Service</div>
                </div>
                <div className="stat-box">
                  <div className="stat-number">121+</div>
                  <div className="stat-label">Community Seed Banks</div>
                </div>
                <div className="stat-box">
                  <div className="stat-number">96.5K+</div>
                  <div className="stat-label">Farmers Reached</div>
                </div>
                <div className="stat-box">
                  <div className="stat-number">3K+</div>
                  <div className="stat-label">Seed Varieties Conserved</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Three Pillars (imported component) ── */}
        <ThreePillars />

        {/* ── Mission & Vision — Two Cards, No Toggle ── */}
        <section ref={missionRef} id="mission" className="about-core">
          <div className="container">
            <h2 className="section-title">Our Core</h2>
            <p className="section-subtitle">
              The mission and vision that drive everything we do
            </p>

            <div className="core-cards">
              <div className="core-card">
                <div className="core-card-accent" />
                <span className="core-card-label">Mission</span>
                <h3>Our Mission</h3>
                <p>
                  We are on a mission to conserve agrobiodiversity by
                  strengthening communities' seed systems for improved seed access
                  and enhanced food sovereignty.
                </p>
              </div>

              <div className="core-card">
                <div className="core-card-accent" />
                <span className="core-card-label">Vision</span>
                <h3>Our Vision</h3>
                <p>
                  To be a leading agent in promoting diverse seed access to
                  farming communities.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default About;