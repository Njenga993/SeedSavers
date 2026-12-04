import { useRef } from 'react';
import '../styles/whoWeAre.css';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

// Replace with your actual image path
import teamPhoto from '../assets/about_us.webp';

const stats = [
  { label: 'Farmers in Network', value: 96.5, suffix: 'K+' },
  { label: 'Documented Local Crop Varieties', value: 188 },
  { label: 'Seedbanks', value: 121, suffix: '+' },
  { label: 'Documented Lost Crop Varieties', value: 89 },
  { label: 'Kitchen Gardens', value: 7, suffix: 'K+' }
];

const WhoWeAre = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={sectionRef} className="who-section">
      <h2 className="section-title">Who We Are</h2>
      
      <div className="content-container">
        <div ref={textRef} className="text-content">
          <p className="intro-text">
            We believe that access to a wide variety of seeds is crucial for enhancing food sovereignty, resilience, and sustainability in agriculture. Our goal is to empower farmers by providing them with the resources and knowledge needed to cultivate diverse crops, thereby preserving biodiversity and adapting to changing climate conditions.
          </p>
        </div>
        
        <div ref={imageRef} className="image-content">
          <img src={teamPhoto} alt="Our team working with farmers" className="team-photo" />
          <div className="image-overlay"></div>
        </div>
      </div>

      <Link ref={ctaRef} to="/about" className="btn-primary cta-button">
        Read More <FaArrowRight />
      </Link>

      <div ref={cardsRef} className="card-container">
        <div className="w-info-card">
          <div className="card-icon"></div>
          <h2>Our Mission</h2>
          <p>We are on a mission to conserve agrobiodiversity by strengthening communities' seed systems for improved seed access and enhanced food sovereignty.</p>
        </div>
        <div className="w-info-card">
          <div className="w-card-icon"></div>
          <h2>Our Vision</h2>
          <p>To be a leading agent in promoting diverse seed access to farming communities.</p>
        </div>
      </div>

      <div ref={statsRef} className="who-stats-grid">
        {stats.map((stat, idx) => (
          <StatCard 
            key={idx} 
            {...stat} 
          />
        ))}
      </div>
    </section>
  );
};

const StatCard = ({
  value,
  label,
  suffix = '',
}: {
  value: number;
  label: string;
  suffix?: string;
}) => {
  return (
    <div className="stat-card">
      <div className="stat-number">{value.toLocaleString()}<span>{suffix}</span></div>
      <div className="stat-label">{label}</div>
    </div>
  );
};

export default WhoWeAre;