import React, { FC } from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface Props {}

const Profile: FC<Props> = props => {
  return (
    <View style={styles.container}>
      <Text>Profile</Text>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
