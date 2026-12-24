// A row of headline figures under a gold rule
const Facts = ({ items }: { items: [value: string, label: string][] }) => (
  <dl className="sn-stats">
    {items.map(([value, label]) => (
      <div key={label}>
        <dt>{label}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
);

export default Facts;
