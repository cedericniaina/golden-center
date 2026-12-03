import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";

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
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E8E4DC",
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
    color: "#888888",
  },

  label: {
    fontSize: 12,
    marginTop: 4,
    color: "#888888",
  },

  activeText: {
    color: "#9A8038",
    fontWeight: "700",
  },
});
