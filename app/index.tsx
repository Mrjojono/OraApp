import React, { useEffect } from "react";
import { View, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import OnboardingScreen from "@/components/OnboardingScreen";
import { useAuth } from "@/contexts/AuthContext";
import { tokens } from "@/lib/tokens";

export default function Index() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace("/(tabs)");
    }
  }, [isLoading, isAuthenticated]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: tokens.background, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" color={tokens.accent} />
      </View>
    );
  }

  if (isAuthenticated) return null;

  return <OnboardingScreen />;
}
