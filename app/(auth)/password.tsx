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
import { EyeOff, Eye, AlertCircle } from "lucide-react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useAnimation } from "@/hooks/useAnimation";
import { useAuth } from "@/hooks/useAuth";
import { tokens } from "@/lib/tokens";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { getMfaStatus } from "@/services/auth";
import { getMfaNudgeShown } from "@/services/storage";

const PasswordScreen = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [password, setPassword] = useState("");
  const { isSubmitting: authSubmitting, login } = useAuth();
  const router = useRouter();
  const { entrance, pressScale } = useAnimation();
  const { contact } = useLocalSearchParams<{
    contact?: string;
  }>();

  const isLoading = authSubmitting;

  const handleSubmit = async () => {
    if (!contact || String(contact).trim().length === 0) {
      setError("Aucun identifiant fourni. Veuillez recommencer.");
      return;
    }
    if (password.length === 0) {
      setError("Vous devez entrer un mot de passe.");
      return;
    }
    try {
      await login({ contact: String(contact), password });
      try {
        const status = await getMfaStatus();
        if (!status.enabled) {
          const alreadyShown = await getMfaNudgeShown();
          if (!alreadyShown) {
            router.push("/mfa-nudge");
            return;
          }
        }
      } catch {
        // MFA status check failed — proceed to tabs
      }
      router.push("/(tabs)");
    } catch (e: any) {
      if (e?.mfaRequired) {
        router.push("/mfa-verify");
      } else {
        const msg =
          e?.response?.data?.message ||
          e?.message ||
          "Échec de la connexion. Vérifiez vos identifiants.";
        setError(Array.isArray(msg) ? msg[0] : String(msg));
      }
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
            ENTRER VOTRE MOT DE PASSE
          </Animated.Text>

          <Animated.View
            entering={entrance.slideUp.delay(400)}
            className="mt-20"
          >
            <Text className="text-sm font-medium text-muted-foreground mb-2">
              Mot de passe
            </Text>
            <View
              style={[
                styles.containerInput,
                error ? { borderColor: tokens.negative } : {},
              ]}
              className="flex-row border border-border bg-card px-4"
            >
              <TextInput
                onChangeText={(text) => { setPassword(text); setError(""); }}
                value={password}
                style={styles.input}
                placeholder="••••••••••••••••"
                placeholderTextColor={tokens.muted}
                className="flex-1 text-foreground h-full"
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoComplete="password"
                textContentType="password"
                importantForAutofill="yes"
                autoFocus
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                {showPassword ? (
                  <Eye size={25} color={tokens.onSurfaceVariant} />
                ) : (
                  <EyeOff size={25} color={tokens.onSurfaceVariant} />
                )}
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={() => router.push("/(auth)/forgot-password")}>
              <Text className="text-sm ml-1 underline font-medium mt-1 text-foreground">
                mot de passe oublié?
              </Text>
            </TouchableOpacity>
          </Animated.View>

          <Animated.View
            entering={entrance.slideUp.delay(700)}
            className="mt-10 items-center"
          >
            <TouchableOpacity
              onPressIn={pressScale.onPressIn}
              onPressOut={pressScale.onPressOut}
              onPress={handleSubmit}
              style={[styles.button, isLoading && styles.buttonDisabled]}
              disabled={isLoading}
            >
              <Animated.View style={pressScale.style}>
                {isLoading ? (
                  <ActivityIndicator size="large" color={tokens.onAccent} />
                ) : (
                  <Text className="text-lg font-medium text-on-primary" numberOfLines={1}>
                    Continuer
                  </Text>
                )}
              </Animated.View>
            </TouchableOpacity>
            {error ? (
              <Alert icon={AlertCircle} variant="destructive" className="mt-4">
                <AlertTitle>Erreur</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            ) : null}
          </Animated.View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default PasswordScreen;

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
