import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

const readCart = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
};

export function CartProvider({ children }) {
  const { user } = useAuth();
  const key = `cart:${user ? user.email : "guest"}`;
  const [items, setItems] = useState(() => readCart(key));

  // Each logged-in user gets their own saved cart.
  useEffect(() => {
    setItems(readCart(key));
  }, [key]);

  const save = (next) => {
    setItems(next);
    localStorage.setItem(key, JSON.stringify(next));
  };

  const increment = (id) =>
    save(items.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)));

  // Quantity going to 0 removes the item.
  const decrement = (id) =>
    save(items.map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i)).filter((i) => i.qty > 0));

  const addToCart = (p) => {
    if (items.some((i) => i.id === p.id)) return increment(p.id);
    save([...items, { id: p.id, title: p.title, price: p.price, thumbnail: p.thumbnail, qty: 1 }]);
  };

  const removeItem = (id) => save(items.filter((i) => i.id !== id));
  const clearCart = () => save([]);

  const count = items.reduce((n, i) => n + i.qty, 0);
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <CartContext.Provider
      value={{ items, count, total, addToCart, increment, decrement, removeItem, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
