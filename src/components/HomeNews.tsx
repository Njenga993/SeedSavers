import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogData';
import ruling from '../assets/opt/ruling.webp';

const LEAD_SLUG = 'seeds-of-freedom-kenya-agricultural-sovereignty';

const HomeNews = () => {
  const rest = blogPosts
    .filter((p) => p.slug !== LEAD_SLUG)
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
    .slice(0, 3);

  return (
    <section className="sn-section sn-wrap" aria-labelledby="news-title">
      <div className="sn-news">
        <article className="sn-news-lead">
          <img
            src={ruling}
            width="563"
            height="1000"
            loading="lazy"
            alt="A woman in a Seed Savers T-shirt holds up a sign reading Hands off our seeds"
          />
          <div>
            <h2 id="news-title">Kenyan farmers won the right to save and share their seeds</h2>
            <p>
              On 27 November 2025 the High Court struck down parts of the Seed and Plant Varieties Act that had made
              saving, sharing and exchanging indigenous seed a crime.
            </p>
            <Link className="sn-link" to={`/blog/${LEAD_SLUG}`}>
              Read about the ruling
            </Link>
          </div>
        </article>

        <div className="sn-news-more">
          <h3>More from the blog</h3>
          <ul>
            {rest.map((p) => (
              <li key={p.slug}>
                <Link to={`/blog/${p.slug}`}>
                  <span>{p.title}</span>
                  <time>{p.date}</time>
                </Link>
              </li>
            ))}
          </ul>
          <Link className="sn-link" to="/news-events">
            All news and events
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeNews;
