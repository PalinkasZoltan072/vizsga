import React, { createContext, useContext, useState, type ReactNode } from 'react';

// Egy elem a kosárban
interface CartItem {
  id: number;
  nev: string;
  ar: number;
  meret: number;
  mennyiseg: number;
  kep: string;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: number, meret: number) => void;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (newItem: CartItem) => {
    setCart((prev) => {
      // Megnézzük, benne van-e már ugyanez a cipő UGYANEBBEN a méretben
      const existingIdx = prev.findIndex(item => item.id === newItem.id && item.meret === newItem.meret);
      if (existingIdx > -1) {
        const updatedCart = [...prev];
        updatedCart[existingIdx].mennyiseg += newItem.mennyiseg;
        return updatedCart;
      }
      return [...prev, newItem];
    });
  };
  const removeFromCart = (id: number, meret: number) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.meret === meret)));
  };
  const cartCount = cart.reduce((sum, item) => sum + item.mennyiseg, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, cartCount, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};