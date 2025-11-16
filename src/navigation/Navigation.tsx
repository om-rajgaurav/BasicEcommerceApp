import React, { FC } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SignIn, SignUp } from '@screens/index';
import { navConst } from '@constants/navConstants';
import { NavUtils } from '@src/utils';
const Stack = createNativeStackNavigator();


const Navigation: FC = () => {
  return (
    <NavigationContainer ref={NavUtils.navigationRef}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          gestureEnabled: true,
        }}
      >
        <Stack.Screen name={navConst.SIGN_IN} component={SignIn} />
        <Stack.Screen name={navConst.SIGN_UP} component={SignUp} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
