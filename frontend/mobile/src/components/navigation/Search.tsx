import React, { useState } from "react";
import {
  View,
  TextInput,
  Pressable,
  StyleSheet,
} from "react-native";

interface SearchProps {
  placeholder?: string;
  onSearch?: (text: string) => void;
  onFilterPress?: () => void;
}

export default function Search({
  placeholder = "Rechercher un produit...",
  onSearch,
  onFilterPress,
}: SearchProps) {
  const [query, setQuery] = useState("");

  function handleChange(text: string) {
    setQuery(text);
    onSearch?.(text);
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchBox}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#888888"
          value={query}
          onChangeText={handleChange}
          returnKeyType="search"
          accessibilityLabel="Rechercher"
        />
      </View>

      <Pressable
        style={styles.filterButton}
        onPress={onFilterPress}
        accessibilityRole="button"
        accessibilityLabel="Filtres"
      >
        <View style={styles.filterIcon}>
          <View style={styles.filterLine} />
          <View style={styles.filterLine} />
          <View style={styles.filterLine} />
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    gap: 10,
  },

  searchBox: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E6E0D5",
    borderRadius: 12,
    paddingHorizontal: 14,
  },

  input: {
    height: 48,
    fontSize: 15,
    color: "#171717",
  },

  filterButton: {
    width: 48,
    height: 48,
    backgroundColor: "#D8C36B",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  filterIcon: {
    gap: 4,
  },

  filterLine: {
    width: 20,
    height: 2,
    backgroundColor: "#171717",
    borderRadius: 2,
  },
});
