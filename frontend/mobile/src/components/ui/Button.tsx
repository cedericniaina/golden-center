import React from "react";
import {
  Pressable,
  Text,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "gold" | "outline";
  disabled?: boolean;
  loading?: boolean;
}

export default function Button({
  title,
  onPress,
  variant = "primary",
  disabled = false,
  loading = false,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={[
        styles.button,
        variant === "primary" && styles.primary,
        variant === "gold" && styles.gold,
        variant === "outline" && styles.outline,
        isDisabled && styles.disabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === "primary" ? "#FFFFFF" : "#171717"}
        />
      ) : (
        <Text
          style={[
            styles.text,
            variant === "primary"
              ? styles.whiteText
              : styles.darkText,
          ]}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 48,
  },

  primary: {
    backgroundColor: "#171717",
  },

  gold: {
    backgroundColor: "#D8C36B",
  },

  outline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#D8C36B",
  },

  disabled: {
    opacity: 0.5,
  },

  text: {
    fontSize: 16,
    fontWeight: "600",
  },

  whiteText: {
    color: "#FFFFFF",
  },

  darkText: {
    color: "#171717",
  },
});
