import { useState, useRef } from "react";

export default function ShoppingList() {
  const [items, setItems] = useState<string[]>([]);
  const itemInput = useRef<HTMLInputElement>(null);

  const addItem = () => {
    const input = itemInput.current;
    if (!input) return;

    const text = input.value.trim();
    if (!text) return;

    setItems((prev) => [...prev, text]);
    input.value = "";
  };

  const removeItem = (itemToRemove: string) => {
    setItems((currentItems) => {
      const remainingItems = currentItems.filter(
        (item) => item !== itemToRemove,
      );
      return remainingItems;
    });
  };
  return (
    <>
      <input type="text" ref={itemInput} placeholder="add item" />
      <button onClick={addItem}>Add Item</button>
      <ul>
        {items?.map((item, idx) => (
          <li key={idx}>
            {item} <button onClick={() => removeItem(item)}>🗑️</button>
          </li>
        ))}
      </ul>
    </>
  );
}
