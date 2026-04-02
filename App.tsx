import React from "react";
import { SafeAreaView, StyleSheet, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { NavigationBar } from "./src/components/NavigationBar";
import { TroveProvider, useTrove } from "./src/store/TroveStore";
import { AppScreen, ScreenRouter } from "./src/screens";
import { theme } from "./src/theme";

function TroveApp() {
  const { currentScreen, goToScreen } = useTrove();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.appShell}>
        <NavigationBar currentScreen={currentScreen} onNavigate={goToScreen} />
        <ScreenRouter screen={currentScreen as AppScreen} />
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <TroveProvider>
      <TroveApp />
    </TroveProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.canvas,
  },
  appShell: {
    flex: 1,
    backgroundColor: theme.colors.canvas,
  },
});
