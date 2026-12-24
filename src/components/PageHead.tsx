import '../styles/page.css';
import type { ReactNode } from 'react';

interface PageHeadProps {
  title: string;
  intro: ReactNode;
  tone?: 'forest' | 'tint' | 'plain';
  /** Wide photo that overlaps the bottom edge of the band */
  photo?: { large: string; small: string; alt: string; focus?: string };
  children?: ReactNode;
}

const PageHead = ({ title, intro, tone = 'forest', photo, children }: PageHeadProps) => (
  <header className={`sn-ph sn-ph-${tone}${photo ? ' has-photo' : ''}`}>
    <div className="sn-ph-band">
      <div className="sn-wrap sn-ph-grid">
        <h1>{title}</h1>
        <div>
          <p>{intro}</p>
          {children && <div className="sn-actions">{children}</div>}
        </div>
      </div>
    </div>
    {photo && (
      <div className="sn-wrap sn-ph-photo">
        <img
          src={photo.large}
          srcSet={`${photo.small} 800w, ${photo.large} 1400w`}
          sizes="(min-width: 1360px) 1250px, 92vw"
          alt={photo.alt}
          style={{ objectPosition: photo.focus }}
          fetchPriority="high"
        />
      </div>
    )}
  </header>
);

export default PageHead;
