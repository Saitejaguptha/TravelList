export default function PackingList({ items, handleDeleteItems, toggleItem }) {
  return (
    <div className="list">
      <ul>
        {items.map((item) => (
          <Items
            item={item}
            key={item.id}
            handleDeleteItems={handleDeleteItems}
            toggleItem={toggleItem}
          />
        ))}
      </ul>
    </div>
  );
}

function Items({ item, handleDeleteItems, toggleItem }) {
  return (
    <li>
      <input
        type="checkbox"
        value={item.packed}
        onChange={() => toggleItem(item.id)}
      />
      <span style={item.packed ? { textDecoration: "line-through" } : {}}>
        {item.quantity} {item.description}
      </span>
      <button onClick={() => handleDeleteItems(item.id)}>❌</button>
    </li>
  );
}
