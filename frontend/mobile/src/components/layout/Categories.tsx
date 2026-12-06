import { ScrollView, StyleSheet, View } from "react-native";
import CategoryItem from "../ui/CategoryItem";

/**
 * Categories
 *
 * Composant qui affiche une liste horizontale scrollable de catégories.
 * Chaque élément est rendu via le composant `CategoryItem`.
 *
 * Props:
 * - data: Array<{ icon?: React.ReactNode; text?: string }>
 *   Tableau des catégories à afficher.
 *   - icon: icône React (ex: composant lucide-react-native).
 *   - text: libellé de la catégorie.
 *
 * Remarques:
 * - Le scroll est horizontal et la barre de scroll est masquée.
 * - Les propriétés `icon` et `text` sont optionnelles pour chaque item.
 *
 * Exemple d'utilisation:
 * import { Sofa } from "lucide-react-native";
 *
 * <Categories
 *   data={[
 *     { icon: <Sofa size={24} />, text: "Salon" },
 *     { icon: <Sofa size={24} />, text: "Chambre" },
 *   ]}
 * />
 */
interface Data {
  icon?: React.ReactNode;
  text?: string;
}
interface Props {
  data: Data[];
}
export default function Categories({ data }: Props) {
  return (
    <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
      <View style={style.categoriesContainer}>
        {data.map((item, id) => (
          <CategoryItem
            key={`${item.text}-${id}`}
            text={item.text}
            icon={item.icon}
          ></CategoryItem>
        ))}
      </View>
    </ScrollView>
  );
}

const style = StyleSheet.create({
  categoriesContainer: {
    padding: 15,
    gap: 15,
    display: "flex",
    flexDirection: "row",
    // flex: 5,
  },
});
