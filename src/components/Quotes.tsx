interface Quote {
  text: string;
  name: string;
  detail: string;
}

const Quotes = ({ title, quotes }: { title: string; quotes: Quote[] }) => (
  <section className="sn-tint">
    <div className="sn-section sn-wrap">
      <h2>{title}</h2>
      <div className="sn-quotes">
        {quotes.map((q) => (
          <figure key={q.name}>
            <blockquote>“{q.text}”</blockquote>
            <figcaption>
              <strong>{q.name}</strong>
              {q.detail}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default Quotes;
