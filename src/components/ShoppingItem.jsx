function ShoppingItem({ item, toggleBought, updateQuantity }) {
  return (
    <li>
      <input
        type="checkbox"
        checked={item.bought}
        onChange={() => toggleBought(item.id)}
      />

      {item.name}

      <input
        type="number"
        value={item.quantity}
        min="1"
        onChange={(e) =>
          updateQuantity(item.id, Number(e.target.value))
        }
      />
    </li>
  );
}

export default ShoppingItem;
