import { useState } from 'react';
import { SEED_BANKS } from '../data/seedBanks';

const SeedBankNetwork = () => {
  const [county, setCounty] = useState('Nakuru');
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const shown = q
    ? SEED_BANKS.map((c) => ({
        ...c,
        banks: c.name.toLowerCase().includes(q) ? c.banks : c.banks.filter((b) => b.toLowerCase().includes(q)),
      })).filter((c) => c.banks.length > 0)
    : SEED_BANKS.filter((c) => c.name === county);
  const total = shown.reduce((n, c) => n + c.banks.length, 0);

  return (
    <section id="csbp-network" className="sn-tint" aria-labelledby="network-title">
      <div className="sn-section sn-wrap">
        <div className="sn-finder-head">
          <h2 id="network-title">Find a seed bank</h2>
          <label>
            Search by name or county
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="e.g. Kikopey" />
          </label>
        </div>

        <div className="sn-finder">
          <ul className="sn-counties">
            {SEED_BANKS.map((c) => (
              <li key={c.name}>
                <button
                  type="button"
                  aria-pressed={!q && c.name === county}
                  onClick={() => {
                    setCounty(c.name);
                    setQuery('');
                  }}
                >
                  {c.name}
                  <span>{c.banks.length}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="sn-banks">
            <p className="sn-banks-count" role="status">
              {q && total === 0 && `Nothing matches “${query}”. Try a county name.`}
              {q && total > 0 && `${total} ${total === 1 ? 'match' : 'matches'}`}
            </p>
            {shown.map((c) => (
              <div key={c.name}>
                <h3>{c.name === 'Other' ? 'Other locations' : `${c.name} County`}</h3>
                <ul>
                  {c.banks.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="sn-map">
        <iframe
          src="https://www.google.com/maps/d/u/0/embed?mid=1opDBI-BQlTTirgnvYyXccPmsuEpw85k&z=7"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          title="Map of community seed banks across Kenya"
        />
      </div>
    </section>
  );
};

export default SeedBankNetwork;
