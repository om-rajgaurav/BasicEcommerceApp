import React, { FC, useState } from 'react';
import { colors } from '@src/theme/colors';
import { Alert, StyleSheet, View } from 'react-native';
import CustomInput from '../components/CustomInput';
import { NavUtils } from '@utils/index';
import { navConst } from '@constants/navConstants';
import FormContainer from '@src/components/FormContainer';
import client from '@src/services/client';

type FormData = {
  name: string;
  email: string;
  password: string;
};

type Errors = Partial<FormData>;

const SignIn: FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string>('');

  const handleEmailPass = (value: string, type: string) => {
    setFormData({
      ...formData,
      [type]: value,
    });
  };
  const validateForm = (): boolean => {
    const newErrors: Errors = {};

    if (!formData.name.trim()) newErrors.email = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.password.trim()) newErrors.password = 'Password is required';

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    setErr('')
    if (!validateForm()) return;
    setLoading(true);
    try {
      const res = await client.post('/auth/sign-up', formData);
      console.log('auth', res);
      setLoading(false);
      Alert.alert("Account created successfully")
      NavUtils.goBack()
    } catch (error) {
      console.log('signUp Error', error);
      setLoading(false);
      setErr("Account creation failed");
    }
  };

  console.log(err)

  return (
    <View style={styles.container}>
      <FormContainer
        title="Create Account,"
        footerText="Already Have an account?"
        footerLink="Sign In"
        btnText="Create Account"
        onSubmit={handleSubmit}
        onFooterLinkPress={() => NavUtils.navigate(navConst.SIGN_IN)}
        loading={loading}
        err={err}
      >
        <CustomInput
          label="Name"
          placeholder="Enter your Name"
          value={formData.name}
          onChangeText={name => {
            handleEmailPass(name, 'name');
          }}
          autoCapitalize="none"
          errorMessage={errors.name}
        />
        <CustomInput
          label="Email"
          placeholder="Enter your email"
          value={formData.email}
          onChangeText={email => {
            handleEmailPass(email, 'email');
          }}
          errorMessage={errors.email}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <CustomInput
          label="Password"
          placeholder="Enter your password"
          value={formData.password}
          errorMessage={errors.password}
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
    color: colors.error,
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
    color: colors.primary,
    fontStyle: 'normal',
  },
});
