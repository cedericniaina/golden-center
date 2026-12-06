/**
 * SideBar
 *
 * Menu latéral (drawer) affiché en overlay par-dessus l'écran.
 * Il contient le logo, les liens de navigation et se ferme au clic sur
 * la croix ou sur le fond sombre.
 *
 * Props:
 * - visible: boolean
 *   Affiche ou masque le menu.
 * - onClose: () => void
 *   Appelé pour fermer le menu.
 * - onNavigate: (screen: string) => void
 *   Appelé avec le nom de l'écran sélectionné, puis ferme le menu.
 *
 * Remarques:
 * - Retourne `null` quand `visible` est false.
 */
import { colors } from "@/constants/theme";
import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";

interface SideBarProps {
  visible: boolean;
  onClose: () => void;
  onNavigate: (screen: string) => void;
}

const menuItems = [
  { title: "Accueil", icon: "⌂" },
  { title: "Explorer", icon: "◎" },
  { title: "Recherche", icon: "⌕" },
  { title: "Panier", icon: "▣" },
  { title: "Profil", icon: "♙" },
  { title: "Paramètres", icon: "⚙" },
];

export default function SideBar({
  visible,
  onClose,
  onNavigate,
}: SideBarProps) {
  if (!visible) return null;

  function handleNavigation(screen: string) {
    onNavigate(screen);
    onClose();
  }

  return (
    <View style={styles.overlay}>
      <View style={styles.sidebar}>
        <View style={styles.header}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>GC</Text>
          </View>

          <Text style={styles.brand}>
            Golden Center
          </Text>

          <Pressable
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Fermer le menu"
          >
            <Text style={styles.close}>✕</Text>
          </Pressable>
        </View>

        {menuItems.map((item) => (
          <Pressable
            key={item.title}
            style={styles.menuItem}
            onPress={() => handleNavigation(item.title)}
            accessibilityRole="button"
          >
            <Text style={styles.icon}>
              {item.icon}
            </Text>
            <Text style={styles.menuText}>
              {item.title}
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        style={styles.backdrop}
        onPress={onClose}
        accessibilityLabel="Fermer le menu"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    flexDirection: "row",
    zIndex: 100,
  },

  sidebar: {
    width: 270,
    maxWidth: "80%",
    backgroundColor: colors.text,
    padding: 20,
    paddingTop: 50,
  },

  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
    gap: 10,
  },

  logo: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.gold,
    alignItems: "center",
    justifyContent: "center",
  },

  logoText: {
    color: colors.text,
    fontWeight: "bold",
    fontSize: 16,
  },

  brand: {
    color: colors.textOnDark,
    fontSize: 16,
    fontWeight: "bold",
    flex: 1,
  },

  close: {
    color: colors.textOnDark,
    fontSize: 22,
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    gap: 15,
  },

  icon: {
    color: colors.gold,
    fontSize: 22,
    width: 28,
  },

  menuText: {
    color: colors.textOnDark,
    fontSize: 16,
  },
});
