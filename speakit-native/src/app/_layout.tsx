/* Weight-subpath imports keep the unused Rubik weights/italics (~2.5MB)
   out of the bundle — the package root re-exports all 14. */
import { Rubik_400Regular } from "@expo-google-fonts/rubik/400Regular";
import { Rubik_500Medium } from "@expo-google-fonts/rubik/500Medium";
import { Rubik_700Bold } from "@expo-google-fonts/rubik/700Bold";
import { SecularOne_400Regular } from "@expo-google-fonts/secular-one/400Regular";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { I18nManager } from "react-native";

import { colors } from "@/lib/theme";

import "../global.css";

/* App is forced-RTL (app.json extra). Keep left/right physical so measured
   translateX math (train, nav pill) stays deterministic; use start/end for
   logical positioning. */
I18nManager.allowRTL(true);
I18nManager.swapLeftAndRightInRTL(false);

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Rubik_400Regular,
    Rubik_500Medium,
    Rubik_700Bold,
    SecularOne_400Regular,
  });

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.cream },
        }}
      />
    </>
  );
}
