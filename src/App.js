import { useState } from "react";
import Logo from "./components/logo.js";
import Form from "./components/form.js";
import PackingList from "./components/packagelist.js";
import Stats from "./components/stats.js";

export default function App() {
  const [items, setItems] = useState([
    { id: 1, description: "charger", quantity: 1, packed: false },
  ]);
  const [sortBy, setSortBy] = useState("input");

  let sortedItems = [...items];

  if (sortBy === "description") {
    sortedItems.sort((a, b) => a.description.localeCompare(b.description));
  }
  if (sortBy === "packed") {
    sortedItems.sort((a, b) => Number(a.packed) - Number(b.packed));
  }

  function handleItems(item) {
    setItems((sortedItems) => [...sortedItems, item]);
  }

  function handleDeleteItems(id) {
    setItems((sortedItems) => sortedItems.filter((item) => item.id !== id));
  }

  function toggleItem(id) {
    setItems((sortedItems) =>
      sortedItems.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }

  function clearCart() {
    setItems([{ id: 1, description: "charger", quantity: 1, packed: false }]);
  }

  return (
    <div className="app">
      <Logo items={items} sort={setSortBy} clearCart={clearCart} />
      <Form onAddItems={handleItems} />
      <PackingList
        items={sortedItems}
        handleDeleteItems={handleDeleteItems}
        toggleItem={toggleItem}
      />
      <Stats items={sortedItems} />
    </div>
  );
}
