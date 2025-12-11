
import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, MenuItem, PriceVariant, Deal } from '../types';

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  addToCart: (item: MenuItem | Deal, variant?: PriceVariant) => void;
  removeFromCart: (cartId: string) => void;
  updateQuantity: (cartId: string, delta: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  // Load cart from local storage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cb_cart');
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to load cart", e);
      }
    }
  }, []);

  // Save cart to local storage
  useEffect(() => {
    localStorage.setItem('cb_cart', JSON.stringify(items));
  }, [items]);

  const addToCart = (item: MenuItem | Deal, variant?: PriceVariant) => {
    const price = variant ? variant.price : item.price || 0;
    const variantLabel = variant ? variant.label : undefined;
    
    setItems(prev => {
      // Check if same item with same variant exists
      const existing = prev.find(i => i.id === item.id && i.variantLabel === variantLabel);
      if (existing) {
        return prev.map(i => 
          (i.id === item.id && i.variantLabel === variantLabel)
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      
      return [...prev, {
        cartId: `${item.id}-${Date.now()}`,
        id: item.id,
        name: item.name,
        price,
        image: item.image,
        variantLabel,
        quantity: 1
      }];
    });
    setIsOpen(true);
  };

  const removeFromCart = (cartId: string) => {
    setItems(prev => prev.filter(item => item.cartId !== cartId));
  };

  const updateQuantity = (cartId: string, delta: number) => {
    setItems(prev => prev.map(item => {
      if (item.cartId === cartId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setItems([]);
    setIsOpen(false);
  };

  const cartTotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      items,
      isOpen,
      setIsOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
