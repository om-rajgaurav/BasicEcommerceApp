import React, { FC, useEffect, useRef, useState } from 'react';
import { colors } from '@src/theme/colors';
import {
  StyleSheet,
  Text,
  View,
  Image,
  FlatList,
  Dimensions,
  ScrollView,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import client from '@src/services/client';
import Carousel from '@src/components/Carousel';
import CustomButton from '@src/components/CustomButton';
import type { RouteProp } from '@react-navigation/native';
import type { HomeNavigatorProps } from '@src/navigation/HomeStack';
import { ProductDetailsType, useCart } from '@src/hooks/CartProvider';
import { useFavContext } from '@src/hooks/FavContext';

const { width } = Dimensions.get('window');
type ProductDetailsRouteProp = RouteProp<HomeNavigatorProps, 'ProductDetails'>;

const renderCarousel = ({ item }: { item: string }) => (
  <Image source={{ uri: item }} style={styles.image} resizeMode="cover" />
);

const productDetails = (product: ProductDetailsType) => (
  <>
    <Text style={styles.title}>{product.title}</Text>
    <View style={styles.categoryChip}>
      <Text style={styles.categoryText}>{product.category}</Text>
    </View>
    <View style={styles.priceBox}>
      <Text style={styles.salePrice}>₹{product.price.sale}</Text>
      <Text style={styles.mrp}>₹{product.price.mrp}</Text>
    </View>
    <Text style={styles.sectionTitle}>Description</Text>
    <Text style={styles.description}>{product.description}</Text>
    <View style={{ marginTop: 20 }}>
      <Text style={styles.sectionTitle}>Key Features</Text>
      {product.bulletPoints?.map((bp, i) => (
        <View key={i} style={styles.bulletRow}>
          <Text style={styles.bulletDot}>◉</Text>
          <Text style={styles.bulletText}>{bp}</Text>
        </View>
      ))}
    </View>
  </>
);

const ProductDetails: FC = () => {
  const { params } = useRoute<ProductDetailsRouteProp>();
  const cartContext = useCart();
  const favContext = useFavContext();
  
  const sliderRef = useRef<FlatList<string>>(null);
  const [product, setProduct] = useState<ProductDetailsType>();
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 });
  const onViewRef = useRef(({ viewableItems }: any) => {
    if (viewableItems.length) setIndex(viewableItems[0].index || 0);
  });

  useEffect(() => {
    (async () => {
      try {
        const { data } = await client.get<{
          product: ProductDetailsType | null;
        }>(`/product/detail/${params?.productId}`);
        if (data.product) setProduct(data.product);
      } catch (e) {
        console.error('Error fetching product details:', e);
      }
      setLoading(false);
    })();
  }, []);

  if (loading || !product)
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color={colors.grey600} />
      </View>
    );

  const products = [product.poster, ...(product.images || [])];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Carousel
          sliderRef={sliderRef}
          products={products}
          renderCarousel={renderCarousel}
          viewConfig={viewConfig}
          onViewRef={onViewRef}
          index={index}
          showDots
          showSmallImages
          onSmallImagePress={i => {
            setIndex(i);
            sliderRef.current?.scrollToIndex({ index: i, animated: true });
          }}
        />

        {/* show product details */}
        {productDetails(product)}

        {/* cart functionality btns */}
        <View style={styles.footer}>
          <CustomButton
            title="Buy Now"
            onPress={() => {}}
            buttonStyle={styles.buyBtn}
            titleStyle={styles.buyText}
          />
          <View style={styles.iconGroup}>
            {['🛒', '❤️'].map((icon, i) => (
              <Pressable
                key={icon}
                style={({ pressed }) => {
                  return [styles.iconBtn, { opacity: pressed ? 0.6 : 1 }];
                }}
                onPress={() => {
                  if (icon === '🛒') {
                    cartContext?.updateCart(product, 1);
                  } else {
                    favContext.addFavorite(product)
                  }
                }}
              >
                <Text style={styles.iconText}>{icon}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProductDetails;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.grey200 },
  content: { paddingHorizontal: 16, paddingBottom: 24 },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  image: {
    width: width - 32,
    height: width * 1,
    backgroundColor: colors.grey50,
    borderRadius: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 20,
  },
  categoryChip: {
    backgroundColor: colors.grey200,
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    marginTop: 6,
  },
  categoryText: { fontSize: 12, color: colors.textSecondary },
  priceBox: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  salePrice: { fontSize: 28, fontWeight: '800', color: colors.error },
  mrp: {
    marginLeft: 12,
    fontSize: 18,
    color: colors.textDisabled,
    textDecorationLine: 'line-through',
  },
  bulletRow: { flexDirection: 'row', marginVertical: 6, paddingLeft: 10 },
  bulletDot: {
    color: colors.grey700,
    fontSize: 16,
    marginRight: 8,
    marginTop: 3,
  },
  bulletText: {
    flex: 1,
    fontSize: 15,
    color: colors.textPrimary,
    lineHeight: 22,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 22,
    marginBottom: 6,
    color: colors.textPrimary,
  },
  description: { fontSize: 15, color: colors.grey700, lineHeight: 22 },
  footer: { flexDirection: 'row', alignItems: 'center', marginTop: 20 },
  iconGroup: { flexDirection: 'row', marginLeft: 12 },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    marginRight: 8,
    borderWidth: 1,
    borderColor: colors.grey200,
  },
  iconText: { fontSize: 20, lineHeight: 20 },
  buyBtn: {
    flex: 1,
    backgroundColor: colors.secondaryDark,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  buyText: { fontSize: 16, fontWeight: '700', color: colors.surface },
});
