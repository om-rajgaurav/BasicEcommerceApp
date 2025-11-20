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
import { useCart } from '@src/hooks/CartProvider';
import { NavUtils } from '@src/utils';
import { navConst } from '@src/constants/navConstants';

const Favorite: FC = () => {
  const { favoriteList = [], removeFavorite } = useFavContext();
  const { updateCart } = useCart();

  const renderItem = useCallback(
    ({ item }: { item: any }) => (
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          NavUtils.replace(navConst.HOME_STACK, {
            screen: navConst.PRODUCT_DETAILS,
            params: {
              productId: String(item.id),
            },
          })
        }
      >
        <Image
          source={{
            uri: item.poster,
          }}
          style={styles.poster}
        />
        <View style={styles.cardBody}>
          <View style={{ flex: 1, gap: 5 }}>
            <Text style={styles.cardTitle} numberOfLines={2}>
              {item.title}
            </Text>
            <Text style={styles.cardMeta}>Price: ${item.price?.sale}</Text>
          </View>
          <View style={styles.actions}>
            <Pressable
              style={[styles.actionBtn, styles.secondaryBtn]}
              onPress={() => removeFavorite?.(item.id)}
            >
              <Text style={styles.actionLabel}>Remove</Text>
            </Pressable>
          </View>
        </View>
      </TouchableOpacity>
    ),
    [updateCart, removeFavorite],
  );

  const content = useMemo(
    () => (
      <FlatList
        data={favoriteList}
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
  container: { flex: 1, backgroundColor: '#fafafa' },
  listContent: { padding: 16 },
  emptyContent: { flexGrow: 1, justifyContent: 'center' },
  stateWrapper: { alignItems: 'center', padding: 24 },
  stateTitle: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
  stateText: { fontSize: 14, color: '#6b6b6b', textAlign: 'center' },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 3,
    gap: 16,
  },
  poster: {
    width: 96,
    height: 120,
    borderRadius: 10,
    backgroundColor: '#ededed',
  },
  cardBody: { flex: 1, gap: 8, justifyContent: 'space-between' },
  cardTitle: { fontSize: 16, fontWeight: '600', color: '#1f1f1f' },
  cardMeta: { fontSize: 14, color: '#007a5a' },
  actions: { flexDirection: 'row', gap: 12 },
  actionBtn: {
    flex: 1,
    paddingVertical: 10,
    marginHorizontal: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtn: { backgroundColor: '#1c7c54' },
  secondaryBtn: {
    borderWidth: 1,
    borderColor: '#d9d9d9',
    backgroundColor: '#fff',
  },
  actionLabel: { fontSize: 14, fontWeight: '600', color: '#1f1f1f' },
  primaryLabel: { color: '#fff' },
  separator: { height: 16 },
});
