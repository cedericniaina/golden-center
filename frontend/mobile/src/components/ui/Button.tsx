import { colors } from "@/constants/theme";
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
 * - Un `title` de type chaîne est enveloppé dans un `Text` limité à une ligne
 *   (`numberOfLines={1}`).
 * - Un `title` de type `ReactElement` (icône, `View`, etc.) est rendu tel quel,
 *   sans être imbriqué dans un `Text` (évite les erreurs de nesting React Native).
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
  customStyle?: object;
}
export default function Button({
  title,
  pressEvent,
  variant,
  customStyle,
}: Props) {
  const isTextTitle = typeof title === "string";

  return (
    <Pressable
      onPress={pressEvent}
      style={[
        customStyle
          ? customStyle
          : [
              style.btnBase,
              variant === "accent"
                ? style.btnAccent
                : variant === "success"
                  ? style.btnSuccess
                  : variant === "warning"
                    ? style.btnWarning
                    : variant === "error"
                      ? style.btnError
                      : variant === "none"
                        ? style.btnNone
                        : variant === "transparent"
                          ? style.btnTrans
                          : style.btnDefault,
            ],
        !isTextTitle && style.btnContent,
      ]}
    >
      {isTextTitle ? (
        <Text style={style.btnText} numberOfLines={1} ellipsizeMode="tail">
          {title}
        </Text>
      ) : (
        title
      )}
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
    borderColor: colors.border,
    borderRadius: 5,
    // minWidth: 100,
    maxWidth: 150,
    maxHeight: 40,
    paddingHorizontal: 10,
  },
  btnAccent: {
    backgroundColor: colors.goldDark,
  },
  btnWarning: {
    backgroundColor: colors.warning,
  },
  btnSuccess: {
    backgroundColor: colors.success,
  },
  btnError: {
    backgroundColor: colors.errorStrong,
  },
  btnDefault: {
    backgroundColor: colors.surfaceMuted,
    borderColor: colors.borderDark,
  },

  btnContent: {
    alignItems: "center",
    justifyContent: "center",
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
