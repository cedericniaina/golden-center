import { Dimensions } from "react-native";

/**
 * MOBILE
 *
 * Retourne les dimensions de l'écran de l'appareil (largeur et hauteur).
 * Utilisé par les composants de mise en page pour adapter leurs tailles.
 *
 * Exemple d'utilisation:
 * const { width, height } = MOBILE();
 */
export default function MOBILE() {
  const data = {
    width: Dimensions.get("screen").width,
    height: Dimensions.get("screen").height,
  };

  return data;
}
