import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import React, { useState, useEffect } from "react";
import Animated from "react-native-reanimated";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useAnimation } from "@/hooks/useAnimation";
import { tokens } from "@/lib/tokens";
import OTPTextInput from "react-native-otp-textinput";
import { registerStep3, resendOtp, forgotPasswordStep1, forgotPasswordStep2 } from "@/services/auth";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react-native";

const OTPScreen = () => {
  const [timer, setTimer] = useState(300);
  const [canResend, setCanResend] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();
  const { entrance, pressScale } = useAnimation();
  const { mode, contact, account } = useLocalSearchParams<{
    mode?: string;
    contact?: string;
    account?: string;
  }>();

  const isReset = mode === "reset";
  const displayContact = contact
    ? String(contact).replace(/^(.)(.*)(@.*)$/, "$1****$3")
    : "+228 ********* 05";

  useEffect(() => {
    if (timer <= 0) {
      setCanResend(true);
      return;
    }
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  const handleResend = async () => {
    if (!canResend) return;
    try {
      if (isReset) {
        if (!contact) return;
        console.log("[OTP] Resending forgot-password OTP for contact:", contact);
        await forgotPasswordStep1({ contact: String(contact) });
      } else {
        if (!account) return;
        console.log("[OTP] Resending registration OTP for account:", account);
        await resendOtp({ accountNumber: account });
      }
      console.log("[OTP] Resend OK");
      setTimer(300);
      setCanResend(false);
      setError("");
    } catch (e: any) {
      console.log("[OTP] Resend error:", JSON.stringify(e?.response?.data ?? e?.message));
      const msg =
        e?.response?.data?.message ||
        e?.message ||
        "Impossible de renvoyer le code.";
      setError(Array.isArray(msg) ? msg[0] : String(msg));
    }
  };

  const handleContinue = async () => {
    const trimmed = code.trim();
    console.log("[OTP] code:", JSON.stringify(trimmed), "len:", trimmed.length, "mode:", mode);
    if (trimmed.length !== 6 || !/^\d{6}$/.test(trimmed)) {
      setError("Le code doit contenir exactement 6 chiffres.");
      return;
    }
    setError("");
    setSubmitting(true);

    try {
      if (isReset) {
        console.log("[Forgot Password Step 2] POST /auth/forgot-password { contact:", contact, "otp:", trimmed, "}");
        const res = await forgotPasswordStep2({
          contact: String(contact ?? ""),
          otp: trimmed,
        });
        console.log("[Forgot Password Step 2] Response:", JSON.stringify(res));
        if (res.step === "reset_password") {
          router.push(
            `/(auth)/reset-password?contact=${encodeURIComponent(String(contact ?? ""))}`,
          );
        }
      } else {
        if (!account) {
          console.log("[Register Step 3] ERROR: no account param");
          setError("Session invalide. Veuillez recommencer.");
          return;
        }
        console.log("[Register Step 3] POST /auth/register { accountNumber:", account, "otp:", trimmed, "}");
        const res = await registerStep3({
          accountNumber: account,
          otp: trimmed,
        });
        console.log("[Register Step 3] Response:", JSON.stringify(res));
        if (res.step === "link_sent") {
          router.push(
            `/(auth)/link-sent?contact=${encodeURIComponent(String(contact ?? ""))}`,
          );
        }
      }
    } catch (e: any) {
      console.log("[OTP] Error:", JSON.stringify(e?.response?.data ?? e?.message));
      const msg =
        e?.response?.data?.message ||
        e?.message ||
        "Code invalide ou expiré.";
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
            VÉRIFIEZ VOTRE IDENTITÉ
          </Animated.Text>

          <Animated.Text
            entering={entrance.slideUp.delay(250)}
            className="text-sm text-muted-foreground mt-4"
          >
            Un code de vérification a été envoyé à {displayContact}.
          </Animated.Text>

          <Animated.View
            entering={entrance.slideUp.delay(400)}
            className="mt-8"
          >
            <Text className="text-sm font-medium text-muted-foreground mb-2">
              Code de vérification
            </Text>
            <OTPTextInput
              tintColor={tokens.accent}
              offTintColor={tokens.outline}
              inputCount={6}
              textInputStyle={{
                width: 45,
                height: 50,
                borderRadius: 8,
                borderWidth: 1,
                color: tokens.onSurface,
              } as any}
              handleTextChange={(text: string) => { setCode(text); setError(""); }}
            />
          </Animated.View>

          <Animated.View
            entering={entrance.slideUp.delay(550)}
            className="items-center mt-6"
          >
            <Text className="text-sm text-muted-foreground">
              Vous n&apos;avez pas reçu de code ?{" "}
              <Text
                className={
                  canResend
                    ? "text-primary font-semibold underline"
                    : "text-outline"
                }
                onPress={handleResend}
              >
                {canResend ? "Renvoyer" : `Renvoyer (${formatTime(timer)})`}
              </Text>
            </Text>
          </Animated.View>

          <Animated.View
            entering={entrance.slideUp.delay(700)}
            className="mt-10 items-center"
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

export default OTPScreen;

const styles = StyleSheet.create({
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
