import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHead from '../components/PageHead';
import Facts from '../components/Facts';
import ThreePillars from '../components/ThreePillars';
import teamLarge from '../assets/opt/team-1400.webp';
import teamSmall from '../assets/opt/team-800.webp';
import shelf from '../assets/opt/shelf-800.webp';
import threshing from '../assets/opt/threshing-800.webp';
import camp from '../assets/opt/bootcamp-800.webp';
import recognition from '../assets/IPs.webp';
import fair from '../assets/opt/fair.webp';
import sunny from '../assets/opt/sunny.webp';
import hq from '../assets/opt/hq-800.webp';

const FOUNDED = 2009;

const JOURNEY = [
  {
    year: '2009',
    title: 'Foundation',
    text: 'Seed Savers Network was established with a vision to preserve indigenous seeds and empower farming communities.',
    image: threshing,
    alt: 'Farmers sit together cleaning a harvest of beans',
    milestones: [
      'First community seed bank established',
      'Initial network of 50 farmers created',
      'Documented first 50 indigenous seed varieties',
    ],
  },
  {
    year: '2013',
    title: 'Expansion',
    text: 'Expanded operations to three counties, establishing field gene banks and training programs.',
    image: camp,
    alt: 'Participants stand in formation to spell the word SEED, seen from above',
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
    text: 'Gained national recognition for seed conservation efforts and began policy advocacy work.',
    image: recognition,
    alt: 'A group of farmers and partners in front of the Seed Savers seed bank',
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
    text: 'Significant growth in community seed banks and international partnerships.',
    image: fair,
    alt: 'Farmers trade seed across a table at a busy seed fair',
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
    text: 'Integration of technology and expansion of climate resilience programs.',
    image: sunny,
    alt: 'The Organic Sunny Bites team in white coats outside their workshop',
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
    text: 'Current achievements and ongoing initiatives across Africa.',
    image: hq,
    alt: 'The Seed Savers Network seed bank in Gilgil',
    milestones: [
      '121+ community seed banks',
      '96,500+ farmers in network',
      '3,000+ seed varieties conserved',
      '4,820 trained Seed Ambassadors',
      '83 seed fairs conducted',
      '3 Seed School boot camps hosted',
    ],
  },
];

const About = () => (
  <div className="sn">
    <SEO
      title="About Seed Savers Network Kenya – Indigenous Seed Preservation, Agroecology & Farmer Empowerment"
      description="Learn about the history, mission, vision, strategy, and impact of Seed Savers Network Kenya. Discover our work in indigenous seed preservation, agrobiodiversity conservation, community seed banks, agroecology training, and farmer-led seed sovereignty advocacy."
      url="https://seedsaverskenya.org/about"
      image="https://seedsaverskenya.org/og-image.jpg"
      keywords={['farmer empowerment Kenya', 'seed conservation Africa', 'farmer seed training Kenya']}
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
          logo: 'https://seedsaverskenya.org/ssklogo.png',
        },
      }}
    />

    <PageHead
      tone="tint"
      title="Indigenous seeds, kept by the farmers who grow them"
      intro="Seed Savers Network is a civil society organisation preserving agricultural biodiversity with farming communities across Kenya."
      photo={{
        large: teamLarge,
        small: teamSmall,
        alt: 'A group of visitors stands in front of the earth-walled Seed Savers seed bank',
        focus: '50% 70%',
      }}
    />

    <section id="about" className="sn-section sn-wrap sn-split" aria-labelledby="story-title">
      <h2 id="story-title">Our story</h2>
      <div className="sn-prose">
        <p className="sn-split-lead">
          Our journey began with a simple realization: losing traditional seed varieties means losing genetic diversity,
          and with it cultural heritage, traditional knowledge and community resilience.
        </p>
        <p>
          Founded on the principle that seed sovereignty is fundamental to food sovereignty, we work directly with
          smallholder farmers to conserve, regenerate and exchange indigenous seed varieties that are resilient to
          climate change and vital for sustainable food systems.
        </p>
        <p>
          For over a decade we have been at the forefront of the seed conservation movement in Africa: establishing a
          network of community seed banks, training seed ambassadors, and advocating for policies that protect farmers’
          rights to save, exchange and sell their seeds.
        </p>
        <p>
          Today we work with over 96,500 farmers and 121+ community seed banks that safeguard thousands of indigenous
          varieties. Our approach combines traditional knowledge with modern sustainable practices, addressing food
          security, climate resilience and economic empowerment together.
        </p>
      </div>
    </section>

    <section id="mission" className="sn-band" aria-label="Mission and vision">
      <div className="sn-section sn-wrap sn-purpose">
        <div>
          <h2>Our mission</h2>
          <p>
            To conserve agrobiodiversity by strengthening communities’ seed systems for improved seed access and enhanced
            food sovereignty.
          </p>
        </div>
        <div>
          <h2>Our vision</h2>
          <p>To be a leading agent in promoting diverse seed access to farming communities.</p>
        </div>
      </div>
    </section>

    <section id="journey" className="sn-section sn-wrap" aria-labelledby="journey-title">
      <h2 id="journey-title">From one seed bank to a movement</h2>
      <ol className="sn-journey">
        {JOURNEY.map((j) => (
          <li className="sn-year" key={j.year}>
            <strong>{j.year}</strong>
            <div>
              <h3>{j.title}</h3>
              <p>{j.text}</p>
            </div>
            <ul className="sn-bullets">
              {j.milestones.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <img src={j.image} alt={j.alt} width="800" height="600" loading="lazy" />
          </li>
        ))}
      </ol>
      <Facts
        items={[
          [String(new Date().getFullYear() - FOUNDED), 'Years of service'],
          ['121+', 'Community seed banks'],
          ['96.5K+', 'Farmers reached'],
          ['3K+', 'Seed varieties conserved'],
        ]}
      />
    </section>

    <ThreePillars />

    <section className="sn-section sn-wrap sn-halves">
      <img src={shelf} width="800" height="514" loading="lazy" alt="Farmers inside a seed bank, its shelves lined with jars of labelled seed" />
      <div>
        <h2>See the seed banks for yourself</h2>
        <p>
          Browse the community seed banks in our network by county, or spend time with the farmers who run them as a
          volunteer.
        </p>
        <div className="sn-actions">
          <Link className="sn-btn sn-btn-dark" to="/CommunitySeedBankPlatform">
            Find a seed bank
          </Link>
          <Link className="sn-btn sn-btn-line" to="/volunteer">
            Volunteer with us
          </Link>
        </div>
      </div>
    </section>
  </div>
);

export default About;
