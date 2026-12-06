import { colors } from "@/constants/theme";
import { StyleSheet, Text, View } from "react-native";

/**
 * CategoryItem
 *
 * Composant UI représentant une catégorie (icône + texte) dans un petit bloc.
 * Utilisé principalement par `Categories`.
 *
 * Props:
 * - icon?: React.ReactNode
 *   Icône à afficher (ex: <Home size={20} />). Optionnel.
 * - text?: string
 *   Libellé de la catégorie affiché sous l'icône. Optionnel.
 *
 * Remarques:
 * - Les deux props sont optionnelles; le composant peut afficher seulement une icône,
 *   seulement un texte, ou les deux.
 *
 * Exemple d'utilisation:
 * <CategoryItem icon={<Home size={20} />} text="Maison" />
 */
interface Props {
  icon?: React.ReactNode;
  text?: string;
}

export default function CategoryItem({ icon, text }: Props) {
  return (
    <View style={[style.CategoryContainer, style.centered]}>
      {icon && <View style={[style.CategoryIcon]}>{icon}</View>}
      {text && (
        <Text
          style={[style.CategoryText]}
          ellipsizeMode="tail"
          numberOfLines={1}
        >
          {text}
        </Text>
      )}
    </View>
  );
}

const style = StyleSheet.create({
  // textCenter: {
  //   textAlign: "center",
  // },
  centered: {
    justifyContent: "center",
    alignItems: "center",
  },
  CategoryContainer: {
    padding: 10,
    borderRadius: 10,
    width: 80,
    minHeight: 90,
    gap: 4,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  CategoryText: {
    textAlign: "center",
    fontWeight: "bold",
  },
  CategoryIcon: {
    justifyContent: "center",
    alignItems: "center",
    minHeight: 37,
  },
});
