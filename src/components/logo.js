export default function Logo({ items, sort, clearCart }) {
  return (
    <div className="list-header">
      <div className="list-controls">
        <h1> 🌴 TRAVEL LIST 👜 </h1>
        <select className="sort-select" onChange={(e) => sort(e.target.value)}>
          <option value="input">Sort By Item Added list</option>
          <option value="description">Sort By Item description list </option>
          <option value="packed">Sort By Item Packed list</option>
        </select>
        <button onClick={clearCart}>Clear items list</button>
      </div>
    </div>
  );
}
