import React, { FC } from 'react';
import {
  FlatList,
  ListRenderItem,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

interface Props<T> {
  data: T[];
  renderItem: ListRenderItem<T>;
}

const CategoriesList = <T extends unknown>(props: Props<T>) => {
  return (
    <View style={styles.container}>
      <FlatList
        data={props.data}
        keyExtractor={(_, index) => index.toString()}
        renderItem={props.renderItem}
        contentContainerStyle={{ gap: 10 }}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

export default CategoriesList;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
    paddingBottom: 10,
  },
});
