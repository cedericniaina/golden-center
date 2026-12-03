import SideBar from "../components/navigation/SideBar";
import { useState } from "react";

import React from "react";
import BottomNavigationBar from "@/components/navigation/BottomNavigationBar";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
} from "react-native";

import Hero from "../components/layout/Hero";
import Search from "../components/navigation/Search";
import CategorySection from "../components/sections/CategorySection";

export default function Index() {
  const [activeTab,setActiveTab]=useState<
  "Accueil"|"Explorer"|"Recherche"|"Panier"|"Profil"|"Paramètres">("Accueil");
  console.log("Onglet selectionné:", activeTab);
  const [sidebarVisible,setSidebarVisible]=
  useState(false);
  return (
    < View style={{flex:1}}>
      {activeTab!=="Accueil" && (
        <View style={{padding:20}}>
          <Text
            style={{
              fontSize:24,
              fontWeight:"bold",
            }}
    >
      Page:{activeTab}
    </Text>
        </View>
      )}
      <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.welcome}>
            Bonjour, bienvenue
          </Text>
          <Text style={styles.title}>
            Golden Center
          </Text>
        </View>

        <View style={styles.logo}>
          <Text style={styles.logoText}>GC</Text>
        </View>
      </View>

<Pressable onPress={() => setSidebarVisible(true)}>
  <Text style={{ fontSize: 28 }}>☰</Text>
</Pressable>
      <Search
        placeholder="Rechercher un produit, un marchand..."
        onSearch={(text) => console.log(text)}
      />

      <Hero
        onPress={() => console.log("Voir les offres")}
      />

      <CategorySection
        onCategoryPress={(category) =>
          console.log("Catégorie :", category)
        }
        onSeeAll={() => console.log("Tout voir")}
      />
    </ScrollView>
    <BottomNavigationBar
      activeTab={activeTab}
      onTabPress={setActiveTab}
    />
    <SideBar
          visible={sidebarVisible}
          onClose={()=>
            setSidebarVisible(false)}
            onNavigate={(screen)=>{
              if(
                screen==="Accueil" ||
                screen==="Explorer" ||
                screen==="Panier" ||
                screen==="Profil" ||
                screen==="Recherche" ||
                screen==="Paramètres"
              ){
                setActiveTab(screen as typeof activeTab);
              }
              setSidebarVisible(false);
              console.log("Navigation:",screen);
            }
          }
    />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F6F2",
  },

  content: {
    padding: 20,
    paddingTop: 35,
    gap: 24,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  welcome: {
    fontSize: 13,
    color: "#777777",
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#171717",
  },

  logo: {
    width: 48,
    height: 48,
    backgroundColor: "#D8C36B",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  logoText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#171717",
  },
});
