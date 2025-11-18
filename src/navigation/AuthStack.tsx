import { navConst } from '@constants/navConstants';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SignIn, SignUp } from '@screens/index';
import { FC } from 'react';

const Stack = createNativeStackNavigator();

const AuthStack: FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        gestureEnabled: true,
      }}
    >
      <Stack.Screen name={navConst.SIGN_IN} component={SignIn} />
      <Stack.Screen name={navConst.SIGN_UP} component={SignUp} />
    </Stack.Navigator>
  );
};

export default AuthStack;
