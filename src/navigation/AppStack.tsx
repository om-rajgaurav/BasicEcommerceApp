import { FC } from 'react';
import { navConst } from '@constants/navConstants';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Cart, Favorite, Home, Profile } from '@src/screens';
import CustomTabBar from '@src/components/CustomTabBar';

const Tab = createBottomTabNavigator();

const AppStack: FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
      tabBar={props => <CustomTabBar {...props} />}

    >
      <Tab.Screen name={navConst.HOME} component={Home} />
      <Tab.Screen name={navConst.CART} component={Cart} />
      <Tab.Screen name={navConst.FAV} component={Favorite} />
      <Tab.Screen name={navConst.PROFILE} component={Profile} />
    </Tab.Navigator>
  );
};

export default AppStack;
