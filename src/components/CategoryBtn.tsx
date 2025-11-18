import React, { FC } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

interface Props {
  label?: string;
  onPress?(): void;
  active?: boolean;
}

const CategoryBtn: FC<Props> = ({ label, onPress, active }) => {
  return (
    <Pressable
      style={[styles.container, active && styles.activeStyle]}
      onPress={onPress}
    >
      <Text style={[styles.text, active && styles.activeText]}>{label}</Text>
    </Pressable>
  );
};

export default CategoryBtn;

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: '#c6c6c6',
    borderRadius: 8,
  },
  text: { color: '#005008', fontSize: 16 },
  activeStyle: { backgroundColor: '#000000' },
  activeText: { fontWeight: 'bold', color: '#c9c6c6' },
});
