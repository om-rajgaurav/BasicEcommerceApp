import React, { createContext, FC, useContext, useState } from 'react';


export type ProductDetailsType = {
  id: number;
  title: string;
  description: string;
  category: string;
  poster: string;
  price: { mrp: number; sale: number };
  images: string[];
  bulletPoints: string[];
};

type cartItem = {
  product: ProductDetailsType;
  count: number;
};

interface ICartContext {
  items: cartItem[];
  updateCart(product: ProductDetailsType, qty: number): void;
  removeFromCart(product: ProductDetailsType): void;
  clearCart(): void;
  countAllItems(): number;
  countTotalPrice(): string;
}

interface Props {
  children: React.ReactNode;
}

const CartContext = createContext<ICartContext | null>(null);

const CartProvider: FC<Props> = ({ children }) => {
  const [cartItems, setCartItems] = useState<cartItem[]>([]);

  console.log('Cart Items:', cartItems);

  const updateCart = (product: ProductDetailsType, qty: number) => {
    let finalCart = [...cartItems];
    const index = finalCart.findIndex(item => item.product.id === product.id);
    if (index === -1) {
      finalCart.push({ product, count: qty });
    } else {
      if (finalCart[index]) {
        finalCart[index].count += qty;
      }
    }
    if (finalCart[index]?.count <= 0) {
      removeFromCart(product);
    } else {
      setCartItems(finalCart);
    }
  };

  const removeFromCart = (product: ProductDetailsType) => {
    setCartItems(prev => prev.filter(item => item.product.id !== product.id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const countAllItems = () => {
    return cartItems.reduce((sum, item) => sum + item?.count, 0);
  };

  const countTotalPrice = () => {
    const total = cartItems.reduce((sum, item) => {
      const price = item.product.price?.sale ?? 0;
      return sum + price * item.count;
    }, 0);
    return total.toFixed(2);
  };

  const value: ICartContext = {
    items: cartItems,
    updateCart,
    removeFromCart,
    clearCart,
    countAllItems,
    countTotalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartProvider;

const useCart = () => {
  const context = useContext(CartContext);
  if (context === null) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export { useCart };
