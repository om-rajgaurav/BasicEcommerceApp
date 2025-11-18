import React from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

const showIcon = (label: string) => {
  return label === 'home'
    ? '🏠'
    : label === 'cart'
    ? '🛒'
    : label === 'favorite'
    ? '❤️'
    : label === 'profile'
    ? '👤'
    : '❓';
};

const CustomTabBar: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = options.tabBarLabel ?? options.title ?? route.name;
        const isFocused = state.index === index;

        return (
          <TouchableOpacity
            key={route.key}
            onPress={() => navigation.navigate(route.name as never)}
            style={styles.btn}
          >
            <Text
              style={[styles.btnText, { color: isFocused ? 'blue' : 'gray' }]}
            >
              {showIcon(label as string)}
              {}
            </Text>
            <Text style={{ color: isFocused ? 'blue' : 'gray' }}>
              {String(label)}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default CustomTabBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 80,
    backgroundColor: '#e2dede',
    elevation: 5,
    paddingBottom: 10,
  },
  btn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    fontSize: 20,
  },
});
