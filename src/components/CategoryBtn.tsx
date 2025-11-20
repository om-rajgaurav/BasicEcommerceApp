import React, { FC } from 'react';
import { colors } from '@src/theme/colors';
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
    backgroundColor: colors.grey400,
    borderRadius: 8,
  },
  text: { color: colors.success, fontSize: 16 },
  activeStyle: { backgroundColor: colors.textPrimary },
  activeText: { fontWeight: 'bold', color: colors.grey400 },
});
