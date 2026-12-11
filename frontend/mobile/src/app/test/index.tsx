/**
 * ComponentsTestScreen
 *
 * Écran de démonstration listant tous les composants UI du projet avec leurs
 * variantes et des interactions réelles. Accessible via la route `/test`.
 */
import Card from "@/components/layout/Card";
import Categories from "@/components/layout/Categories";
import Hero from "@/components/layout/Hero";
import BottomNavigationBar from "@/components/navigation/BottomNavigationBar";
import Search from "@/components/navigation/Search";
import SideBar from "@/components/navigation/SideBar";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import CategoryItem from "@/components/ui/CategoryItem";
import Dropdown from "@/components/ui/Dropdown";
import Input from "@/components/ui/Input";
import { colors } from "@/constants/theme";
import {
  ArrowRight,
  Coffee,
  Heart,
  Home,
  Menu,
  ShoppingBag,
  Star,
  User,
} from "lucide-react-native";
import { ReactNode, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const productImage = require("@/assets/images/icon.png");

const categories = [
  { text: "Accueil", icon: <Home size={22} color={colors.text} /> },
  { text: "Boutique", icon: <ShoppingBag size={22} color={colors.text} /> },
  { text: "Favoris", icon: <Heart size={22} color={colors.text} /> },
  { text: "Star", icon: <Star size={22} color={colors.text} /> },
  { text: "Profil", icon: <User size={22} color={colors.text} /> },
];

const dropdownOptions = ["Maison", "Électronique", "Mode", "Beauté", "Sport"];

const cards: { title: string; price?: string }[] = [
  { title: "Chaise dorée", price: "120.00" },
  { title: "Titre très long qui doit être tronqué", price: "89.90" },
  { title: "Table en chêne", price: "249.00" },
  { title: "Sans prix", price: undefined },
  { title: "Miroir", price: "75.50" },
  { title: "Canapé", price: "899.00" },
];

type TabName = Parameters<typeof BottomNavigationBar>[0]["activeTab"];

/**
 * Section
 *
 * Bloc de présentation réutilisable : un titre, une description optionnelle
 * et le contenu du composant à démontrer.
 */
function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {description ? (
        <Text style={styles.sectionDescription}>{description}</Text>
      ) : null}
      <View style={styles.sectionBody}>{children}</View>
    </View>
  );
}

export default function ComponentsTestScreen() {
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<TabName>("Accueil");
  const [clickCount, setClickCount] = useState(0);
  const [filterCount, setFilterCount] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchValue, setSearchValue] = useState("");

  function handleClick() {
    setClickCount((count) => count + 1);
  }

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <View style={styles.root}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Composants UI</Text>
            <Text style={styles.headerSubtitle}>
              Tous les composants du projet en action.
            </Text>
          </View>

          <Section
            title="Button"
            description="Toutes les variantes + un compteur de clics."
          >
            <View style={styles.wrap}>
              <Button title="Default" pressEvent={handleClick} />
              <Button
                title="Accent"
                variant="accent"
                pressEvent={handleClick}
              />
              <Button
                title="Success"
                variant="success"
                pressEvent={handleClick}
              />
              <Button
                title="Warning"
                variant="warning"
                pressEvent={handleClick}
              />
              <Button title="Error" variant="error" pressEvent={handleClick} />
              <Button
                title="Transparent"
                variant="transparent"
                pressEvent={handleClick}
              />
              <Button title="None" variant="none" pressEvent={handleClick} />
              <Button
                title={
                  <View style={styles.iconButtonRow}>
                    <Text>Voir</Text>
                    <ArrowRight size={16} />
                  </View>
                }
                variant="accent"
                pressEvent={handleClick}
              />
              <Button
                title="Custom"
                pressEvent={handleClick}
                customStyle={styles.customButton}
              />
            </View>
            <Text style={styles.feedback}>
              Cliques : {clickCount} · Filtres : {filterCount}
            </Text>
          </Section>

          <Section title="Badge" description="Les quatre variantes de badge.">
            <View style={styles.wrap}>
              <Badge label="Gold" variant="gold" />
              <Badge label="Success" variant="success" />
              <Badge label="Dark" variant="dark" />
              <Badge label="Neutral" variant="neutral" />
            </View>
          </Section>

          <Section
            title="Input"
            description="Champ normal, avec valeur et état d'erreur."
          >
            <View style={styles.stack}>
              <Input placeholder="Nom du produit" label="Nom" />
              <Input placeholder="Email" keyboardType="email-address" />
              <Input
                placeholder="Champ en erreur"
                error={true}
                // value="valeur invalide"
              />
            </View>
          </Section>

          <Section
            title="Dropdown"
            description="Ouvre la liste et sélectionne une option."
          >
            <Dropdown
              options={dropdownOptions}
              onSelect={setSelectedCategory}
            />
            <Text style={styles.feedback}>
              Sélection : {selectedCategory || "aucune"}
            </Text>
          </Section>

          <Section
            title="CategoryItem"
            description="Icône + texte, icône seule, texte seul."
          >
            <View style={styles.wrap}>
              <CategoryItem
                icon={<Home size={22} color={colors.text} />}
                text="Maison"
              />
              <CategoryItem icon={<Coffee size={22} color={colors.text} />} />
              <CategoryItem text="Texte" />
            </View>
          </Section>

          <Section
            title="Categories"
            description="Liste horizontale scrollable de catégories."
          >
            <Categories data={categories} />
          </Section>

          <Section title="Hero" description="Bannière avec image et CTA.">
            <Hero
              imagesrc={productImage}
              title="Nouvelle collection"
              description="Découvrez nos meilleurs produits sélectionnés pour vous."
            />
          </Section>

          <Section
            title="Card — mode carte"
            description="Défilement horizontal : autant de cartes que voulu, sans déformation."
          >
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.cardRow}
            >
              {cards.map((item, index) => (
                <Card
                  key={`${item.title}-${index}`}
                  imagesrc={productImage}
                  title={item.title}
                  price={item.price}
                  card
                  saveAction={handleClick}
                  addAction={handleClick}
                  favoriteAction={handleClick}
                />
              ))}
            </ScrollView>
          </Section>

          <Section
            title="Card — mode liste"
            description="Lignes horizontales, avec et sans prix."
          >
            <View style={styles.stackCenter}>
              <Card
                imagesrc={productImage}
                title="Lampe"
                price="45.00"
                card={false}
                saveAction={handleClick}
                addAction={handleClick}
                favoriteAction={handleClick}
              />
              <Card
                imagesrc={productImage}
                title="Sans prix"
                card={false}
                saveAction={handleClick}
                addAction={handleClick}
                favoriteAction={handleClick}
              />
              <Card
                imagesrc={productImage}
                title="Sans prix"
                card={false}
                saveAction={handleClick}
                addAction={handleClick}
                favoriteAction={handleClick}
              />
            </View>
          </Section>

          <Section
            title="Search"
            description="Tape du texte et appuie sur le bouton filtres."
          >
            <Search
              placeholder="Rechercher un produit..."
              onSearch={setSearchValue}
              onFilterPress={() => setFilterCount((count) => count + 1)}
            />
            <Text style={styles.feedback}>
              Recherche : {searchValue || "vide"}
            </Text>
          </Section>

          <Section
            title="BottomNavigationBar"
            description="Onglets interactifs (barre fixée en bas de l'écran)."
          >
            <Text style={styles.feedback}>Onglet actif : {activeTab}</Text>
          </Section>

          <Section
            title="SideBar"
            description="Menu latéral avec overlay et fermeture au clic."
          >
            <Button
              title={
                <View style={styles.iconButtonRow}>
                  <Menu size={16} />
                  <Text>Ouvrir le menu</Text>
                </View>
              }
              variant="accent"
              pressEvent={() => setSidebarVisible(true)}
            />
          </Section>

          <View style={styles.bottomSpacer} />
        </ScrollView>

        <BottomNavigationBar activeTab={activeTab} onTabPress={setActiveTab} />

        <SideBar
          visible={sidebarVisible}
          onClose={() => setSidebarVisible(false)}
          onNavigate={(screen) => setActiveTab(screen as TabName)}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
    // backgroundColor: "purple",
  },
  root: {
    flex: 1,
  },
  scroll: {
    paddingBottom: 24,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.text,
  },
  headerSubtitle: {
    marginTop: 4,
    fontSize: 14,
    color: colors.textMuted,
  },
  section: {
    marginTop: 18,
    paddingHorizontal: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
  },
  sectionDescription: {
    marginTop: 2,
    marginBottom: 10,
    fontSize: 12,
    color: colors.textMuted,
  },
  sectionBody: {
    marginTop: 10,
    gap: 10,
  },
  wrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 10,
  },
  stack: {
    gap: 10,
  },
  stackCenter: {
    alignItems: "center",
    gap: 4,
  },
  cardRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    paddingRight: 10,
  },
  iconButtonRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  customButton: {
    backgroundColor: colors.goldSoft,
    borderWidth: 2,
    borderColor: colors.goldDark,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  feedback: {
    fontSize: 13,
    color: colors.textMuted,
  },
  bottomSpacer: {
    height: 24,
  },
});
