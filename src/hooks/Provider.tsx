import CartProvider from './CartProvider';
import { AuthProvider } from './AuthContext';
import { FavContextProvider } from './FavContext';

const Provider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <AuthProvider>
      <FavContextProvider>
        <CartProvider>{children}</CartProvider>
      </FavContextProvider>
    </AuthProvider>
  );
};

export default Provider;
