import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHead from '../components/PageHead';
import { featuredPost as lead, otherPosts } from '../data/blogData';

const BlogPage = () => (
  <div className="sn">
    <SEO
      title="Seed Knowledge Hub | Stories, Insights & Research | Seed Savers Network"
      description="Discover expert insights, farmer stories, agroecology knowledge, and indigenous seed conservation research from Seed Savers Network Kenya. Stay updated with the latest agricultural innovations and community impact stories."
      keywords={['farmer stories', 'seed saving knowledge', 'sustainable agriculture kenya']}
      url="https://seedsaverskenya.org/blog"
      image="https://seedsaverskenya.org/og-image.jpg"
    />

    <PageHead
      tone="tint"
      title="Seed Knowledge Hub"
      intro="Insights, stories and research on seed conservation and sustainable agriculture."
    />

    <section className="sn-section sn-wrap" aria-label="Featured story">
      <article className="sn-lead-story">
        <Link to={`/blog/${lead.slug}`} tabIndex={-1} aria-hidden="true">
          <img src={lead.image} alt="" width="1200" height="800" fetchPriority="high" />
        </Link>
        <div>
          <h2>
            <Link to={`/blog/${lead.slug}`}>{lead.title}</Link>
          </h2>
          <p className="sn-date">
            {[lead.author, lead.date, lead.readTime].filter(Boolean).join(', ')}
          </p>
          <p>{lead.excerpt}</p>
          <div className="sn-actions">
            {lead.ctas?.map((c) => (
              <a
                key={c.href}
                className={`sn-btn ${c.variant === 'secondary' ? 'sn-btn-line' : 'sn-btn-dark'}`}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {c.label}
              </a>
            ))}
          </div>
        </div>
      </article>
    </section>

    <section className="sn-tint" aria-labelledby="articles-title">
      <div className="sn-section sn-wrap">
        <h2 id="articles-title" style={{ marginBottom: '2.5rem' }}>
          Latest articles
        </h2>
        <div className="sn-posts">
          {otherPosts.map((p) => (
            <Link key={p.id} to={`/blog/${p.slug}`}>
              <img src={p.image} alt="" width="600" height="400" loading="lazy" />
              <h3>{p.title}</h3>
              <p className="sn-excerpt">{p.excerpt}</p>
              <p className="sn-date">{p.date}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default BlogPage;
