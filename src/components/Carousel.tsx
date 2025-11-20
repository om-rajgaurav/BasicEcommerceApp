import React, { FC } from 'react';
import { colors } from '@src/theme/colors';
import {
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

interface Props {
  index: number;
  products: string[];
  showDots?: boolean;
  showSmallImages?: boolean;
  onSmallImagePress?: (index: number) => void;
  sliderRef: React.RefObject<FlatList<string> | null>;
  renderCarousel: ({ item }: { item: string }) => React.ReactElement;
  viewConfig: React.RefObject<{ viewAreaCoveragePercentThreshold: number }>;
  onViewRef: React.RefObject<
    (info: { viewableItems: any[]; changed: any[] }) => void
  >;
}

const Carousel: FC<Props> = ({
  sliderRef,
  products,
  renderCarousel,
  viewConfig,
  onViewRef,
  index,
  showDots = false,
  showSmallImages = false,
  onSmallImagePress = () => {},
}) => {
  return (
    <>
      <FlatList
        ref={sliderRef}
        data={products}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, i) => i.toString()}
        renderItem={renderCarousel}
        viewabilityConfig={viewConfig.current}
        onViewableItemsChanged={onViewRef.current}
      />

      {/* DOTS */}
      {showDots && (
        <View style={styles.dotsContainer}>
          {products.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, index === i && styles.dotActive]}
            />
          ))}
        </View>
      )}

      
      {/* SMALL IMAGES */}
      {showSmallImages && (
        <View style={styles.smallImageContainer}>
          {products.map((img, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => onSmallImagePress(i)}
              activeOpacity={0.7}
            >
              <Image
                source={{ uri: img }}
                style={[
                  styles.smallImage,
                  {
                    borderWidth: index === i ? 1 : 0,
                    transform: [{ scale: index === i ? 1.2 : 1 }],
                  },
                ]}
              />
            </TouchableOpacity>
          ))}
        </View>
      )}
    </>
  );
};

export default Carousel;

const styles = StyleSheet.create({
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 10,
    backgroundColor: colors.grey600,
    marginHorizontal: 4,
  },
  dotActive: {
    backgroundColor: colors.grey800,
    width: 10,
    height: 10,
  },
  smallImageContainer: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
    borderColor: colors.grey700,
  },
  smallImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
});
