import { useState } from 'react';
import '../styles/ThreePillars.css';

// Import strategy images
import agrobiodiversityImg from '../assets/kikopey.webp';
import capacityBuildingImg from '../assets/seed-ambasadors.webp';
import advocacyImg from '../assets/case.webp';

// Import sub-strategy images
import seedBankImg from '../assets/kikopey.webp';
import regenerationImg from '../assets/dommy.webp';
import geneBankImg from '../assets/seed_pic.webp';
import seedExchangeImg from '../assets/seed_pic.webp';
import agroecologyImg from '../assets/harvest_1.webp';
import ambassadorImg from '../assets/seed-ambasadors.webp';
import valueAdditionImg from '../assets/nyakazi_inside.webp';
import learningCenterImg from '../assets/hero_1.webp';
import policyImg from '../assets/court.webp';
import farmerAdvocacyImg from '../assets/seed-ambasadors.webp';
import seedFairsImg from '../assets/fair.webp';

type SubStrategy = {
  title: string;
  description: string[];
  impact: string;
  expanded: boolean;
  image: string;
};

type Strategy = {
  title: string;
  summary: string;
  image: string;
  subCategories: SubStrategy[];
};

const ThreePillars: React.FC = () => {
  const [strategies, setStrategies] = useState<Strategy[]>([
    {
      title: 'Agrobiodiversity Conservation',
      summary:
        'Preserving local varieties in seed banks and on farms to maintain biodiversity.',
      image: agrobiodiversityImg,
      subCategories: [
        {
          title: 'Community Seed Banks',
          description: [
            'Established 121+ community seed banks across Kenya',
            'Safeguard thousands of indigenous and climate-resilient seed varieties',
            'Serve as local seed reserves for smallholder farmers',
            'Reduce reliance on commercial seed markets',
            'Operate as learning hubs for seed saving techniques',
            'Facilitate farmer-led seed exchanges',
          ],
          impact:
            'Preserved over 200 seed varieties across 50 community seed banks',
          expanded: false,
          image: seedBankImg,
        },
        {
          title: 'Seed Regeneration & Conservation',
          description: [
            'Work with farmers to regenerate and multiply traditional seeds',
            'Conserved over 3,000 traditional seed accessions',
            '1,000 varieties stored at National Gene Bank and Svalbard Global Seed Vault',
            'Supported field regeneration programs',
            'Documented and characterized 64 farmer varieties',
          ],
          impact: 'Revived and reintroduced 15 endangered varieties to farmers',
          expanded: false,
          image: regenerationImg,
        },
        {
          title: 'Field Gene Banks & Demonstration Plots',
          description: [
            'Maintain live collections of crops requiring continuous cultivation',
            '11 community demonstration plots established',
            'Main field gene bank at Seed Savers Learning Center',
            'Serve as hands-on learning spaces',
            'Research centers comparing indigenous vs commercial varieties',
            'Document and evaluate traditional seed varieties',
          ],
          impact: '8 field gene banks across different agro-ecological zones',
          expanded: false,
          image: geneBankImg,
        },
        {
          title: 'Farmer-led Seed Exchange',
          description: [
            'Organize local and national seed fairs',
            'Support farmer cooperatives and community seed banks',
            'Digital Online Seed Exchange Platform',
            'Annual national seed fairs with 3,000+ farmers',
            'Preserve genetic diversity and strengthen food sovereignty',
          ],
          impact: '5,000+ farmers participate in annual seed exchange events',
          expanded: false,
          image: seedExchangeImg,
        },
      ],
    },
    {
      title: 'Capacity Building',
      summary:
        'Empowering communities through education and training in sustainable agriculture.',
      image: capacityBuildingImg,
      subCategories: [
        {
          title: 'Agroecology Training',
          description: [
            'Soil fertility management: composting, mulching, organic fertilizers',
            'Natural pest & disease control using bio-pesticides',
            'Drought-resilient farming with traditional crops',
            'Water conservation techniques',
            'Companion planting strategies',
          ],
          impact: 'Trained 15,000+ farmers in sustainable practices',
          expanded: false,
          image: agroecologyImg,
        },
        {
          title: 'Seed Ambassador Program',
          description: [
            'Farmer-to-farmer extension model',
            'Train on seed saving, storage, and multiplication',
            'Advocate for farmer-managed seed systems',
            'Facilitate community seed fairs and seed banks',
            'Expand agroecology and biodiversity conservation',
          ],
          impact: '4,820 trained Seed Ambassadors across 8 counties',
          expanded: false,
          image: ambassadorImg,
        },
        {
          title: 'Value Addition & Market Linkages',
          description: [
            'Training in processing and packaging traditional foods',
            'Link farmers to organic markets and cooperatives',
            'Facilitate equipment access for processing',
            'Support product development from traditional crops',
            'Develop collective branding and certifications',
          ],
          impact: '10+ tonnes of traditional produce supplied to markets',
          expanded: false,
          image: valueAdditionImg,
        },
        {
          title: 'Community Learning Center',
          description: [
            'Practical, hands-on learning space',
            'Knowledge exchange between farmers and researchers',
            'Preserve traditional agricultural practices',
            'Integrate modern sustainable farming techniques',
          ],
          impact: 'Center serving thousands of visitors annually',
          expanded: false,
          image: learningCenterImg,
        },
      ],
    },
    {
      title: 'Advocacy & Policy',
      summary:
        "Shaping policies that protect farmers' seed rights and biodiversity.",
      image: advocacyImg,
      subCategories: [
        {
          title: 'Policy & Legal Reforms',
          description: [
            'Recognition of farmer varieties in seed laws',
            'Challenge restrictive seed policies',
            'Advocate against GMO ban lifting',
            'Engage with policymakers at all levels',
            'Support food sovereignty legislation',
          ],
          impact: 'Policy shifts favoring farmer seed sovereignty',
          expanded: false,
          image: policyImg,
        },
        {
          title: 'Farmer-led Advocacy',
          description: [
            'Public participation forums',
            'Media engagements and campaigns',
            'Grassroots mobilization',
            'Farmer testimony collection',
            'Policy brief development',
          ],
          impact: 'Farmers influencing local government programs',
          expanded: false,
          image: farmerAdvocacyImg,
        },
        {
          title: 'Seed Fairs & Public Engagement',
          description: [
            '83 seed fairs conducted nationwide',
            'Farmer-to-farmer seed exchanges',
            'Policy maker engagement',
            'Traditional food showcases',
            'Climate resilience demonstrations',
          ],
          impact: '3,285 farmers reached in 2024',
          expanded: false,
          image: seedFairsImg,
        },
      ],
    },
  ]);

  const toggleSubStrategy = (strategyIndex: number, subIndex: number) => {
    setStrategies((prev) =>
      prev.map((strategy, sIndex) => {
        if (sIndex !== strategyIndex) return strategy;
        return {
          ...strategy,
          subCategories: strategy.subCategories.map((sub, scIndex) =>
            scIndex === subIndex
              ? { ...sub, expanded: !sub.expanded }
              : { ...sub, expanded: false }
          ),
        };
      })
    );
  };

  return (
    <section className="pillars-section" id="strategies">
      <div className="pillars-container">
        <span className="pillars-label">Strategic Approach</span>
        <h2 className="pillars-title">Three Pillars Guide Our Work</h2>
        <p className="pillars-subtitle">
          Every initiative we run falls under one of these three pillars —
          preserving agricultural biodiversity for future generations.
        </p>

        <div className="pillars-grid">
          {strategies.map((strategy, index) => (
            <div className="pillar-card" key={index}>
              <div className="pillar-card-accent" />

              <div className="pillar-card-header">
                <span className="pillar-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{strategy.title}</h3>
              </div>

              <p className="pillar-summary">{strategy.summary}</p>

              <div className="pillar-image-wrap">
                <img
                  src={strategy.image}
                  alt={`${strategy.title}`}
                  loading="lazy"
                />
              </div>

              <div className="pillar-sub-list">
                {strategy.subCategories.map((sub, subIndex) => (
                  <div
                    className={`pillar-sub ${
                      sub.expanded ? 'pillar-sub--open' : ''
                    }`}
                    key={subIndex}
                  >
                    <button
                      className="pillar-sub-trigger"
                      onClick={() => toggleSubStrategy(index, subIndex)}
                      aria-expanded={sub.expanded}
                    >
                      <span className="pillar-sub-title">{sub.title}</span>
                      <span className="pillar-sub-icon" aria-hidden="true">
                        {sub.expanded ? '−' : '+'}
                      </span>
                    </button>

                    {sub.expanded && (
                      <div className="pillar-sub-body">
                        <div className="pillar-sub-image">
                          <img
                            src={sub.image}
                            alt={sub.title}
                            loading="lazy"
                          />
                        </div>

                        <ul className="pillar-points">
                          {sub.description.map((point, i) => (
                            <li key={i}>{point}</li>
                          ))}
                        </ul>

                        {sub.impact && (
                          <div className="pillar-impact">
                            <strong>Impact:</strong> {sub.impact}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThreePillars;