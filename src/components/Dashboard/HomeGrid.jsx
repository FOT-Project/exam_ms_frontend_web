export default function HomeGrid({ items, onSelect }) {
  return (
    <div className="home-grid">
      {items.map((i) => (
        <Card key={i.label} onClick={() => onSelect(i.label)}>
          <h3>{i.label}</h3>
        </Card>
      ))}
    </div>
  );
}
