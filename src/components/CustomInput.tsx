import React, { FC, useState } from 'react';
import { colors } from '@src/theme/colors';
import {
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  TouchableOpacity,
} from 'react-native';

interface Props extends TextInputProps {
  label: string;
  labelStyle?: StyleProp<TextStyle>;
  inputStyle?: StyleProp<TextStyle>;
  errorMessage?: string;
}

const CustomInput: FC<Props> = ({
  label,
  placeholder,
  secureTextEntry,
  inputStyle,
  labelStyle,
  errorMessage,
  ...rest
}) => {
  const isPassword = secureTextEntry === true;
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={[styles.label, labelStyle]}>{label}</Text>

      <View style={styles.inputWrapper}>
        <TextInput
          style={[styles.input, inputStyle]}
          placeholder={placeholder}
          placeholderTextColor={colors.grey600}
          secureTextEntry={isPassword ? !showPassword : false}
          {...rest}
        />

        {isPassword && (
          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setShowPassword(prev => !prev)}
          >
            <Text style={styles.eyeText}>
              {showPassword ? '🙈' : '👁️'}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {errorMessage ? (
        <Text style={styles.errorText}>{errorMessage}</Text>
      ) : null}
    </View>
  );
};

export default CustomInput;

const styles = StyleSheet.create({
  container: {
    padding: 12,
    marginVertical: 10,
    borderRadius: 8,
    backgroundColor: colors.surface,
    shadowOffset: { height: 2, width: 2 },
    shadowRadius: 3,
    shadowColor: colors.shadow,
    shadowOpacity: 0.2,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    color: colors.grey700,
    paddingVertical: 8,
  },
  eyeButton: {
    paddingHorizontal: 8,
  },
  eyeText: {
    fontSize: 18,
  },
  errorText: {
    marginTop: 4,
    color: colors.error,
    fontSize: 13,
  },
});
