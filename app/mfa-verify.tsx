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
import { useState } from "react";
import Animated from "react-native-reanimated";
import { ShieldCheck, AlertCircle, ArrowLeft } from "lucide-react-native";
import { useRouter } from "expo-router";
import { useAnimation } from "@/hooks/useAnimation";
import { useAuth } from "@/hooks/useAuth";
import { tokens } from "@/lib/tokens";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { clearMfaToken } from "@/services/storage";

export default function MfaVerifyScreen() {
  const router = useRouter();
  const { entrance, pressScale } = useAnimation();
  const { loginWithMfa, isSubmitting, mfaContact } = useAuth();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (code.length !== 6) {
      setError("Le code doit contenir 6 chiffres");
      return;
    }
    setError("");
    try {
      await loginWithMfa(code);
      router.replace("/(tabs)");
    } catch {
      setError("Code invalide. Réessayez.");
    }
  };

  const handleUseAnotherAccount = async () => {
    await clearMfaToken();
    router.replace("/(auth)/email");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.screen}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.inner}>
          <TouchableOpacity
            onPress={() => { clearMfaToken(); router.replace("/(auth)/email"); }}
            style={styles.backBtn}
          >
            <ArrowLeft size={20} color={tokens.onSurface} />
            <Text style={styles.backBtnText}>Retour</Text>
          </TouchableOpacity>

          <Animated.Text
            entering={entrance.slideDown.delay(100)}
            style={styles.title}
          >
            CODE D'AUTHENTIFICATION
          </Animated.Text>

          <Animated.View entering={entrance.slideUp.delay(400)} style={styles.mt6}>
            <View style={styles.infoCard}>
              <ShieldCheck size={20} color={tokens.accent} />
              <Text style={styles.infoText}>
                Entrez le code à 6 chiffres généré par votre application
                d'authentification.
                {mfaContact ? `\nCompte : ${mfaContact}` : ""}
              </Text>
            </View>
          </Animated.View>

          <Animated.View entering={entrance.slideUp.delay(400)} style={styles.mt20}>
            <Text style={styles.fieldLabel}>Code de vérification</Text>
            <View style={[styles.inputRow, { justifyContent: "center" }]}>
              <TextInput
                onChangeText={setCode}
                value={code}
                style={[styles.codeInput, { textAlign: "center", letterSpacing: code.length > 0 ? 8 : 0 }]}
                placeholder="000000"
                placeholderTextColor={tokens.muted}
                keyboardType="number-pad"
                maxLength={6}
                autoCapitalize="none"
                autoFocus={true}
                returnKeyType="done"
                blurOnSubmit={false}
              />
            </View>
          </Animated.View>

          <Animated.View entering={entrance.slideUp.delay(700)} style={styles.mt10}>
            <TouchableOpacity
              onPressIn={pressScale.onPressIn}
              onPressOut={pressScale.onPressOut}
              onPress={handleSubmit}
              style={[styles.submitBtn, isSubmitting && styles.submitBtnDisabled]}
              disabled={isSubmitting}
            >
              <Animated.View style={pressScale.style}>
                {isSubmitting ? (
                  <ActivityIndicator size="large" color={tokens.onAccent} />
                ) : (
                  <Text style={styles.submitText}>Vérifier</Text>
                )}
              </Animated.View>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleUseAnotherAccount} style={styles.link}>
              <Text style={styles.linkText}>Utiliser un autre compte</Text>
            </TouchableOpacity>

            {error ? (
              <Alert icon={AlertCircle} variant="destructive" style={styles.mt4}>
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

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: tokens.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 120,
    paddingHorizontal: 20,
  },
  inner: {
    flex: 1,
    marginTop: 100,
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 24,
  },
  backBtnText: {
    fontSize: 14,
    fontFamily: "DMSans_500Medium",
    color: tokens.onSurface,
  },
  title: {
    fontSize: 28,
    fontFamily: "DMSans_700Bold",
    color: tokens.onSurface,
  },
  mt4: { marginTop: 16 },
  mt6: { marginTop: 24 },
  mt10: { marginTop: 40 },
  mt20: { marginTop: 80 },
  fieldLabel: {
    fontSize: 13,
    fontFamily: "DMSans_500Medium",
    color: tokens.onSurfaceVariant,
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: tokens.outline,
    backgroundColor: tokens.surface,
    paddingHorizontal: 16,
    height: 50,
  },
  codeInput: {
    flex: 1,
    fontSize: 24,
    letterSpacing: 8,
    fontFamily: "DMSans_600SemiBold",
    color: tokens.onSurface,
  },
  submitBtn: {
    alignItems: "center",
    justifyContent: "center",
    height: 50,
    width: "100%",
    borderRadius: 8,
    backgroundColor: tokens.accent,
  },
  submitBtnDisabled: {
    opacity: 0.5,
  },
  submitText: {
    fontSize: 16,
    fontFamily: "DMSans_600SemiBold",
    color: tokens.onAccent,
  },
  infoCard: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: tokens.accent + "12",
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
  },
  infoText: {
    flex: 1,
    fontFamily: "DMSans_400Regular",
    fontSize: 13,
    color: tokens.onSurfaceVariant,
    lineHeight: 20,
  },
  link: {
    marginTop: 16,
    alignItems: "center",
  },
  linkText: {
    fontSize: 14,
    fontFamily: "DMSans_500Medium",
    color: tokens.onSurfaceVariant,
    textDecorationLine: "underline",
  },
});
