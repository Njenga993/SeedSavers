import { Link } from 'react-router-dom';
import { DONATION_LINK } from '../data/site';
import large from '../assets/opt/building-2000.webp';
import medium from '../assets/opt/building-1500.webp';
import small from '../assets/opt/building-1000.webp';
import phone from '../assets/opt/building-m.webp';
import '../styles/heroSeed.css';
import '../styles/heroBuilding.css';

const ACTIONS = [
  { to: '/volunteer', title: 'Volunteer', text: 'Live and work with farming families, from one week to three months.' },
  { to: '/SeedSchool', title: 'Train with us', text: 'Seed Boot Camp runs in April and September 2027.' },
  { to: '/contact', title: 'Partner with us', text: 'Fund or run a project with the communities we serve.' },
];

// The headline sits on a solid block, so the Seed Bank sign on the building stays clear
const HeroBuilding = () => (
  <section className="sn-hs">
    <div className="sn-hb">
      <picture>
        <source media="(max-width: 760px)" srcSet={phone} />
        <img
          src={large}
          srcSet={`${small} 1000w, ${medium} 1500w, ${large} 2016w`}
          sizes="100vw"
          width="2016"
          height="958"
          alt="The Seed Savers Network headquarters in Gilgil, an earth-walled seed bank surrounded by trees"
          fetchPriority="high"
        />
      </picture>
      <div className="sn-wrap">
        <h1>The biggest community seed bank network in Africa</h1>
      </div>
    </div>

    <div className="sn-hs-bar">
      <div className="sn-wrap">
        <p>
          With 96,500+ farmers and 121+ community seed banks, we save the indigenous seeds that feed families and
          withstand a changing climate.
        </p>
        <div className="sn-actions">
          <a className="sn-btn sn-btn-gold" href={DONATION_LINK} target="_blank" rel="noopener noreferrer">
            Donate
          </a>
          <Link className="sn-btn sn-btn-line" to="/about">
            See our work
          </Link>
        </div>
      </div>
    </div>

    <ul className="sn-wrap sn-hs-actions">
      {ACTIONS.map((a) => (
        <li key={a.to}>
          <Link to={a.to}>
            <strong>{a.title}</strong>
            <span>{a.text}</span>
          </Link>
        </li>
      ))}
    </ul>
  </section>
);

export default HeroBuilding;
