import React, { FC, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import CustomInput from '../components/CustomInput';
import { NavUtils } from '@utils/index';
import { navConst } from '@constants/navConstants';
import FormContainer from '@src/components/FormContainer';

type FormData = {
  name: string;
  email: string;
  password: string;
};

const SignIn: FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
  });

  const handleEmailPass = (value: string, type: string) => {
    setFormData({
      ...formData,
      [type]: value,
    });
  };

  const handleSignUpTextPress = () => {
    NavUtils.goBack();
  };

  return (
    <View style={styles.container}>
      <FormContainer
        title="Create Account,"
        footerText="Already Have an account?"
        footerLink="Sign In"
        btnText="Create Account"
        onSubmit={() => {}}
        onFooterLinkPress={() => NavUtils.navigate(navConst.SIGN_IN)}
      >
        <CustomInput
          label="Name"
          placeholder="Enter your Name"
          value={formData.email}
          onChangeText={email => {
            handleEmailPass(email, 'email');
          }}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <CustomInput
          label="Email"
          placeholder="Enter your email"
          value={formData.email}
          onChangeText={email => {
            handleEmailPass(email, 'email');
          }}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <CustomInput
          label="Password"
          placeholder="Enter your password"
          value={formData.password}
          onChangeText={password => {
            handleEmailPass(password, 'password');
          }}
          autoCapitalize="none"
          secureTextEntry
        />
      </FormContainer>
    </View>
  );
};

export default SignIn;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 15,
  },
  formContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  error: {
    color: 'red',
    marginBottom: 5,
    marginLeft: 4,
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
    textDecorationStyle: 'solid',
    textDecorationLine: 'underline',
    paddingBottom: 40,
  },
  SignUpTxt: {
    fontWeight: '700',
    color: '#162ff0',
    fontStyle: 'normal',
  },
});
