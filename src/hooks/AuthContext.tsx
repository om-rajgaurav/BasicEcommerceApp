import client from '@src/services/client';
import { storage } from '@src/utils';
import { createContext, useContext, useEffect, useState } from 'react';

type profile = {
  id: string;
  name: string;
  email: string;
  image?: string;
};

interface defaultValueProps {
  isAuthenticated: boolean;
  profile: profile | null;
  busy: boolean;
  setIsAuthenticated?: (value: boolean) => void;
  setBusy?: (value: boolean) => void;
  updateProfile?: (profile: profile) => void;
}

const AuthContext = createContext<defaultValueProps>({
  isAuthenticated: false,
  profile: null,
  busy: true,
  setIsAuthenticated() {},
  setBusy() {},
  updateProfile() {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [profile, setProfile] = useState<defaultValueProps['profile']>(null);
  const [busy, setBusy] = useState(true);

  console.log('profile', profile);

  let timeoutHandle: ReturnType<typeof setTimeout> | null = null;

  const checkDataIsStored = async () => {
    try {
      const authToken = await storage.getItem('auth_token');
      if (authToken) {
        const response = await client.get('auth/is-auth', {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        });
        if (response.status === 200) {
          setIsAuthenticated(true);
          setProfile(response.data?.profile);
          if (timeoutHandle) clearTimeout(timeoutHandle);
          timeoutHandle = setTimeout(() => {
            setBusy(false);
          }, 1500);
        }
      }
    } catch (error) {
      console.log('Error checking auth status:', error);
    }
  };

  useEffect(() => {
    checkDataIsStored();
    return () => {
      if (timeoutHandle) {
        clearTimeout(timeoutHandle);
      }
    };
  }, []);

  const updateProfile = (profile: profile) => {
    setProfile(profile);
  };

  const value = {
    busy,
    setBusy,
    profile,
    updateProfile,
    isAuthenticated,
    setIsAuthenticated,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

const useAuth = () => {
  const authContext = useContext(AuthContext);
  if (!authContext) {
    throw new Error('useAuth must be used within an AuthContextProvider');
  }
  return authContext;
};

export default useAuth;
