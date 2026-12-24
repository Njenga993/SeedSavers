import SEO from '../components/SEO';
import PageHead from '../components/PageHead';
import { SEED_EXCHANGE_URL } from '../data/site';
import seedex from '../assets/opt/seedex.webp';

const APP_URL = 'https://play.google.com/store/apps/details?id=org.seedexchangekenya.seedsavers';

interface Doc {
  title: string;
  text: string;
  file: string; // file name inside public/docs
  size: string;
}

const GROUPS: { id: string; title: string; docs: Doc[] }[] = [
  {
    id: 'policy',
    title: 'Policy briefs',
    docs: [
      {
        title: 'Open Source Seed Systems',
        text: 'Promoting Open Source Seed Systems for better access to seed and germplasm.',
        file: 'OSSS-Policy-brief-2022.pdf',
        size: '5.9 MB',
      },
      {
        title: 'Support for Farmer-Managed Seed Systems',
        text: 'A model for accessing non-commercialized registered varieties and supporting farmer-managed seed systems.',
        file: 'SSN-Model-for-accessing-non-commercialized-registered-varieties-and-support-for-FMSS.pdf',
        size: '1.3 MB',
      },
      {
        title: 'Open Source Seed Use in Kenya',
        text: 'Terms and conditions for open-source seed use in Kenya.',
        file: 'NEW-OPEN-SOURCE-SEEDS-MATERIAL-TRANSFER-TCs.pdf',
        size: '1.2 MB',
      },
      {
        title: 'Protocol for collaboration between the National Genebank and Community Seed Banks in Kenya',
        text: 'How the National Genebank and community seed banks work together.',
        file: 'protocol-for-csb-and-national-genebank-collaboration_issd-africa-1.pdf',
        size: '0.8 MB',
      },
      {
        title: 'Regulating Online Seed Exchange',
        text: 'Policy brief on regulating the exchange of seed online.',
        file: 'Online-Seeds-Exchange-policy-brief.pdf',
        size: '16.2 MB',
      },
      {
        title: 'Joint Civil Society Position on the Draft EAC Seed and Plant Varieties Bill, 2025',
        text: 'Our position paper on the draft East African Community seed bill.',
        file: 'Joint Civil Society Position on the Draft EAC Seed and Plant Varieties Bill, 2025-4.pdf',
        size: '3.7 MB',
      },
    ],
  },
  {
    id: 'reports',
    title: 'Reports',
    docs: [
      {
        title: 'The 2025 High Court seed judgment and its implications for seed diversity',
        text: 'Analysis of the judgment, the legal framework and its impact on farmers’ rights and seed conservation.',
        file: 'The seed Judgment.pdf',
        size: '0.2 MB',
      },
      {
        title: 'Developing Markets for Agroecology in Nakuru',
        text: 'Building markets for agroecological produce in Nakuru.',
        file: 'Developing-Markets-for-Agroecology-in-Nakuru.pdf',
        size: '27.7 MB',
      },
      {
        title: 'Farmers’ Seed Practices in Nakuru, Kenya (2023)',
        text: 'Survey on seed security and access.',
        file: 'SSNAgrecolSeedStudyFinalMay-2023.pdf',
        size: '2.1 MB',
      },
      {
        title: 'Seeds Field Survey Report (2024)',
        text: 'Findings from our 2024 field survey on seeds.',
        file: 'Seeds-Field-Survey-Report-2024.pdf',
        size: '3.8 MB',
      },
    ],
  },
  {
    id: 'manuals',
    title: 'Manuals and guides',
    docs: [
      {
        title: 'Community Seed Bank Establishment Guidelines',
        text: 'How to set up a community seed bank.',
        file: 'Community-Seedbank-Guidelines.pdf',
        size: '34.6 MB',
      },
      {
        title: 'Participatory Quality Assurance for Seed Exchange',
        text: 'Booklet on keeping exchanged seed to a good standard.',
        file: 'Quality-Assurance-for-Seed-Exchange-booklet.pdf',
        size: '15.7 MB',
      },
      {
        title: 'Food Forest Training Manual',
        text: 'Seed Savers training manual on food forests.',
        file: 'Seed-Savers-Food-Forest-Training-Manual_v2.pdf',
        size: '11.0 MB',
      },
      {
        title: '10 Rich Underutilised Crops',
        text: 'Nutrition booklet on ten underused crops.',
        file: 'SSN-NUTRITION-BOOKLET.pdf',
        size: '1.8 MB',
      },
      {
        title: 'Crop Descriptors',
        text: 'The characteristics, traits and growth conditions of various crop varieties.',
        file: 'CROP-DESCRIPTORS.pdf',
        size: '0.7 MB',
      },
      {
        title: 'Promoting Diverse Seed Access to Farming Communities in Kenya',
        text: 'Seed Savers Network newsletter.',
        file: 'Newsletters.pdf',
        size: '8.8 MB',
      },
    ],
  },
];

const Resources = () => (
  <div className="sn">
    <SEO
      title="Resources | Manuals, Policy Briefs & Reports | Seed Savers Network Kenya"
      description="Download manuals, policy briefs, reports and crop descriptors on community seed banks, farmer-managed seed systems and agroecology from Seed Savers Network Kenya."
      url="https://seedsaverskenya.org/resources"
      image="https://seedsaverskenya.org/og-image.jpg"
      keywords={['seed bank guidelines', 'seed policy brief Kenya', 'crop descriptors Kenya']}
    />

    <PageHead tone="tint" title="Resources" intro="Manuals, policy briefs, reports and digital tools, free to read and download.">
      <nav className="sn-jump" aria-label="On this page">
        {GROUPS.map((g) => (
          <a className="sn-link" key={g.id} href={`#${g.id}`}>
            {g.title}
          </a>
        ))}
        <a className="sn-link" href="#seed-exchange">
          Seed exchange
        </a>
      </nav>
    </PageHead>

    <div className="sn-section sn-wrap sn-docs">
      {GROUPS.map((g) => (
        <section id={g.id} key={g.id} className="sn-split" aria-labelledby={`${g.id}-title`}>
          <h2 id={`${g.id}-title`}>{g.title}</h2>
          <ul className="sn-rows">
            {g.docs.map((d) => {
              const href = `/docs/${encodeURIComponent(d.file)}`;
              return (
                <li className="sn-doc" key={d.file}>
                  <div>
                    <h3>{d.title}</h3>
                    <p>{d.text}</p>
                  </div>
                  <div className="sn-doc-links">
                    <a className="sn-link" href={href} target="_blank" rel="noopener noreferrer" aria-label={`Read ${d.title}`}>
                      Read
                    </a>
                    <a className="sn-link" href={href} download aria-label={`Download ${d.title}, PDF, ${d.size}`}>
                      PDF, {d.size}
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>

    <section id="seed-exchange" className="sn-band" aria-labelledby="exchange-title">
      <div className="sn-section sn-wrap sn-halves">
        <div>
          <h2 id="exchange-title">Exchange seed online</h2>
          <p>Seed Exchange Kenya connects local farmers and makes it easy to offer and find seed, on the web or by app.</p>
          <div className="sn-actions">
            <a className="sn-btn sn-btn-gold" href={SEED_EXCHANGE_URL} target="_blank" rel="noopener noreferrer">
              Open the website
            </a>
            <a className="sn-btn sn-btn-line" href={APP_URL} target="_blank" rel="noopener noreferrer">
              Get the Android app
            </a>
          </div>
        </div>
        <img src={seedex} width="800" height="403" loading="lazy" alt="The Seed Exchange Kenya website" style={{ aspectRatio: 'auto' }} />
      </div>
    </section>
  </div>
);

export default Resources;
