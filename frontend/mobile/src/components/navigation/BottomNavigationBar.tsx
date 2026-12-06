import { colors } from "@/constants/theme";
import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";

/**
 * BottomNavigationBar
 *
 * Barre de navigation fixée en bas de l'écran, composée d'onglets
 * (icône + libellé). L'onglet actif est mis en évidence.
 *
 * Props:
 * - activeTab: TabName
 *   Nom de l'onglet actuellement actif.
 * - onTabPress: (tab: TabName) => void
 *   Callback appelé quand l'utilisateur appuie sur un onglet.
 *
 * Remarques:
 * - Les onglets affichés sont définis dans la constante `tabs`
 *   (Accueil, Explorer, Panier, Profil).
 */
type TabName =
  | "Accueil"
  | "Explorer"
  | "Recherche"
  | "Panier"
  | "Profil"
  |"Paramètres";

interface BottomNavigationBarProps {
  activeTab: TabName;
  onTabPress: (tab: TabName) => void;
}

const tabs: { name: TabName; icon: string }[] = [
  { name: "Accueil", icon: "⌂" },
  { name: "Explorer", icon: "◎" },
  { name: "Panier", icon: "▣" },
  { name: "Profil", icon: "♙" },
];

export default function BottomNavigationBar({
  activeTab,
  onTabPress,
}: BottomNavigationBarProps) {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const selected = activeTab === tab.name;

        return (
          <Pressable
            key={tab.name}
            style={styles.tab}
            onPress={() => onTabPress(tab.name)}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
          >
            <Text
              style={[
                styles.icon,
                selected && styles.activeText,
              ]}
            >
              {tab.icon}
            </Text>

            <Text
              style={[
                styles.label,
                selected && styles.activeText,
              ]}
            >
              {tab.name}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.borderNav,
    paddingVertical: 12,
    paddingHorizontal: 8,
    justifyContent: "space-around",
  },

  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 48,
  },

  icon: {
    fontSize: 24,
    color: colors.textSubtle,
  },

  label: {
    fontSize: 12,
    marginTop: 4,
    color: colors.textSubtle,
  },

  activeText: {
    color: colors.goldText,
    fontWeight: "700",
  },
});
