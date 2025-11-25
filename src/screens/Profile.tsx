import React, { FC } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import useAuth from '@src/hooks/AuthContext';
import client from '@src/services/client';
import { storage } from '@src/utils';

const AVATAR_SIZE = 150;

const Profile: FC = () => {
  const authContext = useAuth();

  const handleImageUpload = async () => {
    const options = { mediaType: 'photo' as const, includeBase64: false };

    console.log('Uploading image...', authContext?.profile);

    await launchImageLibrary(options, response => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.log('ImagePicker Error: ', response.errorMessage);
      } else if (response.assets && response.assets.length > 0) {
        const image = response.assets[0];
        const formData = new FormData();

        formData.append('image', {
          name: image.fileName,
          uri: image.uri!,
          type: image.type!,
          size: image.fileSize!,
        });

        const authToken = storage.getItem('auth_token');

        client
          .post('/auth/profile-image', formData, {
            headers: {
              Authorization: `Bearer ${authToken}`,
              'Content-Type': 'multipart/form-data',
            },
          })
          .then(res => {
            console.log('Image uploaded successfully:', res.data);
            authContext?.updateProfile?.(res.data.result);
          })
          .catch(err => {
            console.log('Error uploading image:', err);
          });
      }
    });
  };

  const profileImage = authContext?.profile?.image?.replace(
    '192.168.1.12',
    'localhost',
  );

  return (
    <View>
      <TouchableOpacity
        onPress={handleImageUpload}
        style={styles.container}
        activeOpacity={0.8}
      >
        <View style={styles.gradientContainer} />
        <View style={styles.avatarSlot}>
          <View style={styles.avatarBorder}>
            <View style={styles.profileImageContainer}>
              {profileImage ? (
                <Image
                  source={{ uri: profileImage }}
                  style={styles.profileImage}
                />
              ) : (
                <Text style={styles.placeholder}>No Image</Text>
              )}
            </View>
          </View>
        </View>
        <Text style={styles.name}>{authContext?.profile?.name ?? 'Guest'}</Text>
      </TouchableOpacity>
      <Text style={styles.logout}>Logout</Text>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  gradientContainer: {
    width: '100%',
    height: 260,
    backgroundColor: '#ff7e5f',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  avatarSlot: {
    position: 'absolute',
    top: 190,
    width: '100%',
    alignItems: 'center',
  },
  avatarBorder: {
    width: AVATAR_SIZE + 16,
    height: AVATAR_SIZE + 16,
    borderRadius: (AVATAR_SIZE + 16) / 2,
    borderWidth: 4,
    borderColor: '#fff',
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  profileImageContainer: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    overflow: 'hidden',
    backgroundColor: '#c4c4c4',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    textAlign: 'center',
    marginTop: AVATAR_SIZE / 2 - 10,
    color: '#fff',
  },
  name: {
    marginTop: AVATAR_SIZE / 2 + 40,
    fontSize: 20,
    fontWeight: '600',
    color: '#060606',
  },
  logout: {
    marginTop: 12,
    fontSize: 16,
    color: '#ff3b30',
    textAlign: 'center',
  },
});
