import SEO from '../components/SEO';
import PageHead from '../components/PageHead';
import Facts from '../components/Facts';
import Video from '../components/Video';
import { EMAIL, HOURS, PHONE_DISPLAY, PHONE_LINK } from '../data/site';
import factoryLarge from '../assets/opt/factory-1400.webp';
import factorySmall from '../assets/opt/factory-800.webp';
import nyakazi from '../assets/opt/nyakazi.webp';
import sunny from '../assets/opt/sunny.webp';

const APPLY = `mailto:${EMAIL}?subject=${encodeURIComponent('Incubation Program application')}`;

const OFFER = [
  ['Seed funding', 'Financial support to kickstart your agroecology venture'],
  ['Common manufacturing space', 'A shared, fully furnished manufacturing space for entrepreneurs'],
  ['Expert mentorship', 'Guidance from experienced agroecology entrepreneurs'],
  ['Training and workshops', 'Business development and technical skills training'],
  ['Market access', 'Connections to local and international markets'],
];

interface Venture {
  name: string;
  place: string;
  text: string;
  image: string;
  alt: string;
  facts: [string, string][];
  achievements: string[];
  products: string[];
  video?: string;
}

const VENTURES: Venture[] = [
  {
    name: 'Nyakazi Organics',
    place: 'Dehydrated vegetables, Gilgil',
    text: 'Nyakazi Organics specializes in solar-dehydrated vegetables, preserving nutritional value while extending shelf life. Founded by local youths in Gilgil, the enterprise addresses post-harvest losses while creating value-added products for urban markets.',
    image: nyakazi,
    alt: 'Visitors in hair nets tour the Nyakazi Organics drying room',
    facts: [
      ['2023', 'Founded'],
      ['4+', 'Products'],
      ['25', 'Jobs created'],
    ],
    achievements: [
      'Reduced post-harvest losses by 70% for partner farmers',
      'Created stable income for 135 smallholder farmers',
      'Supplies customers across the country and in the diaspora',
      'Won the 2024 Dish Competition Award',
    ],
    products: ['Black nightshade (managu)', 'Spider plant (saga)', 'Amaranth (terere)', 'Oyster mushrooms'],
    video: 'JjG-pl3N54Q',
  },
  {
    name: 'Organic Sunny Bites',
    place: 'Dehydrated fruits, Baringo County',
    text: 'Organic Sunny Bites turns surplus fruit from Baringo County into nutritious, shelf-stable snacks. Founded by a youth group, it tackles food waste while creating rural jobs through value addition of mangoes, pineapples and other tropical fruits.',
    image: sunny,
    alt: 'The Organic Sunny Bites team in white coats, holding their products',
    facts: [
      ['2023', 'Launched'],
      ['4+', 'Fruit varieties'],
      ['17', 'Youth employed'],
    ],
    achievements: [
      'Uses 3+ tons of surplus fruit annually',
      'Provides market access for 125 small-scale fruit farmers',
      'Featured in the Kenya Agricultural Show 2025',
      'Recipient of a Youth Enterprise Fund grant',
    ],
    products: ['Mango slices', 'Pineapple chips', 'Banana chips', 'Pawpaw chips', 'Fruit mix', 'Local honey', 'Tea Knob'],
  },
];

const IncubationProgramPage = () => (
  <div className="sn">
    <SEO
      title="Agroecology Incubation Program | Seed Savers Network Kenya"
      description="Discover Seed Savers Network Kenya’s Agroecology Incubation Program supporting startups with funding, manufacturing space, mentorship, and market access. Learn how to apply today."
      url="https://seedsaverskenya.org/incubation-program"
      image="https://seedsaverskenya.org/og-image.jpg"
      keywords={['agroecology incubation kenya', 'youth agribusiness kenya', 'common manufacturing space kenya']}
      jsonLd={{
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Agroecology Incubation Program',
        description:
          'Seed Savers Network Kenya supports early-stage agroecology entrepreneurs with funding, mentorship, training, and manufacturing facilities.',
        url: 'https://seedsaverskenya.org/incubation-program',
        publisher: { '@type': 'Organization', name: 'Seed Savers Network Kenya' },
      }}
    />

    <PageHead
      tone="tint"
      title="We help food startups grow from idea to market"
      intro="Our Agroecology Incubation Program backs early-stage entrepreneurs, farmer-led startups and youth innovators building sustainable food enterprises."
      photo={{
        large: factoryLarge,
        small: factorySmall,
        alt: 'Trainees in hair nets learn to use the shared manufacturing space',
        focus: '50% 60%',
      }}
    >
      <a className="sn-btn sn-btn-dark" href="#ip-apply">
        How to apply
      </a>
      <a className="sn-btn sn-btn-line" href="#ip-success">
        Meet the startups
      </a>
    </PageHead>

    <section id="ip-overview" className="sn-section sn-wrap" aria-labelledby="offer-title">
      <div className="sn-split">
        <h2 id="offer-title">What we offer</h2>
        <ul className="sn-rows">
          {OFFER.map(([t, d]) => (
            <li className="sn-row" key={t}>
              <strong>{t}</strong>
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>
      <Facts
        items={[
          ['3+', 'Startups supported'],
          ['3M+', 'Seed funding'],
          ['85%', 'Success rate'],
        ]}
      />
    </section>

    <section className="sn-tint" aria-labelledby="year-title">
      <div className="sn-section sn-wrap">
        <h2 id="year-title" style={{ marginBottom: '2.5rem' }}>
          A twelve-month program
        </h2>
        <ol className="sn-steps">
          <li>
            <h3>Ideation and validation</h3>
            <p>3 months. Business model development and market research.</p>
          </li>
          <li>
            <h3>Prototyping and testing</h3>
            <p>4 months. Product development and pilot testing.</p>
          </li>
          <li>
            <h3>Scaling and growth</h3>
            <p>5 months. Market entry and growth strategy.</p>
          </li>
        </ol>
      </div>
    </section>

    <section id="ip-success" className="sn-section sn-wrap" aria-labelledby="ventures-title">
      <h2 id="ventures-title" style={{ marginBottom: '2.5rem' }}>
        Meet the startups
      </h2>
      {VENTURES.map((v) => (
        <article className="sn-venture" key={v.name}>
          <div className="sn-halves">
            <img src={v.image} alt={v.alt} width="900" height="643" loading="lazy" />
            <div>
              <h3 style={{ fontSize: '2rem' }}>{v.name}</h3>
              <p className="sn-date">{v.place}</p>
              <p style={{ marginTop: '1rem' }}>{v.text}</p>
              <Facts items={v.facts} />
            </div>
          </div>
          <div className="sn-venture-more">
            <div>
              <h4>Impact and achievements</h4>
              <ul className="sn-bullets">
                {v.achievements.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Products</h4>
              <p>{v.products.join(', ')}</p>
            </div>
          </div>
          {v.video && (
            <div style={{ maxWidth: '760px', marginTop: '2.5rem' }}>
              <Video id={v.video} title={`Watch the ${v.name} story`} />
            </div>
          )}
        </article>
      ))}
    </section>

    <section className="sn-band" aria-labelledby="impact-title">
      <div className="sn-section sn-wrap sn-band-facts">
        <h2 id="impact-title">What they have achieved together</h2>
        <Facts
          items={[
            ['80+', 'Jobs created'],
            ['240+', 'Farmers supported'],
            ['2.5M+', 'Annual revenue'],
            ['15+', 'Products developed'],
          ]}
        />
      </div>
    </section>

    <section id="ip-apply" className="sn-section sn-wrap" aria-labelledby="apply-title">
      <div className="sn-split">
        <div>
          <h2 id="apply-title">How to apply</h2>
          <p className="sn-sub">
            Working on an innovative agroecology solution? We’re looking for passionate entrepreneurs who want to make a
            difference in food systems.
          </p>
        </div>
        <ol className="sn-steps">
          <li>
            <h3>Send your idea</h3>
            <p>Email us your application with your business idea.</p>
          </li>
          <li>
            <h3>Interview</h3>
            <p>Meet our selection committee.</p>
          </li>
          <li>
            <h3>Onboarding</h3>
            <p>Join the next cohort and begin.</p>
          </li>
        </ol>
      </div>
      <div className="sn-split" style={{ marginTop: 'clamp(3rem, 6vw, 5rem)' }}>
        <h3>What we look for</h3>
        <ul className="sn-rows">
          <li className="sn-row">
            <strong>Innovation</strong>
            <span>A novel approach to agroecology or food systems</span>
          </li>
          <li className="sn-row">
            <strong>Impact potential</strong>
            <span>Clear social and environmental impact</span>
          </li>
          <li className="sn-row">
            <strong>Scalability</strong>
            <span>Potential for growth and replication</span>
          </li>
          <li className="sn-row">
            <strong>Team commitment</strong>
            <span>A dedicated team with relevant skills</span>
          </li>
        </ul>
      </div>
    </section>

    <section className="sn-gold">
      <div className="sn-wrap">
        <div>
          <h2>Ready to apply?</h2>
          <p>
            Questions first? Call <a href={PHONE_LINK}>{PHONE_DISPLAY}</a>, {HOURS}.
          </p>
        </div>
        <a className="sn-btn sn-btn-dark" href={APPLY}>
          Email your application
        </a>
      </div>
    </section>
  </div>
);

export default IncubationProgramPage;
