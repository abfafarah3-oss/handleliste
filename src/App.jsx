/*
AI-bruk:
ChatGPT brukt som veiledning for React, state, props og struktur.

Chatlogg:
https://chatgpt.com/c/698ef01f-c1f8-8397-8ceb-e1728a8b997d
*/

import { useState } from "react";
import AddForm from "./components/AddForm";
import ShoppingList from "./components/ShoppingList";

function App() {
  const [items, setItems] = useState([
    { id: 1, name: "Melk", quantity: 2, bought: false },
    { id: 2, name: "Egg", quantity: 1, bought: true },
  ]);

  function addItem(name, quantity) {
    const newItem = {
      id: Date.now(),
      name,
      quantity,
      bought: false,
    };

    setItems((prev) => [newItem, ...prev]); // ny vare øverst
  }

  function toggleBought(id) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, bought: !item.bought } : item
      )
    );
  }

  function updateQuantity(id, quantity) {
    if (quantity <= 0 || Number.isNaN(quantity)) return;

    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  }

  return (
    <main>
      <h1>Handleliste</h1>
      <AddForm onAdd={addItem} />
      <ShoppingList
        items={items}
        toggleBought={toggleBought}
        updateQuantity={updateQuantity}
      />
    </main>
  );
}

export default App;
