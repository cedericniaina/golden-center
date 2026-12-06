import { ReactElement } from "react";
import { Pressable, StyleSheet, Text } from "react-native";

/**
 * Button
 *
 * Bouton réutilisable basé sur `Pressable` avec variantes de style.
 *
 * Props:
 * - title: string | ReactElement
 *   Contenu affiché dans le bouton (texte ou élément React, ex: icône + texte).
 * - pressEvent?: () => void | null
 *   Fonction appelée lors du clic/appui sur le bouton.
 * - variant?: "default" | "accent" | "transparent" | "warning" | "success" | "error" | "none"
 *   Variante visuelle du bouton.
 *   - default: style par défaut clair.
 *   - accent: couleur d'accent (doré).
 *   - transparent: fond transparent.
 *   - warning / success / error: couleurs d'état.
 *   - none: aucun style de variante appliqué.
 * - customStyle?: Object
 *   Style personnalisé passé au `Pressable` (remplace le style de base si fourni).
 *
 * Remarques:
 * - Le texte est limité à une ligne (`numberOfLines={1}`).
 * - Si `customStyle` est fourni, il est utilisé à la place de `style.btnBase`.
 *
 * Exemple d'utilisation:
 * <Button
 *   title="Valider"
 *   variant="accent"
 *   pressEvent={() => console.log("pressed")}
 * />
 */
interface Props {
  title: string | ReactElement;
  pressEvent?: () => void | null;
  variant?:
    | "default"
    | "accent"
    | "transparent"
    | "warning"
    | "success"
    | "error"
    | "none";
  customStyle?: Object;
}
export default function Button({
  title,
  pressEvent,
  variant,
  customStyle,
}: Props) {
  return (
    <Pressable
      onPress={pressEvent}
      style={[
        customStyle ?? style.btnBase,
        variant == "accent"
          ? style.btnAccent
          : variant == "success"
            ? style.btnSuccess
            : variant == "warning"
              ? style.btnWarning
              : variant == "error"
                ? style.btnError
                : variant == "none"
                  ? style.btnNone
                  : variant == "transparent"
                    ? style.btnTrans
                    : style.btnBefault,
      ]}
    >
      <Text style={style.btnText} numberOfLines={1} ellipsizeMode="tail">
        {title}
      </Text>
    </Pressable>
  );
}

const style = StyleSheet.create({
  btnNone: {},
  btnTrans: {
    backgroundColor: "transparent",
    // backdropFilter: "blur",
  },
  btnBase: {
    display: "flex",
    borderWidth: 1,
    borderColor: "#E9E2D4",
    borderRadius: 5,
    // minWidth: 100,
    maxWidth: 150,
    maxHeight: 40,
  },
  btnAccent: {
    backgroundColor: "#C8A24A",
  },
  btnWarning: {
    backgroundColor: "#8A5A14",
  },
  btnSuccess: {
    backgroundColor: "#1b7a4b",
  },
  btnError: {
    backgroundColor: "#b23a2c",
  },
  btnBefault: {
    backgroundColor: "#fAF7F0",
    borderColor: "#15120e",
  },

  btnText: {
    margin: "auto",
    textAlign: "center",
    paddingInline: 7,
    paddingBlock: 5,
    // color: "white",
    // fontWeight: "bold",
  },
});
