import {
  View,
  Text,
  TextInput,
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
import { tokens } from "@/lib/tokens";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { forgotPasswordStep3 } from "@/services/auth";

const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z\d]).{8,}$/;

export default function ResetPasswordScreen() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const { entrance, pressScale } = useAnimation();
  const { contact } = useLocalSearchParams();

  const handleReset = async () => {
    if (!PASSWORD_REGEX.test(password)) {
      setError(
        "Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial.",
      );
      return;
    }
    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }
    setIsSubmitting(true);
    setError("");
    try {
      console.log("[Forgot Password Step 3] POST /auth/forgot-password { contact:", contact, "newPassword: *** }");
      const res = await forgotPasswordStep3({
        contact: String(contact ?? ""),
        newPassword: password,
      });
      console.log("[Forgot Password Step 3] Response:", JSON.stringify(res));
      router.replace("/(auth)/email");
    } catch (e: any) {
      console.log("[Forgot Password Step 3] Error:", JSON.stringify(e?.response?.data ?? e?.message));
      const msg =
        e?.response?.data?.message ||
        e?.message ||
        "Échec de la réinitialisation. Veuillez réessayer.";
      setError(Array.isArray(msg) ? msg[0] : String(msg));
    } finally {
      setIsSubmitting(false);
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
        <View className="flex-1 mt-5">
          <Animated.Text
            entering={entrance.slideDown.delay(100)}
            className="text-3xl text-foreground font-bebas font-bold"
          >
            NOUVEAU MOT DE PASSE
          </Animated.Text>

          <Animated.Text
            entering={entrance.slideUp.delay(250)}
            className="text-sm text-muted-foreground mt-4"
          >
            Choisissez un nouveau mot de passe pour votre compte.
          </Animated.Text>

          <Animated.View
            entering={entrance.slideUp.delay(400)}
            className="mt-10"
          >
            <Text className="text-sm font-medium text-muted-foreground mb-2">
              Nouveau mot de passe
            </Text>
            <View className="flex-row items-center border border-border bg-card rounded-lg px-4 h-[50px]">
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••••••••••"
                placeholderTextColor={tokens.muted}
                className="flex-1 text-foreground h-full"
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoComplete="new-password"
                textContentType="newPassword"
                importantForAutofill="yes"
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                {showPassword ? (
                  <Eye size={22} color={tokens.onSurfaceVariant} />
                ) : (
                  <EyeOff size={22} color={tokens.onSurfaceVariant} />
                )}
              </TouchableOpacity>
            </View>
          </Animated.View>

          <Animated.View
            entering={entrance.slideUp.delay(500)}
            className="mt-6"
          >
            <Text className="text-sm font-medium text-muted-foreground mb-2">
              Confirmer le mot de passe
            </Text>
            <View className="flex-row items-center border border-border bg-card rounded-lg px-4 h-[50px]">
              <TextInput
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="••••••••••••••••"
                placeholderTextColor={tokens.muted}
                className="flex-1 text-foreground h-full"
                secureTextEntry={!showConfirm}
                autoCapitalize="none"
                autoComplete="new-password"
                textContentType="newPassword"
                importantForAutofill="yes"
              />
              <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
                {showConfirm ? (
                  <Eye size={22} color={tokens.onSurfaceVariant} />
                ) : (
                  <EyeOff size={22} color={tokens.onSurfaceVariant} />
                )}
              </TouchableOpacity>
            </View>
          </Animated.View>

          <Animated.View
            entering={entrance.slideUp.delay(700)}
            className="mt-10 items-center"
          >
            <TouchableOpacity
              onPressIn={pressScale.onPressIn}
              onPressOut={pressScale.onPressOut}
              onPress={handleReset}
              disabled={isSubmitting}
              className="w-full h-[50px] rounded-lg items-center justify-center"
              style={[{ backgroundColor: tokens.accent }, isSubmitting && { opacity: 0.5 }]}
            >
              <Animated.View style={pressScale.style}>
                {isSubmitting ? (
                  <ActivityIndicator size="large" color={tokens.onAccent} />
                ) : (
                  <Text className="text-lg font-medium text-on-primary" numberOfLines={1}>
                    Réinitialiser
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
}
