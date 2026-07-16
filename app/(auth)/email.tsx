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
import { Mail, AlertCircle } from "lucide-react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useAnimation } from "@/hooks/useAnimation";
import { tokens } from "@/lib/tokens";
import { registerStep2 } from "@/services/auth";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SignInScreen = () => {
  const router = useRouter();
  const { entrance, pressScale } = useAnimation();
  const { from, account } = useLocalSearchParams<{ from?: string; account?: string }>();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleContinue = async () => {
    const trimmed = email.trim();
    if (!trimmed) {
      setError("Veuillez entrer une adresse email.");
      return;
    }
    if (!EMAIL_REGEX.test(trimmed)) {
      setError("Adresse email invalide.");
      return;
    }
    setError("");

    if (from === "accountNumber") {
      // Registration flow — call registerStep2 (verify contact + send OTP)
      if (!account) {
        console.log("[Register Step 2] ERROR: no account param");
        setError("Session invalide. Veuillez recommencer.");
        return;
      }
      setSubmitting(true);
      try {
        console.log("[Register Step 2] POST /auth/register { accountNumber:", account, "contact:", trimmed, "contactType: email }");
        const res = await registerStep2({
          accountNumber: account,
          contact: trimmed,
          contactType: "email",
        });
        console.log("[Register Step 2] Response:", JSON.stringify(res));
        if (res.step === "verify_otp") {
          console.log("[Register Step 2] → navigating to OTP step");
          router.push(`/(auth)/otp?account=${account}&contact=${trimmed}`);
        }
      } catch (e: any) {
        console.log("[Register Step 2] Error:", JSON.stringify(e?.response?.data ?? e?.message));
        const msg =
          e?.response?.data?.message ||
          e?.message ||
          "Erreur lors de la vérification.";
        setError(Array.isArray(msg) ? msg[0] : String(msg));
      } finally {
        setSubmitting(false);
      }
    } else {
      // Login flow
      router.push(`/(auth)/password?from=login&contact=${trimmed}`);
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
            ENTRER VOTRE ADRESSE EMAIL
          </Animated.Text>
          <Animated.View
            entering={entrance.slideUp.delay(400)}
            className="mt-20"
          >
            <Text className="text-sm font-medium text-muted-foreground mb-2">
              Adresse Email
            </Text>
            <View
              style={[
                styles.containerInput,
                error ? { borderColor: tokens.negative } : {},
              ]}
              className="flex-row border border-border bg-card px-4"
            >
              <Mail size={25} color={tokens.onSurfaceVariant} />
              <TextInput
                onChangeText={(text) => { setEmail(text); setError(""); }}
                value={email}
                style={styles.input}
                placeholder="joan@gmail.com"
                placeholderTextColor={tokens.muted}
                className="flex-1 text-foreground ml-1 h-full"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                textContentType="emailAddress"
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

export default SignInScreen;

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
