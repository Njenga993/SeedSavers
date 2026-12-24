import SEO from '../components/SEO';
import PageHead from '../components/PageHead';
import Facts from '../components/Facts';
import Video from '../components/Video';
import Quotes from '../components/Quotes';
import { PHONE_DISPLAY, PHONE_LINK, REGISTER_URL } from '../data/site';
import lawnLarge from '../assets/opt/lawn-1400.webp';
import lawnSmall from '../assets/opt/lawn-800.webp';
import campLarge from '../assets/opt/bootcamp-1600.webp';
import campSmall from '../assets/opt/bootcamp-800.webp';
import mosaic from '../assets/opt/mosaic.webp';
import groupA from '../assets/opt/school-a.webp';
import groupB from '../assets/opt/school-b.webp';
import groupC from '../assets/opt/school-c.webp';
import produce from '../assets/opt/produce.webp';

// The keys must match the cohorts in the registration app
const COHORTS = [
  { key: 'april', month: 'April 2027', dates: '19 – 30 April 2027' },
  { key: 'september', month: 'September 2027', dates: '20 September – 1 October 2027' },
];

const TOPICS = [
  'Seed security assessment',
  'Seed banking and preservation',
  'Seed movement building',
  'Seed policies and farmers’ rights',
  'Use of judicial action in advocacy',
];

const WHO = [
  'Farmers and seed custodians',
  'Organisations supporting farmers to take part, or building their own team’s capacity on seed issues',
  'Agricultural extension officers',
  'NGO staff working on food sovereignty',
  'Researchers and students in agriculture',
  'Youth and community organizers',
  'Development partners and institutions interested in agroecology and seed systems',
];

const EDITIONS = [
  {
    title: '3rd Seed School, 2025',
    theme: 'Strengthening African Seed Sovereignty',
    people: '92 participants from 15 countries',
    photo: { large: campLarge, small: campSmall, alt: 'Seen from above, the class stands in formation to spell the word SEED' },
    highlights: [
      'Intensive training on seed conservation techniques',
      'Field visits to community seed banks',
      'Policy advocacy workshops',
      'Hands-on seed saving practices',
    ],
    outcomes: [
      'Established 5 new seed saving initiatives',
      'Created pan-African seed savers network',
      'Developed advocacy strategy for seed laws',
      'Trained 42 seed ambassadors',
    ],
  },
  {
    title: '2nd Seed School, 2024',
    theme: 'Foundations of Seed Saving',
    people: '88 participants from 9 countries',
    highlights: [
      'Basic seed conservation principles',
      'Introduction to agroecology',
      'Community seed bank establishment',
      'Participatory plant breeding',
    ],
    outcomes: [
      'Launched 3 community seed banks',
      'Formed East African seed savers alliance',
      'Documented 50 traditional varieties',
      'Trained 28 seed guardians',
    ],
  },
];

const SeedSchool = () => (
  <div className="sn">
    <SEO
      title="Seed Boot Camp 2027 | Seed School Training in Gilgil, Kenya | Seed Savers Network"
      description="Join Seed Boot Camp 2027 in Gilgil, Kenya: two weeks of hands-on training in seed saving, seed banking, seed policy and farmers' rights. April and September classes, USD 1,000."
      url="https://seedsaverskenya.org/SeedSchool"
      image="https://seedsaverskenya.org/og-image.jpg"
      keywords={['seed school Kenya', 'seed boot camp 2027', 'seed saving training Africa']}
    />

    <PageHead
      title="Seed Boot Camp 2027"
      intro="Two weeks in Gilgil with the farmers, seed custodians and grassroots movements shaping seed and food sovereignty in Kenya."
      photo={{ large: lawnLarge, small: lawnSmall, alt: 'Seed School participants gather in a circle on the lawn', focus: '50% 75%' }}
    >
      <a className="sn-btn sn-btn-gold" href={REGISTER_URL} target="_blank" rel="noopener noreferrer">
        Register
      </a>
      <a className="sn-btn sn-btn-line" href="#seedschool-cost">
        Cost and what’s included
      </a>
    </PageHead>

    <section id="seedschool-upcoming" className="sn-section sn-wrap sn-split" aria-labelledby="camp-title">
      <h2 id="camp-title">Choose your class</h2>
      <div>
        <p className="sn-split-lead">
          A hands-on seed journey rooted in farmer knowledge and community practice, for individuals and institutions who
          want to understand farmer-managed seed systems, agroecology and farmer-led advocacy.
        </p>
        <div className="sn-cohorts" id="seedschool-cohorts">
          {COHORTS.map((c) => (
            <article className="sn-cohort" key={c.key}>
              <h3>{c.month}</h3>
              <p>
                {c.dates}
                <br />
                Seed Savers Network Training Center, Gilgil
              </p>
              <a className="sn-btn sn-btn-dark" href={`${REGISTER_URL}?cohort=${c.key}`} target="_blank" rel="noopener noreferrer">
                Register for {c.month.split(' ')[0]}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="sn-tint" aria-labelledby="learn-title">
      <div className="sn-section sn-wrap sn-halves">
        <img src={mosaic} width="800" height="571" loading="lazy" alt="A flower made from coloured seeds beside the word Kenya, made by Seed School participants" />
        <div>
          <h2 id="learn-title">What you will learn</h2>
          <ul className="sn-bullets" style={{ fontSize: '1.25rem' }}>
            {TOPICS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <section id="seedschool-cost" className="sn-section sn-wrap sn-split" aria-labelledby="cost-title">
      <div>
        <h2 id="cost-title">USD 1,000 per person</h2>
        <p className="sn-sub">
          Covers about two weeks of training with meals, accommodation, excursion, tuition, conference cost and training
          materials.
        </p>
        <p className="sn-sub">Pay by card (Visa, Mastercard or Amex) or by M-Pesa (KES 130,000).</p>
      </div>
      <div>
        <h3 style={{ marginBottom: '1rem' }}>Who should apply</h3>
        <ul className="sn-bullets">
          {WHO.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
        <div className="sn-actions" style={{ marginTop: '2rem' }}>
          <a className="sn-btn sn-btn-dark" href={REGISTER_URL} target="_blank" rel="noopener noreferrer">
            Register
          </a>
          <a className="sn-btn sn-btn-line" href={PHONE_LINK}>
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>

    <section id="seedschool-previous" className="sn-tint" aria-labelledby="previous-title">
      <div className="sn-section sn-wrap">
        <h2 id="previous-title">Previous Seed Schools</h2>
        <Facts
          items={[
            ['200+', 'Participants trained'],
            ['35+', 'Countries represented'],
            ['3', 'Boot camps hosted'],
          ]}
        />
        {EDITIONS.map((e) => (
          <article className="sn-edition" key={e.title}>
            {e.photo && (
              <img
                src={e.photo.large}
                srcSet={`${e.photo.small} 800w, ${e.photo.large} 1600w`}
                sizes="92vw"
                alt={e.photo.alt}
                loading="lazy"
              />
            )}
            <div className="sn-edition-body">
              <div>
                <h3>{e.title}</h3>
                <p>{e.theme}</p>
                <p className="sn-date">{e.people}</p>
              </div>
              <div>
                <h4>Program highlights</h4>
                <ul className="sn-bullets">
                  {e.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>Key outcomes</h4>
                <ul className="sn-bullets">
                  {e.outcomes.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section id="seedschool-gallery" className="sn-section sn-wrap" aria-labelledby="gallery-title">
      <h2 id="gallery-title" style={{ marginBottom: '2rem' }}>
        Moments from past classes
      </h2>
      <div className="sn-gallery">
        <img src={groupB} loading="lazy" alt="Participants in group discussion under a large tent" />
        <img src={groupA} loading="lazy" alt="A group writes ideas on a chart" />
        <img src={mosaic} loading="lazy" alt="Artwork made from coloured seeds" />
        <img src={groupC} loading="lazy" alt="Participants sit in a circle on the grass, talking" />
        <img src={produce} loading="lazy" alt="Baskets of indigenous roots and vegetables on display" />
      </div>
      <div className="sn-halves" style={{ marginTop: '2.5rem', alignItems: 'start' }}>
        <Video id="zCtXqpJgXDk" title="Seed School recap" />
        <Video id="5JWQw6SEEjw" title="More from Seed School" />
      </div>
    </section>

    <Quotes
      title="What participants say"
      quotes={[
        {
          text: 'The Seed School transformed my understanding of seed sovereignty. I returned to my community and established our first community seed bank.',
          name: 'Robert Agwank',
          detail: 'Uganda, 2025 participant',
        },
        {
          text: 'The connections I made with other seed savers across Africa have been invaluable. We continue to share seeds and knowledge.',
          name: 'Irene Kiplangat',
          detail: 'Baringo, 2025 participant',
        },
        {
          text: 'This training gave me the tools to advocate for farmers’ seed rights in my country. The policy sessions were particularly impactful.',
          name: 'Akasa Andembo',
          detail: 'Uganda, 2025 participant',
        },
      ]}
    />
  </div>
);

export default SeedSchool;
