import React, { FC } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { NavUtils } from '@src/utils';
import useAuth from '@src/hooks/AuthContext';
import AppStack from './AppStack';
import AuthStack from './AuthStack';
import { Text, View } from 'react-native';

const Navigation: FC = () => {
  const { isAuthenticated, busy } = useAuth();

  return (
    <NavigationContainer ref={NavUtils.navigationRef}>
      {isAuthenticated ? busy ? <BusyView /> : <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default Navigation;

const BusyView: FC = () => {
  return (
    <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
      <Text>Fetching data from server Loading...</Text>
    </View>
  );
};
