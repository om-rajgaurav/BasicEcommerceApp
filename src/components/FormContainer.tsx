import React, { FC, ReactNode } from 'react';
import { colors } from '@src/theme/colors';
import { StyleSheet, Text, View } from 'react-native';
import CustomButton from './CustomButton';

interface Props {
  children: ReactNode;
  title?: string;
  footerText?: string;
  footerLink?: string;
  btnText?: string;
  onSubmit?: () => void;
  onFooterLinkPress?: () => void;
  loading?: boolean;
  err?: string;
}

const FormContainer: FC<Props> = ({
  children,
  title,
  btnText,
  onSubmit,
  footerText,
  footerLink,
  loading,
  err,
  onFooterLinkPress,
}) => {

  return (
    <>
      <View style={styles.formContainer}>
        <Text style={styles.header}>{title}</Text>
        {children}
        <CustomButton title={btnText} onPress={onSubmit} loading={loading} />
      {err ? <Text style={styles.errorText}>{err}</Text> : null}
      </View>
      <Text style={styles.alreadyAcc}>
        {footerText}{' '}
        <Text style={styles.SignUpTxt} onPress={onFooterLinkPress}>
          {footerLink}
        </Text>
      </Text>
    </>
  );
};

export default FormContainer;

const styles = StyleSheet.create({
  formContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  header: {
    fontSize: 34,
    marginBottom: 20,
  },
  alreadyAcc: {
    textAlign: 'center',
    paddingRight: 5,
    fontSize: 15,
    fontStyle: 'italic',
    textDecorationLine: 'underline',
    paddingBottom: 40,
  },
  SignUpTxt: {
    fontWeight: '700',
    color: colors.primary,
  },
  errorText: {
    marginTop: 15,
    color: colors.error,
    fontSize: 19,
    textAlign:'center',
  },
});
