import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHead from '../components/PageHead';
import Video from '../components/Video';
import march from '../assets/opt/march.webp';
import fair from '../assets/opt/fair.webp';
import fairstall from '../assets/opt/fairstall.webp';
import machakos from '../assets/opt/machakos.webp';
import solar from '../assets/opt/solar.webp';
import produce from '../assets/opt/produce.webp';
import ngiri from '../assets/ngiri.webp';
import ambassadors from '../assets/seed-ambasadors.webp';
import group from '../assets/IPs.webp';
import crowd from '../assets/DSC_3232.webp';
import banner from '../assets/DSC_3224.webp';
import team from '../assets/DSC_3245.webp';
import cheer from '../assets/DSC_3325.webp';
import sign from '../assets/DSC_3265.webp';
import celebrate from '../assets/DSC_3364.webp';

const JUDGMENT = '/docs/The%20seed%20Judgment.pdf';

const EVENTS = [
  {
    date: '19 – 30 April 2027',
    title: 'Seed Boot Camp, April class',
    text: 'Two weeks of hands-on training in Gilgil on seed security, seed banking, movement building, seed policy and farmers’ rights. USD 1,000.',
    to: '/SeedSchool',
    action: 'See details',
  },
  {
    date: '20 September – 1 October 2027',
    title: 'Seed Boot Camp, September class',
    text: 'The same field-based course in a second class, with meals, accommodation, excursion and materials included. USD 1,000.',
    to: '/SeedSchool',
    action: 'See details',
  },
  {
    date: 'Open to all, ongoing',
    title: 'Incubation Program',
    text: 'Support in Baringo and Gilgil for solutions that make food and seed systems more resilient.',
    to: '/incubation-program',
    action: 'Learn more',
  },
];

const PRESS = [
  {
    title: 'Court to rule on farmers’ seed sovereignty',
    text: 'High Court to determine the constitutionality of seed laws restricting farmer seed exchange.',
    href: 'https://www.the-star.co.ke/counties/eastern/2025-05-21-court-to-rule-on-farmers-seed-sovereignty-case-in-november',
    source: 'The Star, May 2025',
    image: machakos,
  },
  {
    title: 'Government reviewing the National Seed Policy',
    text: 'Kenya re-evaluates its national seed policy to accommodate farmer-managed seed systems.',
    href: 'https://www.capitalfm.co.ke/news/2025/04/govt-reviewing-the-national-seed-policy/',
    source: 'Capital FM, April 2025',
    image: ngiri,
  },
  {
    title: 'Harnessing solar: a turning point in Kenyan agriculture',
    text: 'How solar technology is helping farmers improve yields and preserve seed biodiversity.',
    href: 'https://www.county254.news/county-initiatives-in-the-47-counties-in-kenya-and/article/1436/harnessing-the-solar-a-turning-point-in-kenyas-agriculture',
    source: 'County254 News',
    image: solar,
  },
  {
    title: 'Kenya’s seed control battle',
    text: 'Smallholder farmers push for the legal right to share indigenous seeds.',
    href: 'https://www.ipsnews.net/2024/02/inside-kenyas-seed-control-battle-smallholder-farmers-want-share-indigenous-seeds/',
    source: 'IPS News, February 2024',
    image: ambassadors,
  },
  {
    title: 'Video: seed justice in Kenya',
    text: 'Grassroots efforts to defend farmer seed rights.',
    href: 'https://web.facebook.com/capemediaafrica/videos/1592780068059980',
    source: 'Cape Media, on Facebook',
    image: group,
  },
  {
    title: 'Food crisis response depends on farmer seeds',
    text: 'Experts say farmer-managed seed systems are key to responding to Africa’s worsening food crisis.',
    href: 'https://www.talkafrica.co.ke/african-food-crisis-emergency-response-success-depends-on-farmer-managed-seed-systems/',
    source: 'Talk Africa',
    image: produce,
  },
];

const VIDEOS = [
  ['Exe2WyzfNTw', 'Seed Training Documentary'],
  ['p0uJ1QJngDQ', 'Indigenous Seeds in Kenya'],
  ['Jep9JjmLjT8', 'Farmers Speak: Seed Saving'],
  ['1hhge02C4VE', 'Community Seed Bank Tour'],
  ['ttwJRVWSMM4', 'Seed Saving in Practice'],
];

const NewsEvents = () => (
  <div className="sn">
    <SEO
      title="News & Events | Seed Savers Network Kenya"
      description="Stay updated with the latest news, events, success stories, seed fairs, policy updates, and documentary videos from Seed Savers Network Kenya."
      url="https://seedsaverskenya.org/news-events"
      image="https://seedsaverskenya.org/og-image.jpg"
      keywords={['seed savers kenya news', 'agroecology events kenya', 'seed fairs kenya', 'seed policy kenya']}
      jsonLd={{
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Seed Savers Network Kenya - News & Events',
        url: 'https://seedsaverskenya.org/news-events',
        description: 'Latest news, events, seed fairs, policy updates, and success stories from Seed Savers Network Kenya.',
        publisher: {
          '@type': 'Organization',
          name: 'Seed Savers Network Kenya',
          logo: 'https://seedsaverskenya.org/ssklogo.png',
        },
      }}
    />

    <PageHead tone="tint" title="News and events" intro="The latest on our work, upcoming training, seed fairs and the fight for farmers’ seed rights." />

    <article className="sn-section sn-wrap" aria-labelledby="win-title">
      <div className="sn-lead-story">
        <img src={march} width="1200" height="808" fetchPriority="high" alt="Farmers march with banners calling for the protection of farmers’ rights" />
        <div>
          <h2 id="win-title">A win for seed sovereignty as court quashes punitive seed laws</h2>
          <p>
            On 27 November 2025 the High Court ruled in favour of smallholder farmers, declaring punitive sections of the
            Seed and Plant Varieties Act unconstitutional.
          </p>
          <div className="sn-actions">
            <a className="sn-btn sn-btn-dark" href={JUDGMENT} target="_blank" rel="noopener noreferrer">
              Read the judgment (PDF)
            </a>
            <a className="sn-btn sn-btn-line" href="https://africafarmingjournal.org/the-seeds-of-freedom/" target="_blank" rel="noopener noreferrer">
              Africa Farming Journal story
            </a>
          </div>
        </div>
      </div>

      <div className="sn-split" style={{ marginTop: 'clamp(2.5rem, 5vw, 4rem)' }}>
        <h3>The full story</h3>
        <div className="sn-prose sn-long">
          <p>
            Kenya has an estimated 7.5 million smallholder farmers producing more than 70% of the food consumed locally
            and exported globally. For years they have been engaged in a legal battle with the government over a law that
            criminalised the age-old practice of saving, sharing and exchanging indigenous seeds.
          </p>
          <p>
            In 2022, a group of 15 Kenyan smallholder farmers petitioned the country’s High Court, seeking to compel the
            government to review sections of a law that bans the sharing and exchange of uncertified and unregistered
            seeds.
          </p>
          <details className="sn-more">
            <summary className="sn-link">Continue reading</summary>
            <div className="sn-prose">
              <p>
                Rural smallholder farmers in Kenya rely on informal farmer-managed systems to acquire seeds through
                saving and sharing, but the Seeds and Plant Varieties Act limits their access. The government enacted the
                law in 2012 to develop, promote and regulate a modern and competitive seed industry.
              </p>
              <p>
                The informal farmer-managed seed system allows farmers to store a portion of their seeds after
                harvesting, which guarantees them seeds for the next planting season.
              </p>
              <div className="sn-strip3">
                <img src={crowd} loading="lazy" alt="Farmers gather with banners and placards" />
                <img src={banner} loading="lazy" alt="Women hold up a cloth printed with My seeds, my food, my future" />
                <img src={team} loading="lazy" alt="Young campaigners raise their hands" />
              </div>
              <h3>Victory for farmers</h3>
              <p>
                The judgment effectively decriminalises saving, sharing and exchanging indigenous seeds, affirming that
                Farmer-Managed Seed Systems (FMSS) are a protected right, not a criminal activity. Under the punitive
                law, farmers faced jail terms of up to 2 years and a fine of 1 million shillings (about 7,800 USD) for
                selling or exchanging unregistered seeds.
              </p>
              <p>
                Farmer rights defenders had argued that the law gave control of the country’s food system to
                multinational corporations.
              </p>
              <p>
                In her judgment, Justice Rhoda Rutto declared unconstitutional sections of the Act which gave seed
                inspectors sweeping powers to raid seed banks and seize seeds meant for the next harvest, made it illegal
                for farmers to process or sell seeds unless they were registered seed merchants, gave extensive
                proprietary rights to plant breeders and none to farmers, and made it illegal for farmers to save or
                share seeds from their harvest without prior knowledge of seed proprietors.
              </p>
              <p>
                Samuel Wathome, a smallholder farmer who was a petitioner in the case, says that “just like his
                grandmother did, he can now freely save seeds for his grandchildren without fear of police or prison”.
              </p>
              <h3>Reduced production costs</h3>
              <p>
                Daniel Wanjama says the ruling provides economic relief for smallholder and marginalised farmers who
                couldn’t afford certified seeds and were excluded entirely from formal seed markets.
              </p>
              <p>
                “With the ruling, farmers can again rely on self-saved seeds, community seed banks, and informal exchange
                networks, reducing costs, improving access, and enhancing resilience, especially for low-income and
                marginalised farming communities,” said Wanjama. He added that with more farmers having unlimited access
                to affordable seeds of their choice, more food will be produced for the population.
              </p>
              <p>
                Wanjama also notes that the ruling gives way for regenerative, decentralised agricultural development
                through community seed banks, farmer networks and locally adapted farming systems, which may improve
                nutrition, biodiversity and ecological sustainability at local and national levels.
              </p>
              <p>
                The ruling, according to experts, is a legal and policy shift that could influence not just Kenya but
                other African nations as a model of rejecting overly restrictive seed laws and investing in
                community-based seed sovereignty.
              </p>
              <p>
                “Going forward, farmers will have greater food sovereignty and community control over what they plant and
                eat, which underpins local diets, cultural food traditions, and agricultural heritage. This aligns with
                broader movements toward agroecology, sustainable farming, and climate-adaptation in agriculture,”
                Wanjama concludes.
              </p>
              <div className="sn-strip3">
                <img src={cheer} loading="lazy" alt="Campaigners celebrate with jars of seed" />
                <img src={sign} loading="lazy" alt="A banner reads Safeguarding farmers’ rights" />
                <img src={celebrate} loading="lazy" alt="Seed Savers staff and farmers celebrate on the lawn" />
              </div>
              <h3>The journey to the ruling</h3>
              <p>
                For three years, smallholder farmers battled to overturn seed control regulations that prohibited them
                from selling and sharing unregistered and uncertified indigenous seeds. The petitioners wanted legal
                recognition and protection of Farmer-Managed Seed Systems and the restoration of farmers’ fundamental
                rights.
              </p>
              <p>
                The petition, filed in 2022, was spearheaded by 15 smallholder farmers from Seed Savers Network. It
                challenged the constitutionality of the Seed and Plant Varieties Act (Cap. 326) of 2012 and the Seeds and
                Plant Varieties (Seeds) Regulations, 2016, with the Kenya Plant Health Inspectorate Service (KEPHIS) and
                the office of the Attorney General as respondents. Other civil society organisations and the Law Society
                of Kenya came in as interested parties.
              </p>
              <p>
                The law imposed a fine of up to KES 1,000,000, or imprisonment for up to 2 years, or both, for someone
                who, while not registered as a seed merchant, imports or packages seed for sale. The same penalty applied
                to anyone found selling or offering for sale seed that does not match the set certification standards, as
                well as giving false information to a seed inspector, showing false certificates, or obstructing
                inspectors.
              </p>
            </div>
          </details>
        </div>
      </div>
    </article>

    <section className="sn-tint" aria-labelledby="events-title">
      <div className="sn-section sn-wrap">
        <h2 id="events-title" style={{ marginBottom: '2rem' }}>
          Coming up
        </h2>
        <ul className="sn-rows">
          {EVENTS.map((e) => (
            <li className="sn-event" key={e.title}>
              <strong>{e.date}</strong>
              <div>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
              </div>
              <Link className="sn-btn sn-btn-dark" to={e.to}>
                {e.action}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="sn-section sn-wrap" aria-labelledby="fairs-title">
      <h2 id="fairs-title" style={{ marginBottom: '2rem' }}>
        Seed fairs
      </h2>
      <div className="sn-halves" style={{ alignItems: 'start' }}>
        <article>
          <img src={fair} width="900" height="507" loading="lazy" alt="Farmers trade seed across a table at a busy seed fair" style={{ width: '100%', aspectRatio: '3 / 2', objectFit: 'cover', marginBottom: '1.25rem' }} />
          <h3>Annual Indigenous Seed Fair</h3>
          <p className="sn-date">Laikipia County, 17 October 2025</p>
          <p style={{ marginTop: '0.75rem' }}>
            Farmers from across the region exchange indigenous seeds, share knowledge and celebrate agricultural
            biodiversity.
          </p>
        </article>
        <article>
          <img src={fairstall} width="900" height="675" loading="lazy" alt="Farmers stand behind a stall of seeds and produce" style={{ width: '100%', aspectRatio: '3 / 2', objectFit: 'cover', marginBottom: '1.25rem' }} />
          <h3>Community Seed Exchange Program</h3>
          <p className="sn-date">Different locations, every quarter</p>
          <p style={{ marginTop: '0.75rem' }}>
            Our rotating exchange visits different communities to help farmers share and preserve local seed.
          </p>
        </article>
      </div>
    </section>

    <section className="sn-tint" aria-labelledby="press-title">
      <div className="sn-section sn-wrap">
        <h2 id="press-title" style={{ marginBottom: '2.5rem' }}>
          In the press
        </h2>
        <div className="sn-posts">
          {PRESS.map((p) => (
            <a key={p.href} href={p.href} target="_blank" rel="noopener noreferrer">
              <img src={p.image} alt="" width="600" height="400" loading="lazy" />
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <p className="sn-date">{p.source}</p>
            </a>
          ))}
        </div>
      </div>
    </section>

    <section className="sn-section sn-wrap" aria-labelledby="videos-title">
      <div className="sn-finder-head">
        <h2 id="videos-title">Watch our work</h2>
        <a className="sn-link" href="https://www.youtube.com/@seedsaversnetworkkenya8211" target="_blank" rel="noopener noreferrer">
          Visit our YouTube channel
        </a>
      </div>
      <div className="sn-videos">
        {VIDEOS.map(([id, title]) => (
          <Video key={id} id={id} title={title} />
        ))}
      </div>
    </section>
  </div>
);

export default NewsEvents;
