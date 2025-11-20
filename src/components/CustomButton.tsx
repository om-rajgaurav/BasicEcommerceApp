import React from 'react';
import { colors } from '@src/theme/colors';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  ViewStyle,
} from 'react-native';

interface Props {
  onPress?: () => void;
  title?: string;
  titleStyle?: StyleProp<TextStyle>;
  buttonStyle?: StyleProp<ViewStyle>;
  loading?: boolean;
}

const CustomButton: React.FC<Props> = ({
  title = '',
  titleStyle,
  buttonStyle,
  onPress,
  loading = false,
}) => (
  <Pressable
    style={({ pressed }) => [
      styles.container,
      buttonStyle,
      pressed && styles.pressed,
    ]}
    onPress={onPress}
    disabled={loading}
  >
    <Text style={[styles.btnText, titleStyle]}>
      {loading ? 'Loading...' : title}
    </Text>
  </Pressable>
);

export default CustomButton;

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primaryDark,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    shadowOffset: { height: 3, width: 2 },
    shadowRadius: 4,
    shadowColor: colors.shadow,
    shadowOpacity: 0.4,
  },
  pressed: {
    opacity: 0.5,
  },
  btnText: {
    fontSize: 18,
    color: colors.surface,
  },
});
