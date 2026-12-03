import React from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";

import CategoryItem from "../ui/CategoryItem";

interface CategorySectionProps {
  onCategoryPress?: (category: string) => void;
  onSeeAll?: () => void;
}

const categories = [
  { title: "Mode", icon: "♧" },
  { title: "Beauté", icon: "✦" },
  { title: "Maison", icon: "⌂" },
  { title: "Sport", icon: "★" },
];

export default function CategorySection({
  onCategoryPress,
  onSeeAll,
}: CategorySectionProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          Catégories
        </Text>

        <Pressable
          onPress={onSeeAll}
          accessibilityRole="button"
        >
          <Text style={styles.seeAll}>
            Tout voir →
          </Text>
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {categories.map((category) => (
          <CategoryItem
            key={category.title}
            title={category.title}
            icon={category.icon}
            onPress={() =>
              onCategoryPress?.(category.title)
            }
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F7F6F2",
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 16,
    width: "100%",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#171717",
  },

  seeAll: {
    fontSize: 13,
    fontWeight: "600",
    color: "#9A8038",
  },

  list: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingRight: 12,
  },
});
