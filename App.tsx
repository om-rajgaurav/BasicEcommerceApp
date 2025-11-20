import React, { FC } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Navigation from '@navigation/Navigation';
import Provider from '@src/hooks/Provider';

const App: FC = () => {
  return (
    <SafeAreaProvider>
      <Provider>
        <Navigation />
      </Provider>
    </SafeAreaProvider>
  );
};

export default App;
