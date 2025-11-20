import React from 'react';
import { colors } from '@src/theme/colors';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  poster: string;
  price: {
    mrp: number;
    sale: number;
  };
};

interface ProductCardProps {
  product: Product;
  onPress?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      <Image source={{ uri: product.poster }} style={styles.image} />

      <View style={styles.details}>
        <Text style={styles.category}>{product.category}</Text>

        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>

        <Text style={styles.description} numberOfLines={2}>
          {product.description}
        </Text>

        <View style={styles.priceRow}>
          <Text style={styles.salePrice}>₹{product.price.sale}</Text>
          <Text style={styles.mrp}>₹{product.price.mrp}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: 16,
    overflow: 'hidden',
    marginVertical: 10,
    elevation: 4,
  },
  image: {
    width: '100%',
    height: 260,
  },
  details: {
    padding: 16,
  },
  category: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 4,
    textTransform: 'capitalize',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 12,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  salePrice: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.error,
    marginRight: 10,
  },
  mrp: {
    fontSize: 15,
    color: colors.textDisabled,
    textDecorationLine: 'line-through',
  },
});

export default ProductCard;
