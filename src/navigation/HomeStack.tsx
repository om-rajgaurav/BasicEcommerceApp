import { FC } from 'react';
import { navConst } from '@constants/navConstants';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Home, ProductDetails } from '@screens/index';

export type HomeNavigatorProps = {
  [navConst.HOME]: undefined;
  [navConst.PRODUCT_DETAILS]: { productId: string };
};

const Stack = createNativeStackNavigator<HomeNavigatorProps>();

const HomeStack: FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        gestureEnabled: true,
      }}
    >
      <Stack.Screen name={navConst.HOME}  component={Home} />
      <Stack.Screen
        name={navConst.PRODUCT_DETAILS}
        component={ProductDetails}
      />
    </Stack.Navigator>
  );
};

export default HomeStack;
