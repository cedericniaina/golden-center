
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
    backgroundColor: "#171717",
    padding: 20,
    paddingTop: 50,
  },

  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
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
    backgroundColor: "#D8C36B",
    alignItems: "center",
    justifyContent: "center",
  },

  logoText: {
    color: "#171717",
    fontWeight: "bold",
    fontSize: 16,
  },

  brand: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    flex: 1,
  },

  close: {
    color: "#FFFFFF",
    fontSize: 22,
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    gap: 15,
  },

  icon: {
    color: "#D8C36B",
    fontSize: 22,
    width: 28,
  },

  menuText: {
    color: "#FFFFFF",
    fontSize: 16,
  },
});
