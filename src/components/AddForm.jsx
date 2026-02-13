import { useState } from "react";

function AddForm({ onAdd }) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!name || !quantity) {
      setError("Fyll inn vare og antall");
      return;
    }

    if (Number(quantity) <= 0) {
      setError("Antall må være større enn 0");
      return;
    }

    onAdd(name, Number(quantity));

    setName("");
    setQuantity("");
    setError("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>Vare</label>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Egg..."
      />

      <label>Antall</label>
      <input
        type="number"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />

      <button type="submit">Legg til vare</button>

      {error && <p>{error}</p>}
    </form>
  );
}

export default AddForm;
