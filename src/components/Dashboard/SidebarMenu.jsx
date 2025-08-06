export default function SidebarMenu({ items, onSelect, selected }) {
  return (
    <nav className="sidebar-menu">
      {items.map((item, idx) => (
        <button
          key={item.label}
          className={selected === item.label ? "active" : ""}
          onClick={() => onSelect(item.label)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}
