import { colors } from "@/constants/theme";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

/**
 * Dropdown
 *
 * Menu déroulant simple : un bouton affiche la valeur sélectionnée (ou un
 * placeholder) et un appui ouvre/ferme la liste des options.
 *
 * Props:
 * - options: string[]
 *   Liste des choix proposés.
 * - placeholder?: string
 *   Texte affiché quand aucune option n'est sélectionnée.
 * - onSelect?: (value: string) => void
 *   Callback appelé avec l'option choisie.
 *
 * Remarques:
 * - L'état ouvert/fermé et la sélection sont gérés en interne.
 *
 * Exemple d'utilisation:
 * <Dropdown options={["Maison", "Sport"]} onSelect={(v) => console.log(v)} />
 */
interface DropdownProps {
  options: string[];
  placeholder?: string;
  onSelect?: (value: string) => void;
}

export default function Dropdown({
  options,
  placeholder = "Choisir une catégorie",
  onSelect,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("");

  function handleSelect(value: string) {
    setSelected(value);
    setOpen(false);
    onSelect?.(value);
  }

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.button}
        onPress={() => setOpen(!open)}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
      >
        <Text style={styles.text}>{selected || placeholder}</Text>
        <Text style={styles.arrow}>{open ? "▲" : "▼"}</Text>
      </Pressable>

      {open && (
        <View style={styles.menu}>
          {options.map((item, index) => (
            <Pressable
              key={`${item}-${index}`}
              style={styles.option}
              onPress={() => handleSelect(item)}
            >
              <Text style={styles.text}>{item}</Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },

  button: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderRadius: 12,
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  text: {
    color: colors.text,
    fontSize: 15,
  },

  arrow: {
    color: colors.goldArrow,
    fontSize: 12,
  },

  menu: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.borderLight,
    marginTop: 5,
    overflow: "hidden",
  },

  option: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSoft,
  },
});
