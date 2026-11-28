'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import api from '@/lib/api';
import { Cart } from '@/types';
import { useAuth } from './AuthContext';

interface CartContextType {
  cart: Cart | null;
  refreshCart: () => Promise<void>;
  addToCart: (productId: string, quantity: number, variantId?: string) => Promise<void>;
  updateItem: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [cart, setCart] = useState<Cart | null>(null);

  const refreshCart = async () => {
    if (!user) return setCart(null);
    const res = await api.get('/cart');
    setCart(res.data);
  };

  useEffect(() => {
    refreshCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const addToCart = async (productId: string, quantity: number, variantId?: string) => {
    await api.post('/cart/items', { productId, quantity, variantId });
    await refreshCart();
  };

  const updateItem = async (itemId: string, quantity: number) => {
    await api.patch(`/cart/items/Rs{itemId}`, { quantity });
    await refreshCart();
  };

  const removeItem = async (itemId: string) => {
    await api.delete(`/cart/items/Rs{itemId}`);
    await refreshCart();
  };

  return (
    <CartContext.Provider value={{ cart, refreshCart, addToCart, updateItem, removeItem }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
