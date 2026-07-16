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
import { Mail, AlertCircle } from "lucide-react-native";
import { useRouter } from "expo-router";
import { useAnimation } from "@/hooks/useAnimation";
import { tokens } from "@/lib/tokens";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { forgotPasswordStep1 } from "@/services/auth";

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const { entrance, pressScale } = useAnimation();

  const handleSend = async () => {
    if (!email.trim()) {
      setError("Veuillez entrer votre adresse email");
      return;
    }
    setIsSubmitting(true);
    setError("");
    try {
      await forgotPasswordStep1({ contact: email.trim() });
      router.push(
        `/(auth)/otp?mode=reset&contact=${encodeURIComponent(email.trim())}`,
      );
    } catch (e: any) {
      const msg =
        e?.response?.data?.message ||
        e?.message ||
        "Échec de l'envoi. Vérifiez votre adresse email.";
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
            MOT DE PASSE OUBLIÉ
          </Animated.Text>

          <Animated.Text
            entering={entrance.slideUp.delay(250)}
            className="text-sm text-muted-foreground mt-4 leading-5"
          >
            Entrez votre adresse email. Nous vous enverrons un code de
            vérification pour réinitialiser votre mot de passe.
          </Animated.Text>

          <Animated.View
            entering={entrance.slideUp.delay(400)}
            className="mt-10"
          >
            <Text className="text-sm font-medium text-muted-foreground mb-2">
              Adresse email
            </Text>
            <View className="flex-row items-center border border-border bg-card rounded-lg px-4 h-[50px]">
              <Mail size={20} color={tokens.onSurfaceVariant} />
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="exemple@email.com"
                placeholderTextColor={tokens.muted}
                className="flex-1 text-foreground ml-3 h-full"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                textContentType="emailAddress"
              />
            </View>
          </Animated.View>

          <Animated.View
            entering={entrance.slideUp.delay(700)}
            className="mt-10 items-center"
          >
            <TouchableOpacity
              onPressIn={pressScale.onPressIn}
              onPressOut={pressScale.onPressOut}
              onPress={handleSend}
              disabled={isSubmitting}
              className="w-full h-[50px] rounded-lg items-center justify-center"
              style={[{ backgroundColor: tokens.accent }, isSubmitting && { opacity: 0.5 }]}
            >
              <Animated.View style={pressScale.style}>
                {isSubmitting ? (
                  <ActivityIndicator size="large" color={tokens.onAccent} />
                ) : (
                  <Text className="text-lg font-medium text-on-primary" numberOfLines={1}>
                    Envoyer le code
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
