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
import React, { useState, useEffect } from "react";
import Animated from "react-native-reanimated";
import { EyeOff, Eye, AlertCircle, ShieldCheck } from "lucide-react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useAnimation } from "@/hooks/useAnimation";
import { tokens } from "@/lib/tokens";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { verifySetPasswordToken, setPassword as apiSetPassword } from "@/services/auth";
import { saveUser, setTokens } from "@/services/storage";

const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z\d]).{8,}$/;

const SetPasswordScreen = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [password, setPasswordState] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [verifying, setVerifying] = useState(true);
  const [tokenValid, setTokenValid] = useState(false);
  const router = useRouter();
  const { entrance, pressScale } = useAnimation();
  const { token } = useLocalSearchParams<{ token?: string }>();

  useEffect(() => {
    const verifyToken = async () => {
      if (!token) {
        setVerifying(false);
        return;
      }
      try {
        const res = await verifySetPasswordToken({ token });
        if (res.valid) {
          setTokenValid(true);
        }
      } catch {
        // invalid or expired
      } finally {
        setVerifying(false);
      }
    };
    verifyToken();
  }, [token]);

  const handleSubmit = async () => {
    if (!token) {
      setError("Session invalide. Veuillez recommencer.");
      return;
    }
    if (!PASSWORD_REGEX.test(password)) {
      setError(
        "Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial.",
      );
      return;
    }
    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const res = await apiSetPassword({ token, password });
      if (res.accessToken) {
        await setTokens(res.accessToken, res.refreshToken);
        await saveUser(res.user);
        router.replace("/(tabs)");
      }
    } catch (e: any) {
      const msg =
        e?.response?.data?.message ||
        e?.message ||
        "Erreur lors de la définition du mot de passe.";
      setError(Array.isArray(msg) ? msg[0] : String(msg));
    } finally {
      setSubmitting(false);
    }
  };

  if (verifying) {
    return (
      <View style={[styles.screen, { backgroundColor: tokens.background }]}>
        <ActivityIndicator size="large" color={tokens.accent} />
        <Text style={{ color: tokens.onSurfaceVariant, marginTop: 16, fontSize: 15 }}>
          Vérification du lien...
        </Text>
      </View>
    );
  }

  if (!tokenValid) {
    return (
      <View style={[styles.screen, { backgroundColor: tokens.background }]}>
        <View style={styles.centerContent}>
          <Animated.View entering={entrance.slideDown.delay(100)}>
            <AlertCircle size={80} color={tokens.negative} style={{ alignSelf: "center" }} />
          </Animated.View>

          <Animated.Text
            entering={entrance.slideDown.delay(250)}
            style={[styles.title, { color: tokens.onSurface }]}
          >
            LIEN INVALIDE
          </Animated.Text>

          <Animated.Text
            entering={entrance.slideUp.delay(400)}
            style={[styles.subtitle, { color: tokens.onSurfaceVariant }]}
          >
            Ce lien est invalide ou a expiré. Veuillez refaire une
            inscription pour recevoir un nouveau lien.
          </Animated.Text>

          <Animated.View entering={entrance.slideUp.delay(600)} style={{ width: "100%" }}>
            <TouchableOpacity
              onPressIn={pressScale.onPressIn}
              onPressOut={pressScale.onPressOut}
              onPress={() => router.replace("/(auth)/email")}
              style={styles.btn}
            >
              <Animated.View style={pressScale.style}>
                <Text style={styles.btnText} numberOfLines={1}>Retour à la connexion</Text>
              </Animated.View>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </View>
    );
  }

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
          <Animated.View entering={entrance.slideDown.delay(100)} className="items-center mb-6">
            <View style={styles.iconCircle}>
              <ShieldCheck size={40} color={tokens.accent} />
            </View>
          </Animated.View>

          <Animated.Text
            entering={entrance.slideDown.delay(200)}
            className="text-3xl text-foreground font-bebas font-bold text-center"
          >
            CRÉER VOTRE MOT DE PASSE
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
                onChangeText={(text) => { setPasswordState(text); setError(""); }}
                value={password}
                style={styles.input}
                placeholder="••••••••••••••••"
                placeholderTextColor={tokens.muted}
                className="flex-1 text-foreground h-full"
                secureTextEntry={!showPassword}
                autoCapitalize="none"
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
          </Animated.View>

          <Animated.View
            entering={entrance.slideUp.delay(400)}
            className="mt-6"
          >
            <Text className="text-sm font-medium text-muted-foreground mb-2">
              Répéter le mot de passe
            </Text>
            <View
              style={styles.containerInput}
              className="flex-row border border-border bg-card px-4"
            >
              <TextInput
                onChangeText={(text) => { setConfirmPassword(text); setError(""); }}
                value={confirmPassword}
                style={styles.input}
                placeholder="••••••••••••••••"
                placeholderTextColor={tokens.muted}
                className="flex-1 text-foreground h-full"
                secureTextEntry={!showConfirm}
                autoCapitalize="none"
              />
              <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
                {showConfirm ? (
                  <Eye size={25} color={tokens.onSurfaceVariant} />
                ) : (
                  <EyeOff size={25} color={tokens.onSurfaceVariant} />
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
              onPress={handleSubmit}
              style={styles.button}
              disabled={submitting}
            >
              <Animated.View style={pressScale.style}>
                {submitting ? (
                  <ActivityIndicator size="large" color={tokens.onAccent} />
                ) : (
                  <Text className="text-lg font-medium text-on-primary" numberOfLines={1}>
                    Définir le mot de passe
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

export default SetPasswordScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    backgroundColor: tokens.background,
  },
  centerContent: {
    alignItems: "center",
    gap: 20,
    width: "100%",
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(52, 199, 89, 0.12)",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontFamily: "BebasNeue",
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 16,
  },
  subtitle: {
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
    paddingHorizontal: 12,
  },
  btn: {
    alignItems: "center",
    justifyContent: "center",
    height: 50,
    borderRadius: 8,
    backgroundColor: tokens.accent,
  },
  btnText: {
    fontSize: 18,
    fontWeight: "medium",
    color: tokens.onSurface,
  },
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
});
