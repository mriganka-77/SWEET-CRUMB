import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Cake } from "./cake-data";

interface CartItem extends Cake {
  quantity: number;
}

interface CartState {
  items: CartItem[];
  add: (cake: Cake) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  total: () => number;
  count: () => number;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (cake) =>
        set((s) => {
          const existing = s.items.find((i) => i.id === cake.id);
          if (existing)
            return { items: s.items.map((i) => (i.id === cake.id ? { ...i, quantity: i.quantity + 1 } : i)) };
          return { items: [...s.items, { ...cake, quantity: 1 }] };
        }),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      setQty: (id, qty) =>
        set((s) => ({
          items: qty <= 0 ? s.items.filter((i) => i.id !== id) : s.items.map((i) => (i.id === id ? { ...i, quantity: qty } : i)),
        })),
      clear: () => set({ items: [] }),
      total: () => get().items.reduce((s, i) => s + i.price * i.quantity, 0),
      count: () => get().items.reduce((s, i) => s + i.quantity, 0),
    }),
    { name: "cakeshop-cart" }
  )
);
