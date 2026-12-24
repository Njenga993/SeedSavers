import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHead from '../components/PageHead';
import Facts from '../components/Facts';
import Quotes from '../components/Quotes';
import { EMAIL } from '../data/site';
import threshLarge from '../assets/opt/threshing-1400.webp';
import threshSmall from '../assets/opt/threshing-800.webp';
import hq from '../assets/opt/hq-800.webp';
import kikopey from '../assets/opt/kikopey-800.webp';
import seeds from '../assets/opt/hero-seeds.webp';
import squash from '../assets/opt/squash.webp';
import harvest from '../assets/opt/hero-harvest.webp';
import meeting from '../assets/opt/pillar-capacity.webp';
import storage from '../assets/opt/shelf-800.webp';
import school from '../assets/opt/school-c.webp';
import lawn from '../assets/opt/hero-school.webp';

const APPLY = `mailto:${EMAIL}?subject=${encodeURIComponent('Volunteer application')}`;
const PACKAGES_URL = 'https://agro-tourism.seedsaverskenya.org/packages';

const PLACES = [
  {
    title: 'Global Fellowship Program',
    text: 'Immersive agroecology and seed conservation fellowship for international students, researchers and professionals.',
    where: 'Nakuru and surrounding counties',
    time: 'Minimum 2 weeks',
    group: '6 to 12 people',
    image: lawn,
  },
  {
    title: 'Seed bank conservation',
    text: 'Learn seed conservation techniques, understand seed sovereignty movements and support community seed banking.',
    where: 'Community seed banks',
    time: '1 to 4 weeks',
    group: '4 to 8 people',
    image: kikopey,
  },
  {
    title: 'Indigenous seeds workshop',
    text: 'Hands-on experience with indigenous seed varieties, selection techniques and traditional preservation methods.',
    where: 'SSN Learning Centre',
    time: '1 to 2 weeks',
    group: '6 to 10 people',
    image: seeds,
  },
  {
    title: 'Community agroecology',
    text: 'Take part in farmer group meetings, discuss challenges and share solutions in agroecological farming systems.',
    where: 'Farmer communities',
    time: '2 to 4 weeks',
    group: '8 to 12 people',
    image: meeting,
  },
  {
    title: 'Traditional farming systems',
    text: 'Study indigenous farming knowledge, intercropping systems and natural resource management practices.',
    where: 'SSN landscape',
    time: '1 to 3 weeks',
    group: '5 to 10 people',
    image: harvest,
  },
  {
    title: 'Agroecology learning exchange',
    text: 'Expert-led workshops on agroecological principles, design thinking and practical applications in the East African context.',
    where: 'Multiple counties',
    time: '1 to 2 weeks',
    group: '10 to 15 people',
    image: school,
  },
  {
    title: 'Harvest and post-harvest',
    text: 'Hands-on experience in harvesting, seed cleaning, drying and proper storage methods.',
    where: 'Host farms',
    time: '1 to 3 weeks',
    group: '4 to 8 people',
    image: storage,
  },
  {
    title: 'Rural landscape immersion',
    text: 'Guided walks and cultural immersion within the SSN landscape. Connect with host farming families.',
    where: 'SSN landscape communities',
    time: '1 to 2 weeks',
    group: '2 to 6 people',
    image: hq,
  },
];

const VolunteerPage = () => (
  <div className="sn">
    <SEO
      title="Volunteer in Kenya | Agroecology & Seed Conservation | Seed Savers Network"
      description="Volunteer with Seed Savers Network Kenya. Work alongside farmers, researchers and local communities on seed conservation and agroecology, from 1 week to 3 months."
      url="https://seedsaverskenya.org/volunteer"
      image="https://seedsaverskenya.org/og-image.jpg"
      keywords={['volunteer agriculture Kenya', 'agroecology fellowship Kenya', 'seed conservation volunteer']}
    />

    <PageHead
      title="Volunteer alongside Kenya’s seed keepers"
      intro="Live with a farming family, work in community seed banks and learn agroecology by doing it. Stay from one week to three months."
      photo={{ large: threshLarge, small: threshSmall, alt: 'Farmers sit in a circle outdoors, sorting a harvest of beans', focus: '50% 60%' }}
    >
      <a className="sn-btn sn-btn-gold" href={APPLY}>
        Apply by email
      </a>
      <a className="sn-btn sn-btn-line" href="#opportunities">
        See the placements
      </a>
    </PageHead>

    <section className="sn-section sn-wrap" aria-labelledby="why-title">
      <div className="sn-split">
        <div>
          <h2 id="why-title">Why volunteer with us</h2>
          <p className="sn-sub">
            Whether you’re a student, researcher or professional, your contribution helps preserve biodiversity and
            strengthen food sovereignty.
          </p>
        </div>
        <ul className="sn-rows">
          <li className="sn-row">
            <strong>Preserve indigenous seeds</strong>
            <span>Work directly with community seed banks to protect traditional varieties for future generations.</span>
          </li>
          <li className="sn-row">
            <strong>Work with local communities</strong>
            <span>Support farmers with sustainable techniques and help build resilient farming systems.</span>
          </li>
          <li className="sn-row">
            <strong>Gain hands-on experience</strong>
            <span>Learn agroecology, seed conservation and community-led development from local experts.</span>
          </li>
          <li className="sn-row">
            <strong>Live the culture</strong>
            <span>Stay with a host family, experience rural Kenyan life and build lasting connections.</span>
          </li>
        </ul>
      </div>
      <Facts
        items={[
          ['400+', 'Farmer communities supported'],
          ['50+', 'International volunteers'],
          [String(new Date().getFullYear() - 2009), 'Years of service'],
        ]}
      />
    </section>

    <section id="opportunities" className="sn-tint" aria-labelledby="places-title">
      <div className="sn-section sn-wrap">
        <h2 id="places-title">Eight ways to take part</h2>
        <ul className="sn-places">
          {PLACES.map((p) => (
            <li key={p.title}>
              <img src={p.image} alt="" width="400" height="400" loading="lazy" />
              <div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <dl>
                  <dd>{p.where}</dd>
                  <dd>
                    {p.time}, {p.group}
                  </dd>
                </dl>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="sn-section sn-wrap sn-halves" aria-labelledby="expect-title">
      <div>
        <h2 id="expect-title">What to expect</h2>
        <ul className="sn-bullets">
          <li>Hands-on farming and seed conservation activities</li>
          <li>A home with a local farming family</li>
          <li>Flexible stays, from 1 week to 3 months</li>
          <li>Full support from our local coordination team</li>
          <li>Cultural exchange and community life</li>
        </ul>
      </div>
      <img src={squash} width="1000" height="467" loading="lazy" alt="A girl grins as she holds two long striped squashes" />
    </section>

    <section className="sn-gold">
      <div className="sn-wrap">
        <div>
          <h2>Global Fellowship from USD 433</h2>
          <p>Includes accommodation, meals, transport and farm visits.</p>
        </div>
        <a className="sn-btn sn-btn-dark" href={PACKAGES_URL} target="_blank" rel="noopener noreferrer">
          See the packages
        </a>
      </div>
    </section>

    <section className="sn-section sn-wrap" aria-labelledby="apply-title">
      <h2 id="apply-title" style={{ marginBottom: '2.5rem' }}>
        How to apply
      </h2>
      <ol className="sn-steps">
        <li>
          <h3>Email us</h3>
          <p>
            Write to{' '}
            <a className="sn-link" href={APPLY}>
              {EMAIL}
            </a>
          </p>
        </li>
        <li>
          <h3>Interview</h3>
          <p>Talk with our team about your goals and which placement fits.</p>
        </li>
        <li>
          <h3>Confirmation</h3>
          <p>Receive your placement, dates and preparation materials.</p>
        </li>
        <li>
          <h3>Arrive</h3>
          <p>Join us in Kenya and start your placement.</p>
        </li>
      </ol>
      <div className="sn-actions" style={{ marginTop: '2.5rem' }}>
        <a className="sn-btn sn-btn-dark" href={APPLY}>
          Apply by email
        </a>
        <Link className="sn-btn sn-btn-line" to="/contact">
          Ask a question
        </Link>
      </div>
    </section>

    <Quotes
      title="What our volunteers say"
      quotes={[
        {
          text: 'Volunteering with Seed Savers transformed my understanding of sustainable agriculture. The hands-on experience and community warmth were unforgettable.',
          name: 'Sarah Johnson',
          detail: 'USA, Global Fellowship 2024',
        },
        {
          text: 'Working with local farmers to preserve indigenous seeds was incredibly rewarding. I gained practical skills and lifelong friendships.',
          name: 'David Ochieng',
          detail: 'Kenya, Seed Conservation Program',
        },
        {
          text: 'The agroecology learning exchange gave me new perspectives on food systems. The team’s dedication to seed sovereignty is inspiring.',
          name: 'Maria Garcia',
          detail: 'Spain, Research Fellowship',
        },
      ]}
    />
  </div>
);

export default VolunteerPage;
