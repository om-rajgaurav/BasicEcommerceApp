import React, { FC, useEffect, useState } from 'react';
import { colors } from '@src/theme/colors';
import { FlatList, StyleSheet, Text, View } from 'react-native';

//local imports
import client from '@src/services/client';
import ProductCard from '@src/components/ProductCard';
import { SafeAreaView } from 'react-native-safe-area-context';
import CategoryBtn from '@src/components/CategoryBtn';
import CategoriesList from '@src/components/CategoriesList';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { HomeNavigatorProps } from '@src/navigation/HomeStack';
import { navConst } from '@src/constants/navConstants';

type Products = {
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

const Home: FC = () => {
  const navigation = useNavigation<NavigationProp<HomeNavigatorProps>>();
  const [products, setProducts] = useState<Products[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState('All');

  const fetchProducts = async () => {
    try {
      const { data } = await client.get<{ products: Products[] }>(
        'product/products',
      );
      setProducts(data.products);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const fetchCategories = async () => {
    try {
      const { data } = await client.get<{ categories: string[] }>(
        'product/categories',
      );
      setCategories(['All', ...data.categories]);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const handleCategoryChange = async (category: string) => {
    setSelectedCategories(category);
    if (category === 'All') {
      category = '';
    }
    try {
      const { data } = await client.get<{ products: Products[] }>(
        'product/products/' + category,
      );
      setProducts(data.products);
    } catch (error) {
      console.error('Error fetching products by category:', error);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const renderCard = ({ item }: { item: Products }) => (
    <ProductCard
      product={item}
      onPress={() =>
        navigation.navigate(navConst.PRODUCT_DETAILS, {
          productId: String(item.id),
        })
      }
    />
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* show all categories */}
      <CategoriesList
        data={categories}
        renderItem={({ item }) => (
          <CategoryBtn
            label={item}
            onPress={() => handleCategoryChange(item)}
            active={selectedCategories === item}
          />
        )}
      />

      {/* show all products */}
      <FlatList
        contentContainerStyle={{ paddingHorizontal: 12 }}
        data={products}
        keyExtractor={i => String(i.id)}
        renderItem={renderCard}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View
            style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
          >
            <Text style={{ fontSize: 24 }}>No Item to show</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.grey100,
  },
  separator: {
    height: 4,
    width: '40%',
    backgroundColor: colors.grey200,
    marginHorizontal: 'auto',
    marginBottom: 5,
  },
});
