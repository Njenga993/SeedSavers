import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHead from '../components/PageHead';
import Facts from '../components/Facts';
import SeedBankNetwork from '../components/SeedBankNetwork';
import { EMAIL, PHONE_DISPLAY, PHONE_LINK, SEED_EXCHANGE_URL } from '../data/site';
import bankLarge from '../assets/opt/shelf-1400.webp';
import bankSmall from '../assets/opt/shelf-800.webp';
import fairstall from '../assets/opt/fairstall.webp';
import kikopey from '../assets/opt/kikopey-800.webp';

const VALUES = [
  ['Seed sovereignty', 'The right to save, use, exchange and sell seeds'],
  ['Solidarity', 'Mutual support among members'],
  ['Sustainability', 'Conservation of biodiversity'],
  ['Inclusivity', 'Participation of women, youth and marginalized groups'],
  ['Transparency', 'Accountability and open communication'],
  ['Innovation', 'Learning through training and seed fairs'],
];

const CommunitySeedBankPlatform = () => (
  <div className="sn">
    <SEO
      title="Community Seed Bank Platform | 121+ Seed Banks Across Kenya | Seed Savers Network"
      description="Explore Kenya's largest network of 121+ community seed banks across 20+ counties. Learn how farmers preserve indigenous seeds, exchange varieties, strengthen seed sovereignty, and build resilient seed systems with Seed Savers Network."
      keywords={['seed exchange kenya', 'farmer seed systems kenya', 'seed mapping kenya']}
      url="https://seedsaverskenya.org/CommunitySeedBankPlatform"
      image="https://seedsaverskenya.org/og-image.jpg"
    />

    <PageHead
      title="121+ seed banks, run by the farmers who use them"
      intro="The Community Seed Bank Platform connects seed banks across Kenya to share knowledge, act together and defend seed sovereignty."
      photo={{
        large: bankLarge,
        small: bankSmall,
        alt: 'Farmers inside a community seed bank, its shelves lined with jars of labelled seed',
        focus: '50% 45%',
      }}
    >
      <a className="sn-btn sn-btn-gold" href="#csbp-network">
        Find a seed bank
      </a>
      <a className="sn-btn sn-btn-line" href="#csbp-contact">
        Join the network
      </a>
    </PageHead>

    <section id="csbp-overview" className="sn-section sn-wrap" aria-labelledby="overview-title">
      <div className="sn-split">
        <h2 id="overview-title">About the platform</h2>
        <div className="sn-prose">
          <p className="sn-split-lead">
            The platform is a self-organized structure within Seed Savers Network that brings community seed banks
            together for knowledge sharing, collective action and advocacy.
          </p>
          <p>
            It was formed after national dialogue sessions with farmers from 20+ counties, including Kakamega, Bungoma,
            Nakuru, Embu, Siaya and Turkana.
          </p>
          <p>
            It has grown into a coordination hub for the seed banks, supported by the{' '}
            <a className="sn-link" href={SEED_EXCHANGE_URL} target="_blank" rel="noopener noreferrer">
              Seed Exchange Kenya
            </a>{' '}
            website and app, which make it easier to share seed and work together.
          </p>
        </div>
      </div>
      <Facts
        items={[
          ['121+', 'Community seed banks'],
          ['20+', 'Counties'],
          ['1,000+', 'Seed varieties'],
        ]}
      />
    </section>

    <SeedBankNetwork />

    <section id="csbp-values" className="sn-section sn-wrap sn-split" aria-labelledby="values-title">
      <div>
        <h2 id="values-title">What we stand for</h2>
        <p className="sn-sub">
          Our mission is to strengthen the capacity, collaboration and advocacy of community seed banks by promoting
          inclusive governance, farmer-led seed systems and the preservation of indigenous seeds.
        </p>
      </div>
      <ul className="sn-rows">
        {VALUES.map(([t, d]) => (
          <li className="sn-row" key={t}>
            <strong>{t}</strong>
            <span>{d}</span>
          </li>
        ))}
      </ul>
    </section>

    <section className="sn-band" aria-labelledby="governance-title">
      <div className="sn-section sn-wrap sn-halves">
        <div>
          <h2 id="governance-title">Farmers make the decisions</h2>
          <ul className="sn-bullets">
            <li>Led by elected representatives from various regions</li>
            <li>Holds biannual leadership meetings and regional seed fairs</li>
            <li>Operates under a code of conduct and democratic representation</li>
            <li>Farmer-led decision-making processes</li>
            <li>Transparent financial management</li>
          </ul>
        </div>
        <img src={fairstall} width="900" height="675" loading="lazy" alt="Farmers stand behind a stall of seeds and produce at a seed fair" />
      </div>
    </section>

    <section id="csbp-contact" className="sn-section sn-wrap sn-halves" aria-labelledby="involved-title">
      <img src={kikopey} width="800" height="514" loading="lazy" alt="Kikopey community seed bank, with its crops listed on the wall" />
      <div>
        <h2 id="involved-title">Get involved</h2>
        <ul className="sn-rows">
          <li>
            <a className="sn-row" href={`mailto:${EMAIL}?subject=${encodeURIComponent('Starting a community seed bank')}`}>
              <strong>Start a seed bank</strong>
              <span>Get guidance on setting one up in your area</span>
            </a>
          </li>
          <li>
            <a className="sn-row" href={`mailto:${EMAIL}?subject=${encodeURIComponent('Joining the seed bank network')}`}>
              <strong>Join the network</strong>
              <span>Connect with existing seed banks in your region</span>
            </a>
          </li>
          <li>
            <Link className="sn-row" to="/volunteer">
              <strong>Volunteer</strong>
              <span>Support the work in person</span>
            </Link>
          </li>
        </ul>
        <p style={{ marginTop: '1.5rem' }}>
          Prefer to talk? Call{' '}
          <a className="sn-link" href={PHONE_LINK}>
            {PHONE_DISPLAY}
          </a>
        </p>
      </div>
    </section>
  </div>
);

export default CommunitySeedBankPlatform;
