import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import SEO from '../components/SEO';
import { blogPosts } from '../data/blogData';
import '../styles/page.css';

// Turns the plain text in blogData into headings, numbered lists and paragraphs
const Block = ({ text }: { text: string }) => {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  const numbered = lines.filter((l) => /^\d+\.\s/.test(l));
  if (numbered.length > 1) {
    const intro = lines.filter((l) => !/^\d+\.\s/.test(l)).join(' ');
    return (
      <>
        {intro && <p>{intro}</p>}
        <ol>
          {numbered.map((l) => (
            <li key={l}>{l.replace(/^\d+\.\s*/, '')}</li>
          ))}
        </ol>
      </>
    );
  }
  const line = lines.join(' ');
  if (line.length < 80 && !/[.!?”"’:]$/.test(line)) return <h2>{line}</h2>;
  return <p>{line}</p>;
};

const BlogDetail = () => {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);
  const [copied, setCopied] = useState(false);

  if (!post) {
    return (
      <div className="sn sn-wrap sn-section sn-page-wait">
        <h1>Article not found</h1>
        <p style={{ margin: '1rem 0 2rem' }}>This article may have been moved or removed.</p>
        <Link className="sn-btn sn-btn-dark" to="/blog">
          See all articles
        </Link>
      </div>
    );
  }

  const pageUrl = `https://seedsaverskenya.org/blog/${post.slug}`;
  const url = encodeURIComponent(pageUrl);
  const title = encodeURIComponent(post.title);
  const more = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt('Copy this link', pageUrl);
    }
  };

  return (
    <div className="sn">
      <SEO title={`${post.title} | Seed Savers Network Kenya`} description={post.excerpt} url={pageUrl} image="https://seedsaverskenya.org/og-image.jpg" keywords={post.tags} />

      <article className="sn-wrap">
        <header className="sn-article-head">
          <Link className="sn-link" to="/blog">
            Seed Knowledge Hub
          </Link>
          <h1>{post.title}</h1>
          <p className="sn-date">{[post.author, post.date, post.readTime].filter(Boolean).join(', ')}</p>
        </header>

        <figure className="sn-article-photo">
          <img src={post.image} alt="" fetchPriority="high" />
          {post.imageCaption && <figcaption className="sn-date">{post.imageCaption}</figcaption>}
        </figure>

        <div className="sn-article">
          {post.content
            .trim()
            .split(/\n\s*\n/)
            .map((text, i) => (
              <Block key={i} text={text} />
            ))}

          {post.ctas && (
            <div className="sn-actions" style={{ marginTop: '2rem' }}>
              {post.ctas.map((c) => (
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
          )}

          <footer className="sn-article-end">
            <strong>Share this article</strong>
            <div className="sn-share">
              <a className="sn-link" href={`https://wa.me/?text=${title}%20${url}`} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              <a className="sn-link" href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
              <a className="sn-link" href={`https://twitter.com/intent/tweet?url=${url}&text=${title}`} target="_blank" rel="noopener noreferrer">
                X
              </a>
              <a className="sn-link" href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <button type="button" className="sn-link" onClick={copyLink}>
                {copied ? 'Copied' : 'Copy link'}
              </button>
            </div>
          </footer>
        </div>
      </article>

      <section className="sn-tint" aria-labelledby="more-title" style={{ marginTop: 'clamp(4rem, 8vw, 7rem)' }}>
        <div className="sn-section sn-wrap">
          <h2 id="more-title" style={{ marginBottom: '2.5rem' }}>
            Keep reading
          </h2>
          <div className="sn-posts">
            {more.map((p) => (
              <Link key={p.id} to={`/blog/${p.slug}`}>
                <img src={p.image} alt="" width="600" height="400" loading="lazy" />
                <h3>{p.title}</h3>
                <p className="sn-date">{p.date}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogDetail;
