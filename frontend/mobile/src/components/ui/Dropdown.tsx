import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";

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
        <Text style={styles.text}>
          {selected || placeholder}
        </Text>
        <Text style={styles.arrow}>
          {open ? "▲" : "▼"}
        </Text>
      </Pressable>

      {open && (
        <View style={styles.menu}>
          {options.map((item, index) => (
            <Pressable
              key={`${item}-${index}`}
              style={styles.option}
              onPress={() => handleSelect(item)}
            >
              <Text style={styles.text}>
                {item}
              </Text>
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
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 12,
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  text: {
    color: "#171717",
    fontSize: 15,
  },

  arrow: {
    color: "#A58D40",
    fontSize: 12,
  },

  menu: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    marginTop: 5,
    overflow: "hidden",
  },

  option: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
});
