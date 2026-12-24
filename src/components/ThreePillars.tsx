import conservation from '../assets/opt/pillar-conservation.webp';
import capacity from '../assets/opt/pillar-capacity.webp';
import advocacy from '../assets/opt/pillar-advocacy.webp';

interface Area {
  title: string;
  points: string[];
  impact: string;
}
interface Pillar {
  title: string;
  summary: string;
  image: string;
  alt: string;
  areas: Area[];
}

const PILLARS: Pillar[] = [
  {
    title: 'Agrobiodiversity conservation',
    summary: 'Preserving local varieties in seed banks and on farms to maintain biodiversity.',
    image: conservation,
    alt: 'Kikopey community seed bank, an earth-walled building with its crops listed on the wall',
    areas: [
      {
        title: 'Community seed banks',
        points: [
          'Established 121+ community seed banks across Kenya',
          'Safeguard thousands of indigenous and climate-resilient seed varieties',
          'Serve as local seed reserves for smallholder farmers',
          'Reduce reliance on commercial seed markets',
          'Operate as learning hubs for seed saving techniques',
          'Facilitate farmer-led seed exchanges',
        ],
        impact: 'Preserved over 200 seed varieties across 50 community seed banks',
      },
      {
        title: 'Seed regeneration and conservation',
        points: [
          'Work with farmers to regenerate and multiply traditional seeds',
          'Conserved over 3,000 traditional seed accessions',
          '1,000 varieties stored at the National Gene Bank and Svalbard Global Seed Vault',
          'Supported field regeneration programs',
          'Documented and characterized 64 farmer varieties',
        ],
        impact: 'Revived and reintroduced 15 endangered varieties to farmers',
      },
      {
        title: 'Field gene banks and demonstration plots',
        points: [
          'Maintain live collections of crops requiring continuous cultivation',
          '11 community demonstration plots established',
          'Main field gene bank at Seed Savers Learning Center',
          'Serve as hands-on learning spaces',
          'Research centers comparing indigenous and commercial varieties',
          'Document and evaluate traditional seed varieties',
        ],
        impact: '8 field gene banks across different agro-ecological zones',
      },
      {
        title: 'Farmer-led seed exchange',
        points: [
          'Organize local and national seed fairs',
          'Support farmer cooperatives and community seed banks',
          'Online Seed Exchange Platform',
          'Annual national seed fairs with 3,000+ farmers',
          'Preserve genetic diversity and strengthen food sovereignty',
        ],
        impact: '5,000+ farmers participate in annual seed exchange events',
      },
    ],
  },
  {
    title: 'Capacity building',
    summary: 'Empowering communities through education and training in sustainable agriculture.',
    image: capacity,
    alt: 'Farmers raise their hands together during a training session',
    areas: [
      {
        title: 'Agroecology training',
        points: [
          'Soil fertility management: composting, mulching, organic fertilizers',
          'Natural pest and disease control using bio-pesticides',
          'Drought-resilient farming with traditional crops',
          'Water conservation techniques',
          'Companion planting strategies',
        ],
        impact: 'Trained 15,000+ farmers in sustainable practices',
      },
      {
        title: 'Seed Ambassador programme',
        points: [
          'Farmer-to-farmer extension model',
          'Train on seed saving, storage and multiplication',
          'Advocate for farmer-managed seed systems',
          'Facilitate community seed fairs and seed banks',
          'Expand agroecology and biodiversity conservation',
        ],
        impact: '4,820 trained Seed Ambassadors across 8 counties',
      },
      {
        title: 'Value addition and market linkages',
        points: [
          'Training in processing and packaging traditional foods',
          'Link farmers to organic markets and cooperatives',
          'Facilitate equipment access for processing',
          'Support product development from traditional crops',
          'Develop collective branding and certifications',
        ],
        impact: '10+ tonnes of traditional produce supplied to markets',
      },
      {
        title: 'Community learning centre',
        points: [
          'Practical, hands-on learning space',
          'Knowledge exchange between farmers and researchers',
          'Preserve traditional agricultural practices',
          'Integrate modern sustainable farming techniques',
        ],
        impact: 'Center serving thousands of visitors annually',
      },
    ],
  },
  {
    title: 'Advocacy and policy',
    summary: 'Shaping policies that protect farmers’ seed rights and biodiversity.',
    image: advocacy,
    alt: 'Farmers march with banners calling for the protection of farmers’ rights',
    areas: [
      {
        title: 'Policy and legal reforms',
        points: [
          'Recognition of farmer varieties in seed laws',
          'Challenge restrictive seed policies',
          'Advocate against GMO ban lifting',
          'Engage with policymakers at all levels',
          'Support food sovereignty legislation',
        ],
        impact: 'Policy shifts favoring farmer seed sovereignty',
      },
      {
        title: 'Farmer-led advocacy',
        points: [
          'Public participation forums',
          'Media engagements and campaigns',
          'Grassroots mobilization',
          'Farmer testimony collection',
          'Policy brief development',
        ],
        impact: 'Farmers influencing local government programs',
      },
      {
        title: 'Seed fairs and public engagement',
        points: [
          '83 seed fairs conducted nationwide',
          'Farmer-to-farmer seed exchanges',
          'Policy maker engagement',
          'Traditional food showcases',
          'Climate resilience demonstrations',
        ],
        impact: '3,285 farmers reached in 2024',
      },
    ],
  },
];

const ThreePillars = () => (
  <section id="strategies" className="sn-tint" aria-labelledby="pillars-title">
    <div className="sn-section sn-wrap">
      <h2 id="pillars-title">Three pillars guide our work</h2>
      {PILLARS.map((p) => (
        <article className="sn-pillar" key={p.title}>
          <div>
            <img src={p.image} alt={p.alt} width="760" height="543" loading="lazy" />
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
          </div>
          <div className="sn-folds">
            {p.areas.map((a) => (
              <details key={a.title}>
                <summary>{a.title}</summary>
                <ul className="sn-bullets">
                  {a.points.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <p className="sn-impact">{a.impact}</p>
              </details>
            ))}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default ThreePillars;
