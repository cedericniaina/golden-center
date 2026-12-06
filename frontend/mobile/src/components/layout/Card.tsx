import MOBILE from "@/constants/Mobile";
import { Image, ImageBackground } from "expo-image";
import { Heart, Plus, Save } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import Button from "../ui/Button";

/**
 * Card
 *
 * Composant d'affichage d'un produit/article sous deux formats :
 * - Mode "card" (card={true}) : carte verticale avec image, titre, prix et actions.
 * - Mode "list" (card={false}) : ligne horizontale avec image de fond, titre, prix et actions.
 *
 * Props:
 * - imagesrc: string | { uri: string }
 *   Source de l'image (chemin local importé ou objet URI distant).
 * - title: string
 *   Titre affiché (tronqué sur une ligne si trop long).
 * - price?: string | number
 *   Prix affiché. Si absent, "unknown" est affiché.
 * - card: boolean
 *   Détermine le layout. true => carte verticale, false => ligne liste.
 * - saveAction?: () => void
 *   Callback appelé au clic sur le bouton "Save".
 * - addAction?: () => void
 *   Callback appelé au clic sur le bouton "Plus/Ajouter".
 * - favoriteAction?: () => void
 *   Callback appelé au clic sur le bouton "Heart/Favori".
 *
 * Exemple d'utilisation:
 * <Card
 *   imagesrc={{ uri: "https://example.com/image.jpg" }}
 *   title="Chaise dorée"
 *   price={120}
 *   card={true}
 *   saveAction={() => console.log("save")}
 *   addAction={() => console.log("add")}
 *   favoriteAction={() => console.log("favorite")}
 * />
 */
interface Props {
  imagesrc: string | { uri: string };
  title: string;
  price?: string | number;
  card: boolean;
  saveAction?: () => void;
  addAction?: () => void;
  favoriteAction?: () => void;
}
export default function Card({
  imagesrc,
  title,
  price,
  card,
  saveAction,
  addAction,
  favoriteAction,
}: Props) {
  return (
    <ImageBackground
      source={imagesrc}
      imageStyle={[card ? style.cardBgImage : style.listBgImage]}
      style={[card ? style.card : style.list]}
    >
      {card && <Image source={imagesrc} style={[style.cardImage]}></Image>}
      <View style={[card ? style.cardBox : style.listBox]}>
        <View style={[card ? style.cardTextBox : style.listTextBox]}>
          <Text
            style={[card ? style.cardTextTitle : style.listTextTitle]}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {title}
          </Text>
          {
            <Text style={[-card ? style.cardTextPrice : style.listTextPrice]}>
              {price ?? "unknown"}
            </Text>
          }
        </View>
        <View style={[card ? style.cardActionBox : style.listActionBox]}>
          <Button
            pressEvent={saveAction}
            title={<Save></Save>}
            customStyle={[card ? style.cardButton : style.listButton]}
          ></Button>
          <Button
            pressEvent={addAction}
            title={<Plus></Plus>}
            // variant="transparent"
            customStyle={[style.cardButton, card ? style.cardPlusIcon : ""]}
          ></Button>
          <Button
            pressEvent={favoriteAction}
            title={<Heart></Heart>}
            customStyle={[card ? style.cardButton : style.listButton]}
          ></Button>
        </View>
      </View>
    </ImageBackground>
  );
}

const mobile = MOBILE();
const style = StyleSheet.create({
  // ====================== CARD
  card: {
    borderWidth: 1,
    width: mobile.width / 2.3,
    margin: 10,
    // borderRadius: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    // backgroundColor: "transparent",
    // opacity: 0.5,
    // backgroundImage: "",
  },
  cardImage: {
    width: "auto",
    height: 200,
    margin: 4,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  cardBgImage: {
    opacity: 0,
  },
  cardBox: {
    marginInline: 10,
    marginBlock: 5,
  },
  cardTextBox: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    // alignItems: "center",
    // marginInline: 10,
    // marginBlock: 10,
  },
  cardTextTitle: {
    fontWeight: "bold",
    fontSize: 20,
  },
  cardTextPrice: {
    opacity: 0.9,
    fontSize: 14,
  },
  cardActionBox: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    // marginInline: 10,
    marginBlock: 10,
  },
  cardButton: {
    width: 35,
    height: 35,
    borderWidth: 1,
    borderRadius: "100%",
  },
  cardPlusIcon: {
    width: 30 * 1.5,
    height: 30 * 1.5,
  },
  // ============== LIST
  list: {
    borderWidth: 1,
    width: mobile.width / 1.05,
    height: 50,
    margin: 10,
    padding: 10,
    alignSelf: "center",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  listImage: {
    // height: 40,
    // width: 40,
    // margin: 4,
    // borderTopLeftRadius: 10,
    // borderTopRightRadius: 10,
  },
  listBgImage: {
    borderRadius: 10,
  },
  listBox: {
    // marginInline: 10,
    // marginBlock: 5,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    // backgroundColor: "purple",
    height: "90%",
  },
  listActionBox: {
    width: 140,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginInline: 10,
    // marginBlock: 10,
  },
  listButton: {
    width: 30,
    height: 30,
    borderWidth: 1,
    borderRadius: "100%",
  },
  listPlusIcon: {},
  listTextTitle: {
    color: "white",
    fontWeight: "bold",
    fontSize: 20,
    width: 120,
  },
  listTextPrice: {
    color: "white",
    opacity: 0.9,
    fontSize: 14,
  },
  listTextBox: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    alignItems: "center",
    // marginInline: 10,
    // marginBlock: 10,
    // width: 100,
  },
});
