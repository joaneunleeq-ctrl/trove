import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { BrandHeader } from "./BrandHeader";
import { AppScreen } from "../types";
import { theme } from "../theme";

const navItems: { key: AppScreen; label: string }[] = [
  { key: "account", label: "Account" },
  { key: "profiles", label: "Profiles" },
  { key: "create", label: "New Profile" },
  { key: "editor", label: "Profile Editor" },
  { key: "share", label: "Share Profile" },
  { key: "shop", label: "Shop" },
];

export function NavigationBar({
  currentScreen,
  onNavigate,
}: {
  currentScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
}) {
  return (
    <View style={styles.wrap}>
      <View style={styles.brandBlock}>
        <Pressable onPress={() => onNavigate("home")}>
          <BrandHeader compact />
        </Pressable>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.navRow}>
        <Pressable style={[styles.tab, currentScreen === "home" && styles.tabActive]} onPress={() => onNavigate("home")}>
          <Text style={[styles.tabLabel, currentScreen === "home" && styles.tabLabelActive]}>Home</Text>
        </Pressable>
        <Pressable style={[styles.tab, currentScreen === "auth" && styles.tabActive]} onPress={() => onNavigate("auth")}>
          <Text style={[styles.tabLabel, currentScreen === "auth" && styles.tabLabelActive]}>Auth</Text>
        </Pressable>
        {navItems.map((item) => (
          <Pressable key={item.key} style={[styles.tab, currentScreen === item.key && styles.tabActive]} onPress={() => onNavigate(item.key)}>
            <Text style={[styles.tabLabel, currentScreen === item.key && styles.tabLabelActive]}>{item.label}</Text>
          </Pressable>
        ))}
        <Pressable style={[styles.tab, currentScreen === "permissions" && styles.tabActive]} onPress={() => onNavigate("permissions")}>
          <Text style={[styles.tabLabel, currentScreen === "permissions" && styles.tabLabelActive]}>Permissions</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.line,
    backgroundColor: theme.colors.canvas,
  },
  brandBlock: {
    marginBottom: 14,
  },
  navRow: {
    gap: 10,
    paddingRight: 24,
  },
  tab: {
    borderRadius: theme.radii.pill,
    borderWidth: 1,
    borderColor: theme.colors.line,
    paddingHorizontal: 18,
    paddingVertical: 12,
    backgroundColor: theme.colors.paperSoft,
  },
  tabActive: {
    backgroundColor: theme.colors.brand,
    borderColor: theme.colors.brand,
  },
  tabLabel: {
    color: theme.colors.ink,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  tabLabelActive: {
    color: theme.colors.paper,
  },
});
