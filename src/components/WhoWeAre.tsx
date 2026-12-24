const STATS = [
  { value: '121+', label: 'Community seed banks' },
  { value: '96.5K+', label: 'Farmers in the network' },
  { value: '188', label: 'Local crop varieties documented' },
  { value: '89', label: 'Lost crop varieties documented' },
  { value: '7K+', label: 'Kitchen gardens' },
];

const WhoWeAre = () => (
  <section className="sn-section sn-wrap" aria-labelledby="who-title">
    <div className="sn-who">
      <h2 id="who-title">Who we are</h2>
      <div>
        <p className="sn-lead">
          We conserve agrobiodiversity by strengthening communities’ seed systems, so farmers have better access to seed
          and more say over their food.
        </p>
        <p>
          Access to a wide variety of seeds makes farming more resilient and more sustainable. We give farmers the
          resources and knowledge to grow diverse crops, protect biodiversity and adapt to changing climate conditions.
        </p>
      </div>
    </div>

    <dl className="sn-stats">
      {STATS.map((s) => (
        <div key={s.label}>
          <dt>{s.label}</dt>
          <dd>{s.value}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default WhoWeAre;
