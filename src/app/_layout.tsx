import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import "./global.css";

import AuthProvider from "../context/authContext";
import { OnboardingProvider } from "../context/onboardContext";
import { ThemeProvider } from "../context/themeContext";
import { useNotifications } from "../hooks/useNotifications";

const queryClient = new QueryClient();

export default function RootLayout() {
  const { pushToken } = useNotifications();

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <OnboardingProvider>
          <ThemeProvider>
            <SafeAreaProvider>
              <GestureHandlerRootView style={{ flex: 1 }}>
                <StatusBar style="dark" />
                <Slot />
                <Toast />
              </GestureHandlerRootView>
            </SafeAreaProvider>
          </ThemeProvider>
        </OnboardingProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
