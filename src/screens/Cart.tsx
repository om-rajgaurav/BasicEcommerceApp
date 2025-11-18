import React, { FC } from "react";
import { StyleSheet, Text, View } from "react-native";

interface Props {}

const Cart: FC<Props> = (props) => {
  return (
    <View style={styles.container}>
      <Text>Cart</Text>
    </View>
  );
};

export default Cart;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});