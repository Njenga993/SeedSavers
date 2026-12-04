import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUsers,
  FaGlobe,
  FaArrowRight,
  FaPhoneAlt,
  FaLaptop
} from 'react-icons/fa';
import '../styles/School.css';
import foundingImg from '../assets/seedschool.webp';
import founding from '../assets/seed_pic.webp';

// ---------------------------------------------------------------------------
// Registration app. Change this one line if the registration site moves
// (for example to https://register.seedsaverskenya.org/ later).
// ---------------------------------------------------------------------------
const REGISTER_URL = 'https://register.seedfoodculturetourism.org/';

const CONTACT_PHONE_DISPLAY = '+254 712 451 777';
const CONTACT_PHONE_LINK = 'tel:+254712451777';

// Opens the registration form with the chosen cohort already selected.
// The keys (april, june, september) match the registration app.
const registerLink = (cohortKey?: string): string =>
  cohortKey ? `${REGISTER_URL}?cohort=${cohortKey}` : REGISTER_URL;

interface Cohort {
  key: string;
  month: string;
  mode: 'Physical' | 'Virtual';
  dates: string;
  location: string;
}

const COHORTS_2027: Cohort[] = [
  {
    key: 'april',
    month: 'April 2027',
    mode: 'Physical',
    dates: '19th - 30th April 2027',
    location: 'Seed Savers Network Training Center, Gilgil, Kenya'
  },
  {
    key: 'june',
    month: 'June 2027',
    mode: 'Virtual',
    dates: '7th - 11th June 2027',
    location: 'Online (virtual)'
  },
  {
    key: 'september',
    month: 'September 2027',
    mode: 'Physical',
    dates: '20th September - 1st October 2027',
    location: 'Seed Savers Network Training Center, Gilgil, Kenya'
  }
];

const WHAT_YOU_WILL_LEARN: string[] = [
  'Seed Security Assessment',
  'Seed Banking and Preservation',
  'Seed Movement Building',
  "Seed Policies & Farmers' Rights",
  'Use of Judicial Action in Advocacy'
];

interface SeedSchoolEdition {
  year: string;
  title: string;
  location: string;
  participants: number;
  countries: number;
  theme: string;
  image: string;
  highlights: string[];
  outcomes: string[];
}

const SeedSchool = () => {
  // Data for previous seed schools
  const seedSchools: SeedSchoolEdition[] = [
    {
      year: '2025',
      title: '3rd Seed Seed School',
      location: 'Seed Savers Network Training Center, Gilgil, Kenya',
      participants: 92,
      countries: 15,
      theme: 'Strengthening African Seed Sovereignty',
      image: founding,
      highlights: [
        'Intensive training on seed conservation techniques',
        'Field visits to community seed banks',
        'Policy advocacy workshops',
        'Hands-on seed saving practices'
      ],
      outcomes: [
        'Established 5 new seed saving initiatives',
        'Created pan-African seed savers network',
        'Developed advocacy strategy for seed laws',
        'Trained 42 seed ambassadors'
      ]
    },
    {
      year: '2024',
      title: '2nd seed savers seed school',
      location: 'Seed Savers Network Training Center, Gilgil, Kenya',
      participants: 88,
      countries: 9,
      theme: 'Foundations of Seed Saving',
      image: foundingImg,
      highlights: [
        'Basic seed conservation principles',
        'Introduction to agroecology',
        'Community seed bank establishment',
        'Participatory plant breeding'
      ],
      outcomes: [
        'Launched 3 community seed banks',
        'Formed East African seed savers alliance',
        'Documented 50 traditional varieties',
        'Trained 28 seed guardians'
      ]
    }
  ];

  return (
    <div className="seed-school-page">
      {/* Hero Section */}
      <section className="seed-school-hero">
        <div className="S-hero-overlay">
          <div className="S-container">
            <h1>Seed Boot Camp 2027</h1>
            <p className="S-hero-subtitle">Cultivating the next generation of seed guardians</p>
            <div className="S-hero-stats">
              <div className="S-stat">
                <FaUsers className="S-stat-icon" />
                <span>200+ Participants Trained</span>
              </div>
              <div className="S-stat">
                <FaGlobe className="S-stat-icon" />
                <span>35+ Countries</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming School Section */}
      <section id="seedschool-upcoming" className="school-content">
        <div className="container">
          <div className="upcoming-school">
            <div className="school-header">
              <h2>Seed Boot Camp 2027</h2>
              <div className="school-details">
                <div className="detail-item">
                  <FaCalendarAlt className="detail-icon" />
                  <span>Three cohorts: April, June and September 2027</span>
                </div>
                <div className="detail-item">
                  <FaMapMarkerAlt className="detail-icon" />
                  <span>Gilgil, Kenya (physical) and online (virtual)</span>
                </div>
              </div>
            </div>

            <div className="school-description">
              <h3>Join us for a hands-on seed journey rooted in farmer knowledge and community practices</h3>
              <p>
                The Seed Boot Camp is an immersive, hands-on learning experience designed for individuals
                and institutions seeking to deeply understand farmer-managed seed systems, agroecology, and farmer-led advocacy.
                Rooted in real community practice, the Boot Camp brings participants face to face with farmers, seed custodians,
                and grassroots movements that are actively shaping seed and food sovereignty in Kenya.
              </p>

              {/* The three 2027 cohorts */}
              <div className="cohort-section" id="seedschool-cohorts">
                <h4>2027 Cohorts</h4>
                <div className="cohort-grid">
                  {COHORTS_2027.map((cohort) => {
                    const isVirtual = cohort.mode === 'Virtual';
                    return (
                      <div
                        key={cohort.key}
                        className={`cohort-card${isVirtual ? ' virtual' : ''}`}
                      >
                        <span className={`cohort-badge${isVirtual ? ' virtual' : ''}`}>
                          {cohort.mode}
                        </span>
                        <h5>{cohort.month}</h5>
                        <div className="cohort-meta">
                          <FaCalendarAlt className="cohort-icon" />
                          <span>{cohort.dates}</span>
                        </div>
                        <div className="cohort-meta">
                          {isVirtual ? (
                            <FaLaptop className="cohort-icon" />
                          ) : (
                            <FaMapMarkerAlt className="cohort-icon" />
                          )}
                          <span>{cohort.location}</span>
                        </div>
                        <a
                          href={registerLink(cohort.key)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary"
                        >
                          Register for {cohort.month.split(' ')[0]} <FaArrowRight />
                        </a>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* What participants will learn */}
              <div className="program-highlights">
                <h4>What You Will Learn</h4>
                <div className="learn-grid">
                  {WHAT_YOU_WILL_LEARN.map((topic, index) => (
                    <div key={topic} className="learn-card">
                      <span className="learn-number">{index + 1}</span>
                      <span className="learn-title">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="registration-section">
                <h4>Registration Information</h4>
                <div className="registration-details">
                  <div className="reg-detail">
                    <h5>Who Should Apply</h5>
                    <ul>
                      <li>Farmers and seed custodians</li>
                      <li>Organisations seeking to support farmers' participation or capacity build their team on seed issues.</li>
                      <li>Agricultural extension officers</li>
                      <li>NGO staff working on food sovereignty</li>
                      <li>Researchers and students in agriculture</li>
                      <li>Youth and community organizers</li>
                      <li>Development partners and institutions interested in agroecology and seed systems</li>
                    </ul>
                  </div>
                  <div className="reg-detail">
                    <h5>Course Cost</h5>
                    <ul>
                      <li><strong>USD 1,000</strong> per participant</li>
                      <li>
                        Physical cohorts (April and September), about two weeks of training, cover
                        meals, accommodation, excursion, tuition, conference cost and training materials
                      </li>
                      <li>The June cohort is held online, at the same fee of USD 1,000</li>
                      <li>Pay securely by card (Visa, Mastercard or Amex) or by M-Pesa (KES 130,000)</li>
                    </ul>
                  </div>
                </div>
                <div className="cta-buttons">
                  <a
                    href={registerLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Register Now <FaArrowRight />
                  </a>
                </div>
                <p className="contact-line">
                  <FaPhoneAlt className="contact-icon" />
                  Questions? Call <a href={CONTACT_PHONE_LINK}>{CONTACT_PHONE_DISPLAY}</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Previous Schools Section */}
      <section id="seedschool-previous" className="school-content alt-bg">
        <div className="container">
          <div className="previous-schools">
            <h2>Previous Seed Schools</h2>
            <p className="section-intro">
              Our previous seed schools have trained over 200 participants from 35 countries,
              creating a powerful network of seed guardians working to preserve agricultural heritage.
            </p>

            {seedSchools.map((school, index) => (
              <div key={index} className="school-detail">
                <div className="school-banner">
                  <img src={school.image} alt={school.title} />
                  <div className="banner-overlay">
                    <h3>{school.title}</h3>
                    <p>{school.theme}</p>
                  </div>
                </div>

                <div className="school-stats">
                  <div className="stat-card">
                    <FaMapMarkerAlt className="stat-icon" />
                    <div className="stat-content">
                      <h4>Location</h4>
                      <p>{school.location}</p>
                    </div>
                  </div>
                  <div className="stat-card">
                    <FaUsers className="stat-icon" />
                    <div className="stat-content">
                      <h4>Participants</h4>
                      <p>{school.participants} from {school.countries} countries</p>
                    </div>
                  </div>
                </div>

                <div className="school-content-grid">
                  <div className="content-column">
                    <h4>Program Highlights</h4>
                    <ul className="highlight-list">
                      {school.highlights.map((highlight, idx) => (
                        <li key={idx}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="content-column">
                    <h4>Key Outcomes</h4>
                    <ul className="outcome-list">
                      {school.outcomes.map((outcome, idx) => (
                        <li key={idx}>{outcome}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}

            <div className="video-section">
              <h4>Watch the Recap</h4>
              <div className="video-container">
                <iframe
                  width="560"
                  height="315"
                  src="https://www.youtube.com/embed/zCtXqpJgXDk?si=pZ0h3Mtqbz_9V2RT"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="video-iframe"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="seedschool-gallery" className="school-content">
        <div className="container">
          <div className="gallery-section">
            <h2>Seed School Gallery</h2>
            <p className="section-intro">
              Explore moments from our previous Seed Schools through photos and videos that capture
              the learning, sharing, and community building that happens during these transformative events.
            </p>

            <div className="gallery-content">
              <div className="video-section">
                <h4>Watch the Recap</h4>
                <div className="video-container">
                  <iframe
                    width="560"
                    height="315"
                    src="https://www.youtube.com/embed/5JWQw6SEEjw?si=ef6WHP92dvQ6dPzb"
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="video-iframe"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="seedschool-testimonials" className="testimonials-section">
        <div className="container">
          <h2>What Participants Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"The Seed School transformed my understanding of seed sovereignty. I returned to my community and established our first community seed bank."</p>
              </div>
              <div className="testimonial-author">
                <h4>Robert Agwank</h4>
                <p>Uganda, 2025 Participant</p>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"The connections I made with other seed savers across Africa have been invaluable. We continue to share seeds and knowledge."</p>
              </div>
              <div className="testimonial-author">
                <h4>Irene Kiplangat</h4>
                <p>Baringo, 2025 Participant</p>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"This training gave me the tools to advocate for farmers' seed rights in my country. The policy sessions were particularly impactful."</p>
              </div>
              <div className="testimonial-author">
                <h4>Akasa Andembo</h4>
                <p>Uganda, 2025 Participant</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SeedSchool;