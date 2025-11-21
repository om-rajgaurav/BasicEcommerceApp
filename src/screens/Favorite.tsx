import React, { FC, useCallback, useMemo } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFavContext } from '@src/hooks/FavContext';
import { ProductDetailsType, useCart } from '@src/hooks/CartProvider';
import { NavUtils } from '@src/utils';
import { navConst } from '@src/constants/navConstants';

const Favorite: FC = () => {
  const { favoriteList = [], removeFavorite } = useFavContext();
  const { updateCart } = useCart();

  const renderItem = useCallback(
    ({ item }: { item: ProductDetailsType }) => (
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          NavUtils.navigate(navConst.HOME_STACK, {
            screen: navConst.PRODUCT_DETAILS,
            params: { productId: String(item.id) },
          })
        }
      >
        <Image
          source={{
            uri: item.poster,
          }}
          style={styles.poster}
        />
        <View style={{ flex: 1, gap: 2,paddingLeft:4 }}>
          <Text style={styles.cardTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.cardMeta}>Price: ${item.price?.sale}</Text>
        </View>
        <Pressable  style={styles.favoriteButton} onPress={() => removeFavorite?.(item.id)}>
          <Text style={{ fontSize: 18 }}>❤️</Text>
        </Pressable>
      </TouchableOpacity>
    ),
    [updateCart, removeFavorite],
  );

  const content = useMemo(
    () => (
      <FlatList
        data={favoriteList}
        numColumns={2}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={[
          styles.listContent,
          favoriteList.length === 0 && styles.emptyContent,
        ]}
        ListEmptyComponent={
          <View style={styles.stateWrapper}>
            <Text style={styles.stateTitle}>No favorites yet</Text>
            <Text style={styles.stateText}>
              Tap the heart icon on a product to save it here.
            </Text>
          </View>
        }
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator={false}
      />
    ),
    [favoriteList, renderItem],
  );

  return <SafeAreaView style={styles.container}>{content}</SafeAreaView>;
};

export default Favorite;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#e9e7e7' },
  listContent: { padding: 16 },
  emptyContent: { flexGrow: 1, justifyContent: 'center' },
  stateWrapper: { alignItems: 'center', padding: 24 },
  stateTitle: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
  stateText: { fontSize: 14, color: '#6b6b6b', textAlign: 'center' },

  card: {
    flex: 1,
    borderRadius: 8,
    marginBottom: 16,
    marginHorizontal: 8,
    gap: 8,
    elevation: 2,
    position: 'relative',
  },
  poster: { width: '100%', height: 150, borderRadius: 8, resizeMode: 'cover' },
  cardTitle: { fontSize: 16, fontWeight: '500' },
  cardMeta: { fontSize: 14, color: '#333' },
  separator: { height: 5 },
  favoriteButton: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    borderRadius: 8,
    padding: 4,
  },
});
