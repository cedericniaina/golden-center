import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface BadgeProps {
  label: string;
  variant?: "gold" | "success" | "dark" | "neutral";
}

export default function Badge({
  label,
  variant = "gold",
}: BadgeProps) {
  return (
    <View
      style={[
        styles.badge,
        variant === "gold" && styles.gold,
        variant === "success" && styles.success,
        variant === "dark" && styles.dark,
        variant === "neutral" && styles.neutral,
      ]}
    >
      <Text
        style={[
          styles.text,
          variant === "gold" && styles.goldText,
          variant === "success" && styles.successText,
          variant === "dark" && styles.darkText,
          variant === "neutral" && styles.neutralText,
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  text: {
    fontSize: 12,
    fontWeight: "600",
  },

  gold: {
    backgroundColor: "#D8C36B",
  },

  goldText: {
    color: "#171717",
  },

  success: {
    backgroundColor: "#DDF4E4",
  },

  successText: {
    color: "#237844",
  },

  dark: {
    backgroundColor: "#171717",
  },

  darkText: {
    color: "#FFFFFF",
  },

  neutral: {
    backgroundColor: "#F2F2F2",
  },

  neutralText: {
    color: "#333333",
  },
});
