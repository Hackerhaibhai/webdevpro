'use client';

import { create } from 'zustand';

interface CartItem {
  productId: string;
  vendorId: string;
  name: string;
  price: number;
  qty: number;
}

interface CartState {
  cart: CartItem[];
  wishlist: string[];
  add: (item: Omit<CartItem, 'qty'>) => void;
  remove: (productId: string) => void;
  updateQty: (productId: string, qty: number) => void;
  toggleWishlist: (productId: string) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  cart: [],
  wishlist: [],
  add: (item) =>
    set((state) => {
      const existing = state.cart.find((x) => x.productId === item.productId);
      if (existing) {
        return { cart: state.cart.map((x) => (x.productId === item.productId ? { ...x, qty: x.qty + 1 } : x)) };
      }
      return { cart: [...state.cart, { ...item, qty: 1 }] };
    }),
  remove: (productId) => set((state) => ({ cart: state.cart.filter((x) => x.productId !== productId) })),
  updateQty: (productId, qty) =>
    set((state) => ({ cart: state.cart.map((x) => (x.productId === productId ? { ...x, qty: Math.max(1, qty) } : x)) })),
  toggleWishlist: (productId) =>
    set((state) => ({
      wishlist: state.wishlist.includes(productId)
        ? state.wishlist.filter((id) => id !== productId)
        : [...state.wishlist, productId],
    })),
  clear: () => set({ cart: [] }),
}));
