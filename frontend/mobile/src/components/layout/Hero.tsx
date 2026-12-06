import Button from "@/components/ui/Button";
import { colors } from "@/constants/theme";
import { ImageBackground } from "expo-image";
import type { ImageSource } from "expo-image";
import { ArrowRight } from "lucide-react-native";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";

/**
 * Hero
 *
 * Bannière principale (hero) avec image de fond, titre, description optionnelle
 * et un bouton d'appel à l'action ("Voir l'offre").
 *
 * Props:
 * - imagesrc: ImageSource | string | number
 *   Source de l'image de fond : objet `ImageSource`, URL distante ou ressource
 *   locale issue de `require(...)`.
 * - title: string
 *   Titre principal affiché sur la bannière (1 ligne max).
 * - description?: string
 *   Texte descriptif optionnel (2 lignes max).
 * - btnAction?: () => void
 *   Callback appelé au clic sur le bouton d'appel à l'action.
 *
 * Remarques:
 * - La largeur est calculée en temps réel via `useWindowDimensions()`
 *   (cohérent avec `Card`, et réactif à la rotation de l'écran).
 * - Le bouton "Voir l'offre" est affiché en bas à droite de la bannière.
 *
 * Exemple d'utilisation:
 * <Hero
 *   imagesrc={{ uri: "https://example.com/hero.jpg" }}
 *   title="Nouvelle collection"
 *   description="Découvrez nos meilleurs produits."
 *   btnAction={() => console.log("Voir l'offre")}
 * />
 */
interface Props {
  imagesrc: ImageSource | string | number;
  title: string;
  description?: string;
  btnAction?: () => void;
}

export default function Hero({
  imagesrc,
  title,
  description,
  btnAction,
}: Props) {
  const { width } = useWindowDimensions();

  return (
    <View style={style.heroBox}>
      <ImageBackground
        source={imagesrc}
        imageStyle={style.heroImage}
        style={[style.hero, { width: width / 1.1 }]}
        cachePolicy="memory-disk"
        alt="Hero Image"
      >
        <View style={style.heroButtonBox}>
          <Button
            variant="accent"
            title={
              <View style={style.heroButton}>
                <Text
                  numberOfLines={1}
                  ellipsizeMode="tail"
                  style={style.heroBtnText}
                >
                  {"Voir l'offre"}
                </Text>
                <ArrowRight></ArrowRight>
              </View>
            }
            pressEvent={btnAction}
          ></Button>
        </View>
        <View>
          <Text style={style.heroTitle} numberOfLines={1} ellipsizeMode="tail">
            {title}
          </Text>
          {description && (
            <Text
              style={style.heroDescription}
              numberOfLines={2}
              ellipsizeMode="tail"
            >
              {description}
            </Text>
          )}
        </View>
      </ImageBackground>
    </View>
  );
}

const style = StyleSheet.create({
  heroBox: {
    width: "100%",
    // backgroundColor: "purple",
    paddingBlock: 6,
    // backgroundColor: "purple",
  },
  hero: {
    margin: "auto",
    height: 250,
    borderRadius: 10,
    padding: 10,
    display: "flex",
    flexDirection: "column-reverse",
  },
  heroImage: {
    borderRadius: 10,
  },
  heroButtonBox: {
    alignContent: "flex-end",
    alignItems: "flex-end",
    // backgroundColor: "purple",
    // paddingBlock: 0,
  },
  heroBtnText: {
    // color: "white",
  },
  heroButton: {
    display: "flex",
    flexDirection: "row",
    // borderWidth: 1,
    // backgroundColor: "purple",
    gap: 5,
    alignItems: "center",
  },
  heroTitle: {
    maxWidth: 180,
    textTransform: "uppercase",
    fontWeight: "bold",
    color: colors.textOnDark,
    fontSize: 24,
  },
  heroDescription: {
    maxWidth: 180,
    color: colors.textOnDark,
    opacity: 0.8,
    fontSize: 12,
  },
});
