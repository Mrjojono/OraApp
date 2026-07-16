import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import React, { useState } from "react";
import Animated from "react-native-reanimated";
import { Hash, AlertCircle } from "lucide-react-native";
import { useRouter } from "expo-router";
import { tokens } from "@/lib/tokens";
import { useAnimation } from "@/hooks/useAnimation";
import { registerStep1 } from "@/services/auth";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const AccountNumber = () => {
  const router = useRouter();
  const { entrance, pressScale } = useAnimation();
  const [accountNumber, setAccountNumber] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleContinue = async () => {
    // Use charCodeAt instead of regex — bulletproof against Unicode digit shenanigans on Android keyboards
    const digits = accountNumber
      .split("")
      .filter((c) => c >= "0" && c <= "9")
      .join("");
    console.log("[Register Step 1] raw:", JSON.stringify(accountNumber), "→ digits:", JSON.stringify(digits), "len:", digits.length);
    if (digits.length === 0) {
      setError("Veuillez entrer un numéro de compte.");
      return;
    }
    if (digits.length !== 10) {
      setError("Le numéro de compte doit contenir exactement 10 chiffres.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      console.log("[Register Step 1] POST /auth/register { accountNumber:", digits, "}");
      const res = await registerStep1({ accountNumber: digits });
      console.log("[Register Step 1] Response:", JSON.stringify(res));
      if (res.step === "verify_contact") {
        console.log("[Register Step 1] → navigating to email step");
        router.push(`/(auth)/email?from=accountNumber&account=${digits}`);
      }
    } catch (e: any) {
      console.log("[Register Step 1] Error:", JSON.stringify(e?.response?.data ?? e?.message));
      const msg =
        e?.response?.data?.message ||
        e?.message ||
        "Compte introuvable ou invalide.";
      setError(Array.isArray(msg) ? msg[0] : String(msg));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      className="flex-1 bg-background px-5"
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 grid grid-cols-1 mt-16">
          <Animated.Text
            entering={entrance.slideDown.delay(100)}
            className="text-3xl text-foreground font-bebas font-bold"
          >
            ENTRER VOTRE NUMERO DE COMPTE
          </Animated.Text>
          <Animated.View
            entering={entrance.slideUp.delay(400)}
            className="mt-20"
          >
            <Text className="text-sm font-medium text-muted-foreground mb-2">
              Numero de Compte
            </Text>
            <View
              style={[
                styles.containerInput,
                error ? { borderColor: tokens.negative } : {},
              ]}
              className="flex-row border border-border bg-card px-4"
            >
              <Hash size={25} color={tokens.onSurfaceVariant} />
              <TextInput
                onChangeText={(text) => { setAccountNumber(text); setError(""); }}
                value={accountNumber}
                style={styles.input}
                placeholder="4443185208"
                placeholderTextColor={tokens.muted}
                className="flex-1 text-foreground ml-1 h-full"
                keyboardType="number-pad"
                inputMode="numeric"
                maxLength={10}
                autoCapitalize="none"
                autoFocus
              />
            </View>
            {error ? (
              <Alert icon={AlertCircle} variant="destructive" className="mt-3">
                <AlertTitle>Erreur</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            ) : null}
          </Animated.View>

          <Animated.View
            entering={entrance.slideUp.delay(700)}
            className="mt-10 items-center "
          >
            <TouchableOpacity
              onPressIn={pressScale.onPressIn}
              onPressOut={pressScale.onPressOut}
              onPress={handleContinue}
              style={[styles.button, submitting && styles.buttonDisabled]}
              disabled={submitting}
            >
              <Animated.View style={pressScale.style}>
                {submitting ? (
                  <ActivityIndicator size="large" color={tokens.onAccent} />
                ) : (
                  <Text className="text-lg font-medium text-on-primary" numberOfLines={1}>
                    Continuer
                  </Text>
                )}
              </Animated.View>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default AccountNumber;

const styles = StyleSheet.create({
  containerInput: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 8,
    paddingHorizontal: 5,
    height: 50,
  },
  input: {
    fontSize: 16,
    paddingHorizontal: 5,
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    height: 50,
    width: "100%",
    borderRadius: 8,
    backgroundColor: tokens.accent,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
});
