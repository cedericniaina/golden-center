import { colors } from "@/constants/theme";
import React, { useState } from "react";
import {
  View,
  TextInput,
  Pressable,
  StyleSheet,
} from "react-native";

/**
 * Search
 *
 * Barre de recherche composée d'un champ texte et d'un bouton de filtres.
 * La saisie est contrôlée en interne et remontée via `onSearch`.
 *
 * Props:
 * - placeholder?: string
 *   Texte d'aide du champ (par défaut "Rechercher un produit...").
 * - onSearch?: (text: string) => void
 *   Callback appelé à chaque modification du texte.
 * - onFilterPress?: () => void
 *   Callback appelé au clic sur le bouton filtres.
 *
 * Exemple d'utilisation:
 * <Search onSearch={(text) => console.log(text)} onFilterPress={openFilters} />
 */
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
          placeholderTextColor={colors.textSubtle}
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
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderSearch,
    borderRadius: 12,
    paddingHorizontal: 14,
  },

  input: {
    height: 48,
    fontSize: 15,
    color: colors.text,
  },

  filterButton: {
    width: 48,
    height: 48,
    backgroundColor: colors.gold,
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
    backgroundColor: colors.text,
    borderRadius: 2,
  },
});
