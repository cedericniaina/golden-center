import React from "react";
import {
  TextInput,
  StyleSheet,
  View,
} from "react-native";

import type {
  TextInputProps,
} from "react-native";

// Propriétés du composant Input
interface InputProps extends TextInputProps {
  error?: boolean;
}

// Composant Input
export default function Input({
  error = false,
  style,
  ...props
}: InputProps) {
  return (
    <View style={styles.container}>
      <TextInput
        {...props}
        placeholderTextColor="#888888"
        style={[
          styles.input,
          error && styles.error,
          style,
        ]}
      />
    </View>
  );
}

// Design du composant
const styles = StyleSheet.create({
  container: {
    width: "100%",
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: "#222222",
  },

  error: {
    borderColor: "#D9534F",
  },
});
