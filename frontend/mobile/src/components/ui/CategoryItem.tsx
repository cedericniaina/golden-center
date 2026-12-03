import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";

interface CategoryItemProps {
  title: string;
  icon?: string;
  onPress?: () => void;
  selected?: boolean;
}

export default function CategoryItem({
  title,
  icon = "★",
  onPress,
  selected = false,
}: CategoryItemProps) {
  return (
    <Pressable
      style={styles.container}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={title}
    >
      <View
        style={[
          styles.iconBox,
          selected && styles.selectedBox,
        ]}
      >
        <Text style={styles.icon}>
          {icon}
        </Text>
      </View>

      <Text
        style={[
          styles.title,
          selected && styles.selectedText,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    width: 80,
    paddingVertical: 8,
  },

  iconBox: {
    width: 60,
    height: 60,
    backgroundColor: "#F0E8CC",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },

  selectedBox: {
    backgroundColor: "#D8C36B",
    borderWidth: 2,
    borderColor: "#A58D40",
  },

  icon: {
    fontSize: 26,
    color: "#8A7131",
  },

  title: {
    fontSize: 12,
    fontWeight: "500",
    color: "#555555",
    textAlign: "center",
  },

  selectedText: {
    color: "#171717",
    fontWeight: "700",
  },
});
