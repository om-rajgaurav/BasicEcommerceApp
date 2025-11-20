import { createContext, FC, ReactNode, useContext, useState } from 'react';
import { ProductDetailsType } from './CartProvider';

interface FavContextProps {
  favoriteList: ProductDetailsType[];
  addFavorite: (product: ProductDetailsType) => void;
  removeFavorite: (productId: ProductDetailsType['id']) => void;
}

const favContext = createContext<FavContextProps>({
  favoriteList: [],
  addFavorite: () => {},
  removeFavorite: () => {},
});

export const FavContextProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [favoriteList, setFavoriteList] = useState<ProductDetailsType[]>([]);

  const addFavorite = (product: ProductDetailsType) => {
    setFavoriteList(prev => {
      const exists = prev.some(item => item.id === product.id);
      return exists ? prev.filter(item => item.id !== product.id) : [...prev, product];
    });
  };

  const removeFavorite = (productId: ProductDetailsType['id']) => {
    setFavoriteList(prev => prev.filter(item => item.id !== productId));
  };

  const value = { favoriteList, addFavorite, removeFavorite };

  return <favContext.Provider value={value}>{children}</favContext.Provider>;
};

export default favContext;

export const useFavContext = () => {
  const context = useContext(favContext);
  if (!context) throw new Error('useFavContext must be used within a FavContextProvider');
  return context;
};
