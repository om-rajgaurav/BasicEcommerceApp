import React, { FC, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import CustomInput from '@components/CustomInput';
import { NavUtils, storage } from '@utils/index';
import { navConst } from '@constants/navConstants';
import FormContainer from '@components/FormContainer';
import client from '@services/client';
import useAuth from '@src/hooks/AuthContext';

type FormData = {
  email: string;
  password: string;
};

type Errors = Partial<FormData>;

const SignIn: FC = () => {
  const {setIsAuthenticated,setBusy} = useAuth();
  const [form, setForm] = useState<FormData>({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState<Errors>({});
  const [err, setErr] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const setField = (field: keyof FormData, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));

    // clear specific field error
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Errors = {};

    if (!form.email.trim()) newErrors.email = 'Email is required';
    if (!form.password.trim()) newErrors.password = 'Password is required';

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    setLoading(true);
    setErr('');
    try {
      const res = await client.post('/auth/sign-in', form);
      const authToken = res.data.token;
      storage.saveItem('auth_token', authToken);
      if (res.status === 200) {
        setIsAuthenticated?.(true);
        setBusy?.(false);
      }
      setLoading(false);
    } catch (error) {
      console.log('loginError', error);
      setErr('Login failed');
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <FormContainer
        title="Welcome Back,"
        footerText="Don't have an account?"
        footerLink="Sign Up"
        btnText="Login"
        onSubmit={handleSubmit}
        onFooterLinkPress={() => NavUtils.navigate(navConst.SIGN_UP)}
        err={err}
        loading={loading}
      >
        {/* Email */}
        <CustomInput
          label="Email"
          placeholder="Enter your email"
          value={form.email}
          onChangeText={text => setField('email', text)}
          autoCapitalize="none"
          keyboardType="email-address"
          errorMessage={errors.email}
        />

        {/* Password */}
        <CustomInput
          label="Password"
          placeholder="Enter your password"
          value={form.password}
          secureTextEntry
          onChangeText={text => setField('password', text)}
          autoCapitalize="none"
          errorMessage={errors.password}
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
});
