import { FC } from 'react';
import { navConst } from '@constants/navConstants';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Cart, Favorite, Profile } from '@src/screens';
import CustomTabBar from '@src/components/CustomTabBar';
import HomeStack from './HomeStack';
import { useCart } from '@src/hooks/CartProvider';

export type AppNavigatorProps = {
  [navConst.HOME_STACK]: undefined;
  [navConst.CART]: undefined;
  [navConst.FAVORITE]: undefined;
  [navConst.PROFILE]: undefined;
};

const Tab = createBottomTabNavigator();

const AppStack: FC = () => {
  const cartContext = useCart();
  const countAllItems = cartContext?.countAllItems();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
      tabBar={props => <CustomTabBar {...props} />}
    >
      <Tab.Screen
        name={navConst.HOME_STACK}
        options={{
          title: 'Home',
        }}
        component={HomeStack}
      />
      <Tab.Screen
        name={navConst.CART}
        options={{
          tabBarBadge: countAllItems,
        }}
        component={Cart}
      />
      <Tab.Screen name={navConst.FAVORITE} component={Favorite} />
      <Tab.Screen name={navConst.PROFILE} component={Profile} />
    </Tab.Navigator>
  );
};

export default AppStack;
