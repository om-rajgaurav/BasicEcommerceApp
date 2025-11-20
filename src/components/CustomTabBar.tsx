import React from 'react';
import { colors } from '@src/theme/colors';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { navConst } from '@src/constants/navConstants';

const showIcon = (label: string) => {
  return label === navConst.HOME
    ? '🏠'
    : label === navConst.CART
    ? '🛒'
    : label === navConst.FAVORITE
    ? '❤️'
    : label === navConst.PROFILE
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

        // support badge passed via options.tabBarBadge or route.params.badge
        const badge =
          options.tabBarBadge ??
          // @ts-ignore - route.params may vary
          (route.params ? (route.params as any).badge : undefined);

        const hasBadge =
          badge !== undefined &&
          badge !== null &&
          !(typeof badge === 'number' && badge <= 0);

        const badgeText =
          typeof badge === 'number'
            ? badge > 99
              ? '99+'
              : String(badge)
            : String(badge);

        return (
          <TouchableOpacity
            key={route.key}
            onPress={() => navigation.navigate(route.name as never)}
            style={styles.btn}
            activeOpacity={0.7}
          >
            <View
              style={[
                styles.iconWrap,
                isFocused && styles.iconWrapActive,
              ]}
            >
              <Text
                style={[
                  styles.btnText,
                  { color: isFocused ? colors.primaryDark : colors.textSecondary },
                ]}
              >
                {showIcon(String(label))}
              </Text>

              {hasBadge && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{badgeText}</Text>
                </View>
              )}

              <Text
                style={{ fontSize: 12, marginTop: 4, fontWeight: '600', color: isFocused ? colors.primaryDark : colors.textSecondary }}
              >{String(label)}</Text>
            </View>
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
    height: 70,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderColor: colors.divider,
    elevation: 6,
    paddingHorizontal: 8,
    paddingBottom: 6,
    shadowColor: colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: -2 },
  },
  btn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
  },
  iconWrapActive: {
    backgroundColor: colors.primaryLight,
  },
  btnText: {
    fontSize: 22,
    color: colors.textSecondary,
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 6,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.secondaryDark,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: colors.surface,
    fontSize: 10,
    fontWeight: '600',
  },
});
