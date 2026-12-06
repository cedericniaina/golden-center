/**
 * Index
 *
 * Écran d'accueil minimal affichant les liens vers les écrans de test UI.
 */
import { Link } from "expo-router";
import { StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content"></StatusBar>
      <SafeAreaView>
        <View style={styles.container}>
          <Link href="/test">Composants UI (test)</Link>
          <Link href="/test/ui.features">ui.features</Link>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: "auto",
    gap: 12,
  },
});
