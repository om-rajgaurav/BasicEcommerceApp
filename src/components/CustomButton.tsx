import React, { FC } from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
} from 'react-native';

interface Props {
  onPress?: () => void;
  title?: string;
  titleStyle?: StyleProp<TextStyle>;
  buttonStyle?: StyleProp<TextStyle>;
  loading?: boolean;
}

const CustomButton: FC<Props> = ({
  title,
  titleStyle,
  buttonStyle,
  onPress,
  loading,
}) => {
  return (
    <Pressable
      style={({ pressed }) => ({
        ...styles.container,
        ...buttonStyle,
        opacity: pressed ? 0.5 : 1,
      })}
      onPress={onPress}
    >
      {loading ? (
        <Text style={[styles.btnText, titleStyle]}>Loading...</Text>
      ) : (
        <Text style={[styles.btnText, titleStyle]}>{title}</Text>
      )}
    </Pressable>
  );
};

export default CustomButton;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#070e73',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
    padding: 12,
    borderRadius: 12,
    shadowOffset: {
      height: 4,
      width: 2,
    },
    shadowRadius: 4,
    shadowColor: '#000',
    shadowOpacity: 0.4,
  },
  btnText: {
    fontSize: 18,
    color: '#fff',
  },
});
