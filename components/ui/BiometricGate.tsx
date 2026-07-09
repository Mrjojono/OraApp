import { useEffect, useRef, useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Lock, ScanFace } from "lucide-react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { useBiometricGate } from "@/hooks/useBiometricGate";
import { useAuth } from "@/contexts/AuthContext";
import { tokens } from "@/lib/tokens";

export function BiometricGate() {
  const { isAuthenticated, isLoading } = useAuth();
  const {
    isAvailable,
    isLocked,
    isEnabled,
    biometricType,
    authenticate,
    lock,
  } = useBiometricGate();
  const [error, setError] = useState("");
  const initialLockDone = useRef(false);

  useEffect(() => {
    if (
      !initialLockDone.current &&
      isAvailable &&
      isEnabled &&
      isAuthenticated &&
      !isLoading
    ) {
      initialLockDone.current = true;
      lock();
    }
  }, [isAvailable, isEnabled, isAuthenticated, isLoading, lock]);

  useEffect(() => {
    if (!isLocked) return;
    const t = setTimeout(async () => {
      const ok = await authenticate();
      if (!ok) {
        setError("Balayez vers le haut puis appuyez sur « Déverrouiller »");
      }
    }, 400);
    return () => clearTimeout(t);
  }, [isLocked, authenticate]);

  if (!isLocked || !isAvailable || !isAuthenticated) return null;

  const handlePress = async () => {
    setError("");
    const ok = await authenticate();
    if (!ok) setError("Authentification annulée");
  };

  const typeLabel =
    biometricType === "faceid"
      ? "Face ID"
      : biometricType === "fingerprint"
        ? "Touch ID / Empreinte"
        : "Biométrie";

  return (
    <Animated.View
      entering={FadeIn.duration(400)}
      style={styles.overlay}
    >
      <View style={styles.iconWrap}>
        <Lock size={48} color="#FFF" />
      </View>
      <Text style={styles.title}>Déverrouillage requis</Text>
      <Text style={styles.subtitle}>
        Authentifiez-vous pour accéder à vos données
      </Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Pressable
        onPress={handlePress}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
      >
        <ScanFace size={20} color="#FFF" />
        <Text style={styles.buttonText}>Déverrouiller avec {typeLabel}</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: tokens.background,
    zIndex: 10000,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  iconWrap: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: tokens.surface,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontFamily: "DMSans_700Bold",
    color: tokens.onSurface,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
    color: tokens.onSurfaceVariant,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 32,
    maxWidth: 260,
  },
  error: {
    fontSize: 13,
    fontFamily: "DMSans_500Medium",
    color: tokens.negative,
    textAlign: "center",
    marginBottom: 16,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: tokens.accent,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    fontSize: 15,
    fontFamily: "DMSans_600SemiBold",
    color: tokens.onAccent,
  },
});
