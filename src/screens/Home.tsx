import React, { FC, useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';


//local imports
import client from '@src/services/client';
import ProductCard from '@src/components/Card';
import { SafeAreaView } from 'react-native-safe-area-context';
import CategoryBtn from '@src/components/CategoryBtn';
import CategoriesList from '@src/components/CategoriesList';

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
  const [products, setProducts] = useState<Products[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState('All');

  const fetchProducts = async () => {
    try {
      const { data } = await client.get<{ products: products[] }>(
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
      const { data } = await client.get<{ products: products[] }>(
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
      onPress={p => console.log('open', p.id)}
      onAddToCart={p => console.log('add to cart', p.id)}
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
    backgroundColor: '#aba9a9',
  },
  separator: {
    height: 4,
    width: '40%',
    backgroundColor: '#f0f0f0',
    marginHorizontal: 'auto',
    marginBottom: 5,
  },
});
