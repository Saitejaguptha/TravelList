export default function Stats({ items }) {
  if (items.length < 1)
    return (
      <p className="stats">
        {" "}
        Start adding some items to your packing list 🚀🚀
      </p>
    );
  const numItems = items.length;
  const numPacked = items.filter((item) => item.packed).length;
  const packedPercentage = Math.floor((numPacked / numItems) * 100);

  return (
    <div className="stats">
      {packedPercentage === 100
        ? `You got every thing ! ready to go✈️`
        : `You have ${numItems} items on your list and you already packed ${numPacked} (${packedPercentage}%)`}
    </div>
  );
}
