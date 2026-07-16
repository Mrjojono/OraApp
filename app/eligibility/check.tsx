import { useEffect } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter, Stack } from "expo-router";
import { tokens } from "@/lib/tokens";
import { useEvaluateEligibility } from "@/queries/useEligibility";
import { useAuthStore } from "@/stores/authStore";

export default function EligibilityCheckPage() {
  const { code } = useLocalSearchParams<{ code: string }>();
  const router = useRouter();
  const customerId = useAuthStore((s) => s.bankCustomerId);
  const { mutateAsync, isPending } = useEvaluateEligibility();

  useEffect(() => {
    if (!code || !customerId) return;

    const evaluate = async () => {
      try {
        const result = await mutateAsync({
          customerId: customerId,
          productCode: code,
        });
        router.replace({
          pathname: "/eligibility/result",
          params: { code, result: JSON.stringify(result) },
        });
      } catch (error) {
        console.error("Eligibility evaluation failed:", error);
        router.replace({
          pathname: "/eligibility/result",
          params: { code, error: "true" },
        });
      }
    };

    evaluate();
  }, [code, customerId, mutateAsync, router]);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Vérification" }} />
      <View style={styles.content}>
        <ActivityIndicator size="large" color={tokens.accent} />
        <Text style={styles.title}>Analyse de votre profil financier</Text>
        <Text style={styles.desc}>
          Nous vérifions votre éligibilité en cours...
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tokens.background,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    alignItems: "center",
    gap: 20,
    paddingHorizontal: 32,
  },
  title: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 18,
    color: tokens.onSurface,
    textAlign: "center",
  },
  desc: {
    fontFamily: "DMSans_500Medium",
    fontSize: 13,
    color: tokens.onSurfaceVariant,
    textAlign: "center",
  },
});
