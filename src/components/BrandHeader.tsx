import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { theme } from "../theme";

const logoImage = require("../../logo.png");

export function BrandHeader({ compact = false }: { compact?: boolean }) {
  return compact ? (
    <View style={styles.compactRow}>
      <Image source={logoImage} style={styles.compactLogo} resizeMode="cover" />
      <View style={styles.compactText}>
        <Text style={styles.wordmark}>TROVE</Text>
        <Text style={styles.slogan}>Never miss a memory</Text>
        <Text style={styles.slogan}>Easy sharing with sitters</Text>
        <Text style={styles.slogan}>Personalized gift recos</Text>
      </View>
    </View>
  ) : (
    <View style={styles.stack}>
      <Image source={logoImage} style={styles.heroLogo} resizeMode="contain" />
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    alignItems: "center",
  },
  heroLogo: {
    width: 280,
    height: 280,
    borderRadius: 28,
  },
  compactRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  compactLogo: {
    width: 92,
    height: 92,
    borderRadius: 18,
  },
  compactText: {
    gap: 1,
  },
  wordmark: {
    color: theme.colors.brand,
    fontSize: 28,
    letterSpacing: 2,
    fontFamily: "Georgia",
    fontWeight: "700",
  },
  slogan: {
    color: theme.colors.muted,
    fontSize: 11,
    letterSpacing: 0.7,
    textTransform: "uppercase",
  },
});
