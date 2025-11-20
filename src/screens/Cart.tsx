import { ProductDetailsType, useCart } from '@src/hooks/CartProvider';
import { colors } from '@src/theme/colors';
import { helperUtils } from '@src/utils';
import React, { FC } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Cart: FC = () => {
  const { items = [], updateCart, countTotalPrice } = useCart();

  const formatPrice = helperUtils.formatPrice.format;

  const renderCartItem = ({
    item: { product, count = 0 },
  }: {
    item: { product: ProductDetailsType; count: number };
  }) => (
    <View style={styles.cartCard}>
      <View style={{ flexDirection: 'row' }}>
        <Image source={{ uri: product.poster }} style={styles.cartCardImage} />
        <View style={{ flex: 1 }}>
          <Text style={styles.cartCardTitle} numberOfLines={2}>
            {product.title}
          </Text>
          <View style={styles.priceRow}>
            <Text style={styles.mrpText}>{formatPrice(product.price.mrp)}</Text>
            <Text style={styles.saleText}>
              {formatPrice(product.price.sale)}
            </Text>
            <Text style={styles.countText}> x {count}</Text>
          </View>
          <Text style={styles.totalText}>
            Total: {formatPrice(product.price.sale * count)}
          </Text>
        </View>
      </View>
      {/* quantity controls */}
      <View style={styles.quantityRow}>
        <TouchableOpacity
          style={styles.qtyButton}
          onPress={() => updateCart(product, -1)}
          activeOpacity={0.7}
        >
          <Text style={styles.qtyButtonText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.qtyCount}>{count}</Text>
        <TouchableOpacity
          style={styles.qtyButton}
          onPress={() => updateCart(product, 1)}
          activeOpacity={0.7}
        >
          <Text style={styles.qtyButtonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>My Cart</Text>
      <FlatList
        data={items}
        renderItem={renderCartItem}
        keyExtractor={item => item.product.id.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Your cart is empty</Text>
          </View>
        }
      />
      <View style={styles.footer}>
        <Text style={styles.finalPriceText}>
          Total: {formatPrice(+countTotalPrice())}
        </Text>
        <TouchableOpacity style={styles.checkoutButton} activeOpacity={0.8}>
          <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Cart;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.grey50,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: 18,
    marginBottom: 8,
    marginLeft: 12,
    letterSpacing: 0.5,
  },
  cartCard: {
    marginVertical: 8,
    marginHorizontal: 4,
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOpacity: 0.07,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  cartCardImage: {
    width: 80,
    height: 80,
    marginRight: 18,
    borderRadius: 12,
    backgroundColor: colors.grey200,
    borderWidth: 1,
    borderColor: colors.grey200,
  },
  cartCardTitle: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 6,
    color: colors.textPrimary,
    letterSpacing: 0.2,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  mrpText: {
    fontSize: 14,
    color: colors.textDisabled,
    textDecorationLine: 'line-through',
    marginRight: 8,
  },
  saleText: {
    fontSize: 15,
    color: colors.accent,
    fontWeight: 'bold',
    marginRight: 8,
  },
  countText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  totalText: {
    fontSize: 15,
    color: colors.textPrimary,
    fontWeight: '500',
    marginBottom: 10,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    alignSelf: 'flex-end',
  },
  qtyButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.grey100,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.divider,
  },
  qtyButtonText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.accent,
  },
  qtyCount: {
    fontSize: 17,
    fontWeight: '600',
    marginHorizontal: 18,
    minWidth: 28,
    textAlign: 'center',
    color: colors.textPrimary,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.surface,
    padding: 20,
    borderTopWidth: 1,
    borderColor: colors.grey200,
    alignItems: 'center',
    elevation: 10,
    shadowColor: colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: -2 },
  },
  finalPriceText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 12,
  },
  checkoutButton: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 48,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 4,
    shadowColor: colors.primary,
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  checkoutButtonText: {
    color: colors.surface,
    fontSize: 17,
    fontWeight: 'bold',
    letterSpacing: 0.3,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    marginTop: 80,
  },
  emptyText: {
    fontSize: 18,
    color: colors.textDisabled,
    fontWeight: '500',
  },
  listContent: {
    paddingBottom: 120,
    paddingHorizontal: 8,
  },
});
