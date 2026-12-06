import { Link } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Link href="/test/ui.features">ui.features</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: "auto",
  },
});
