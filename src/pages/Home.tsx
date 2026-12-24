import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/HeroBuilding';
import WhoWeAre from '../components/WhoWeAre';
import SEO from '../components/SEO';
import { DONATION_LINK, REGISTER_URL, SEED_EXCHANGE_URL } from '../data/site';
import conservation from '../assets/opt/pillar-conservation.webp';
import capacity from '../assets/opt/pillar-capacity.webp';
import advocacy from '../assets/opt/pillar-advocacy.webp';
import campLarge from '../assets/opt/bootcamp-1600.webp';
import campSmall from '../assets/opt/bootcamp-800.webp';
import seeds from '../assets/opt/seeds-1000.webp';
import '../styles/home.css';

// The blog text is only downloaded after the top of the page is on screen
const HomeNews = lazy(() => import('../components/HomeNews'));

const PILLARS = [
  {
    title: 'Agrobiodiversity conservation',
    text: 'Preserving local varieties in seed banks and on farms to maintain biodiversity.',
    items: ['Community seed banks', 'Seed regeneration', 'Field gene banks', 'Farmer-led seed exchange'],
    image: conservation,
    alt: 'Kikopey community seed bank, an earth-walled building with its crops listed on the wall',
  },
  {
    title: 'Capacity building',
    text: 'Education and training in sustainable agriculture, shared from farmer to farmer.',
    items: ['Agroecology training', 'Seed Ambassador programme', 'Value addition and markets', 'Community learning centre'],
    image: capacity,
    alt: 'Farmers raise their hands together during a training session',
  },
  {
    title: 'Advocacy and policy',
    text: 'Shaping policies that protect farmers’ seed rights and biodiversity.',
    items: ['Policy and legal reform', 'Farmer-led advocacy', 'Seed fairs and public engagement'],
    image: advocacy,
    alt: 'Farmers march with banners calling for the protection of farmers’ rights',
  },
];

const PROGRAMMES = [
  {
    to: '/CommunitySeedBankPlatform',
    title: 'Seed Bank Platform',
    text: 'Find the community seed banks in our network, county by county.',
  },
  {
    to: '/incubation-program',
    title: 'Incubation',
    text: 'Mentorship and market access for farmer-led and youth food businesses.',
  },
  {
    to: '/volunteer',
    title: 'Volunteership',
    text: 'Work alongside farmers, researchers and local communities in Kenya.',
  },
];

const Home = () => (
  <div className="sn sn-home">
    <SEO
      title="Seed Savers Network Kenya – Indigenous Seed Preservation, Community Seed Banks & Agroecology Training"
      description="Seed Savers Network Kenya promotes indigenous seed preservation, agro-biodiversity, community seed banks, farmer-led seed conservation, food sovereignty, and agroecology training across Kenya."
      url="https://seedsaverskenya.org/"
      image="https://seedsaverskenya.org/og-image.jpg"
      keywords={['community seed banks Africa', 'agroecology Kenya']}
      jsonLd={{
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Seed Savers Network Kenya',
        url: 'https://seedsaverskenya.org',
        logo: 'https://seedsaverskenya.org/ssklogo.png',
        description:
          'Seed Savers Network Kenya supports indigenous seed preservation, agroecology training, farmer empowerment, and community seed banks across Kenya.',
        areaServed: ['Kenya', 'East Africa'],
        sameAs: [
          'https://www.facebook.com/profile.php?id=100064035750734',
          'https://x.com/Seedsavers_KE',
          'https://www.instagram.com/seedsavers_network',
          'https://www.youtube.com/@seedsaversnetworkkenya8211',
        ],
      }}
    />

    <Hero />
    <WhoWeAre />

    <section className="sn-tint" aria-labelledby="pillars-title">
      <div className="sn-section sn-wrap">
        <div className="sn-head">
          <h2 id="pillars-title">Three pillars guide our work</h2>
          <Link className="sn-link" to="/about">
            See all our work
          </Link>
        </div>
        <div className="sn-pillars">
          {PILLARS.map((p) => (
            <article key={p.title}>
              <img src={p.image} alt={p.alt} width="760" height="543" loading="lazy" />
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <ul>
                {p.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="sn-camp" aria-labelledby="camp-title">
      <img
        src={campLarge}
        srcSet={`${campSmall} 800w, ${campLarge} 1600w`}
        sizes="(min-width: 900px) 80vw, 115vw"
        width="1600"
        height="900"
        loading="lazy"
        alt="Seen from above, a Seed School class stands in formation to spell the word SEED"
      />
      <div className="sn-camp-panel">
        <h2 id="camp-title">Seed Boot Camp 2027</h2>
        <p>Two weeks of hands-on training in seed saving, seed policy and farmers’ rights at our centre in Gilgil.</p>
        <dl>
          <div>
            <dt>April class</dt>
            <dd>19 – 30 April 2027</dd>
          </div>
          <div>
            <dt>September class</dt>
            <dd>20 September – 1 October 2027</dd>
          </div>
          <div>
            <dt>Course cost</dt>
            <dd>USD 1,000</dd>
          </div>
        </dl>
        <div className="sn-actions">
          <a className="sn-btn sn-btn-gold" href={REGISTER_URL} target="_blank" rel="noopener noreferrer">
            Register
          </a>
          <Link className="sn-btn sn-btn-line" to="/SeedSchool">
            About Seed School
          </Link>
        </div>
      </div>
    </section>

    <section className="sn-section sn-wrap sn-programmes" aria-labelledby="programmes-title">
      <h2 id="programmes-title">Take part</h2>
      <ul>
        {PROGRAMMES.map((p) => (
          <li key={p.to}>
            <Link to={p.to}>
              <strong>{p.title}</strong>
              <span>{p.text}</span>
            </Link>
          </li>
        ))}
        <li>
          <a href={SEED_EXCHANGE_URL} target="_blank" rel="noopener noreferrer">
            <strong>Online Seed Exchange</strong>
            <span>Offer and find local seed on our digital exchange platform.</span>
          </a>
        </li>
      </ul>
    </section>

    <div className="sn-rule sn-wrap" />

    <Suspense fallback={<div className="sn-news-wait" />}>
      <HomeNews />
    </Suspense>

    <section className="sn-support" aria-labelledby="support-title">
      <img
        src={seeds}
        width="1000"
        height="628"
        loading="lazy"
        alt="Bowls and scoops of beans, grains and seeds in many colours"
      />
      <div>
        <h2 id="support-title">Help keep indigenous seeds alive</h2>
        <p>Your contribution helps us preserve indigenous seeds and support the farmers who grow them.</p>
        <div className="sn-actions">
          <a className="sn-btn sn-btn-dark" href={DONATION_LINK} target="_blank" rel="noopener noreferrer">
            Donate
          </a>
          <Link className="sn-btn sn-btn-line" to="/contact">
            Partner with us
          </Link>
        </div>
      </div>
    </section>
  </div>
);

export default Home;
