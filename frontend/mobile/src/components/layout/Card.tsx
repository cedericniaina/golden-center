
import React from "react";
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from "react-native";

import type { ImageSourcePropType } from "react-native";

interface CardProps {
  name: string;
  category: string;
  rating?: number;
  reviews?: number;
  isOpen?: boolean;
  image?: ImageSourcePropType;
  onPress?: () => void;
}

export default function Card({
  name,
  category,
  rating = 4.8,
  reviews = 0,
  isOpen = true,
  image,
  onPress,
}: CardProps) {
  return (
    <View style={styles.container}>
      {image ? (
        <Image
          source={image}
          style={styles.image}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>
            Golden Center
          </Text>
        </View>
      )}

      <View style={styles.content}>
        <View style={styles.header}>
          <Text
            style={styles.name}
            numberOfLines={1}
          >
            {name}
          </Text>

          <View
            style={[
              styles.badge,
              isOpen ? styles.open : styles.closed,
            ]}
          >
            <Text
              style={[
                styles.badgeText,
                isOpen
                  ? styles.openText
                  : styles.closedText,
              ]}
            >
              {isOpen ? "Ouvert" : "Fermé"}
            </Text>
          </View>
        </View>

        <Text style={styles.category}>
          {category}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.rating}>
            ★ {rating.toFixed(1)}
            <Text style={styles.reviews}>
              {" "}({reviews} avis)
            </Text>
          </Text>

          <Pressable
            style={styles.button}
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={`Voir ${name}`}
          >
            <Text style={styles.buttonText}>
              Voir la boutique
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E8E4DC",
    overflow: "hidden",
    width: "100%",
  },

  image: {
    width: "100%",
    height: 160,
  },

  placeholder: {
    width: "100%",
    height: 160,
    backgroundColor: "#F0E8CC",
    alignItems: "center",
    justifyContent: "center",
  },

  placeholderText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#8A7131",
  },

  content: {
    padding: 14,
    gap: 10,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },

  name: {
    flex: 1,
    fontSize: 17,
    fontWeight: "700",
    color: "#171717",
  },

  category: {
    fontSize: 13,
    color: "#777777",
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },

  open: {
    backgroundColor: "#DDF4E4",
  },

  closed: {
    backgroundColor: "#FCE4E4",
  },

  badgeText: {
    fontSize: 11,
    fontWeight: "600",
  },

  openText: {
    color: "#237844",
  },

  closedText: {
    color: "#B33A3A",
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },

  rating: {
    fontSize: 14,
    fontWeight: "700",
    color: "#B69B48",
  },

  reviews: {
    fontSize: 11,
    color: "#777777",
    fontWeight: "400",
  },

  button: {
    backgroundColor: "#D8C36B",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
  },

  buttonText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#171717",
  },
});
