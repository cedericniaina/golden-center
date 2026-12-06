import { colors } from "@/constants/theme";
import { StyleSheet, Text, TextInput, View } from "react-native";

import type { TextInputProps } from "react-native";

/**
 * Input
 *
 * Champ de saisie de texte basé sur `TextInput`, avec un style cohérent
 * (fond blanc, bordure arrondie) et un état d'erreur optionnel.
 *
 * Props:
 * - ...props: TextInputProps
 *   Toutes les props natives de `TextInput` sont transmises (placeholder,
 *   value, onChangeText, keyboardType...).
 * - error?: boolean
 *   Si true, la bordure du champ devient rouge pour signaler une erreur.
 * - label?: string
 *   Libellé affiché au-dessus du champ. Il est extrait des props pour ne pas
 *   être transmis au `TextInput` natif.
 * - style?: StyleProp<TextStyle>
 *   Style supplémentaire appliqué au champ.
 *
 * Exemple d'utilisation:
 * <Input placeholder="Email" keyboardType="email-address" />
 * <Input placeholder="Champ invalide" error />
 */
interface InputProps extends TextInputProps {
  label?: string;
  error?: boolean;
}

export default function Input({
  error = false,
  style,
  label,
  ...props
}: InputProps) {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.textLabel}>{label} : </Text>}
      <TextInput
        {...props}
        placeholderTextColor={colors.textSubtle}
        style={[styles.input, error && styles.error, style]}
      />
    </View>
  );
}

// Design du composant
const styles = StyleSheet.create({
  textLabel: {
    fontSize: 16,
    color: colors.textSecondary,
    margin: 4,
  },
  container: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    // marginBottom: 16,
    // justifyContent: "center",
    // alignItems: "center",
  },

  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.textSecondary,
  },

  error: {
    borderColor: colors.error,
  },
});
