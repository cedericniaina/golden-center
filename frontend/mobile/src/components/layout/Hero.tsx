

import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";

interface HeroProps {
  onPress?: () => void;
}

export default function Hero({
  onPress,
}: HeroProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        OFFRE DU WEEK-END
      </Text>

      <View style={styles.content}>
        <View style={styles.textContent}>
          <Text style={styles.title}>
            −20 % chez vos marchands préférés
          </Text>

          <Text style={styles.subtitle}>
            Jusqu'à dimanche · 42 boutiques
          </Text>
        </View>

        <View style={styles.discountCircle}>
          <Text style={styles.discountText}>
            −20%
          </Text>
        </View>
      </View>

      <Pressable
        style={styles.button}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel="Voir les offres"
      >
        <Text style={styles.buttonText}>
          Voir les offres →
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#171717",
    borderRadius: 22,
    padding: 20,
    width: "100%",
  },

  label: {
    color: "#D8C36B",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: 15,
  },

  content: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  textContent: {
    flex: 1,
    paddingRight: 10,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "700",
    lineHeight: 30,
  },

  subtitle: {
    color: "#D6D0B9",
    fontSize: 12,
    marginTop: 10,
  },

  discountCircle: {
    width: 75,
    height: 75,
    borderRadius: 40,
    backgroundColor: "#D8C36B",
    alignItems: "center",
    justifyContent: "center",
  },

  discountText: {
    color: "#171717",
    fontSize: 19,
    fontWeight: "700",
  },

  button: {
    backgroundColor: "#D8C36B",
    paddingVertical: 13,
    paddingHorizontal: 18,
    borderRadius: 12,
    alignSelf: "flex-start",
  },

  buttonText: {
    color: "#171717",
    fontSize: 14,
    fontWeight: "700",
  },
});
