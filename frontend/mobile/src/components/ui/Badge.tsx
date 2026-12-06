import { colors } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";

/**
 * Badge
 *
 * Petit label arrondi utilisé pour mettre en avant un statut ou une information
 * (catégorie, disponibilité, promotion...).
 *
 * Props:
 * - label: string
 *   Texte affiché dans le badge.
 * - variant?: "gold" | "success" | "dark" | "neutral"
 *   Variante de couleur. "gold" par défaut.
 *
 * Exemple d'utilisation:
 * <Badge label="Nouveau" variant="success" />
 */
interface BadgeProps {
  label: string;
  variant?: "gold" | "success" | "dark" | "neutral";
}

export default function Badge({ label, variant = "gold" }: BadgeProps) {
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
    borderRadius: 5,
  },

  text: {
    fontSize: 12,
    fontWeight: "600",
  },

  gold: {
    backgroundColor: colors.gold,
  },

  goldText: {
    color: colors.text,
  },

  success: {
    backgroundColor: colors.successSoft,
  },

  successText: {
    color: colors.successText,
  },

  dark: {
    backgroundColor: colors.text,
  },

  darkText: {
    color: colors.textOnDark,
  },

  neutral: {
    backgroundColor: colors.neutralSoft,
  },

  neutralText: {
    color: colors.neutralText,
  },
});
