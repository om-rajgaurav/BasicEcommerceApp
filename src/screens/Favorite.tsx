import React, { FC } from "react";
import { StyleSheet, Text, View } from "react-native";

interface Props {}

const Favorite: FC<Props> = (props) => {
  return (
    <View style={styles.container}>
      <Text>Favourite</Text>
    </View>
  );
};

export default Favorite;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});