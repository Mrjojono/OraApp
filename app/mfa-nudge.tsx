import { View, Text, StyleSheet, TouchableOpacity, Modal } from "react-native";
import React, { useState } from "react";
import Animated from "react-native-reanimated";
import { useRouter } from "expo-router";
import { ShieldAlert, Mail, Smartphone } from "lucide-react-native";
import { useAnimation } from "@/hooks/useAnimation";
import { tokens } from "@/lib/tokens";
import { setMfaNudgeShown } from "@/services/storage";

export default function MfaNudgeScreen() {
  const router = useRouter();
  const { entrance, pressScale } = useAnimation();
  const [showMethodPicker, setShowMethodPicker] = useState(false);

  const handleActivate = () => {
    setShowMethodPicker(true);
  };

  const handleSelectMethod = async (method: "email" | "totp") => {
    setShowMethodPicker(false);
    await setMfaNudgeShown();
    router.push(`/mfa-setup?method=${method}`);
  };

  const handleSkip = async () => {
    await setMfaNudgeShown();
    router.replace("/(tabs)");
  };

  return (
    <View style={[styles.screen, { backgroundColor: tokens.background }]}>
      <View style={styles.content}>
        <Animated.View entering={entrance.slideDown.delay(100)}>
          <View style={styles.iconCircle}>
            <ShieldAlert size={48} color={tokens.negative} />
          </View>
        </Animated.View>

        <Animated.Text
          entering={entrance.slideDown.delay(250)}
          style={[styles.title, { color: tokens.onSurface }]}
        >
          SÉCURISEZ VOTRE COMPTE
        </Animated.Text>

        <Animated.Text
          entering={entrance.slideUp.delay(400)}
          style={[styles.subtitle, { color: tokens.onSurfaceVariant }]}
        >
          Votre compte n&apos;a pas de double authentification. Activez-la pour
          protéger votre compte contre les accès non autorisés.
        </Animated.Text>

        <Animated.View entering={entrance.slideUp.delay(600)} style={{ width: "100%" }}>
          <TouchableOpacity
            onPressIn={pressScale.onPressIn}
            onPressOut={pressScale.onPressOut}
            onPress={handleActivate}
            style={styles.activateBtn}
          >
            <Animated.View style={pressScale.style}>
              <Text style={styles.activateText} numberOfLines={1}>
                Activer maintenant
              </Text>
            </Animated.View>
          </TouchableOpacity>
        </Animated.View>

        <Animated.View entering={entrance.slideUp.delay(750)} style={{ width: "100%" }}>
          <TouchableOpacity onPress={handleSkip} style={styles.skipBtn}>
            <Text style={styles.skipText}>Plus tard</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>

      <Modal visible={showMethodPicker} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Choisir la méthode</Text>
            <Text style={styles.modalDesc}>
              Sélectionnez comment vous voulez vérifier votre identité.
            </Text>

            <TouchableOpacity
              onPress={() => handleSelectMethod("email")}
              style={styles.methodOption}
            >
              <View style={[styles.methodIcon, { backgroundColor: tokens.accent + "15" }]}>
                <Mail size={22} color={tokens.accent} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.methodOptionTitle}>Code par email</Text>
                <Text style={styles.methodOptionDesc}>Recevez un code à 6 chiffres par email</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleSelectMethod("totp")}
              style={styles.methodOption}
            >
              <View style={[styles.methodIcon, { backgroundColor: tokens.accent + "15" }]}>
                <Smartphone size={22} color={tokens.accent} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.methodOptionTitle}>Application d'authentification</Text>
                <Text style={styles.methodOptionDesc}>Google Authenticator, Authy...</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setShowMethodPicker(false)}
              style={styles.modalCancelBtn}
            >
              <Text style={styles.modalCancelText}>Annuler</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  content: {
    alignItems: "center",
    gap: 20,
    width: "100%",
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(255, 69, 58, 0.10)",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontFamily: "BebasNeue",
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
    paddingHorizontal: 8,
  },
  activateBtn: {
    alignItems: "center",
    justifyContent: "center",
    height: 50,
    width: "100%",
    borderRadius: 8,
    backgroundColor: tokens.accent,
  },
  activateText: {
    fontSize: 16,
    fontWeight: "600",
    color: tokens.onAccent,
  },
  skipBtn: {
    alignItems: "center",
    justifyContent: "center",
    height: 50,
    width: "100%",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: tokens.outline,
  },
  skipText: {
    fontSize: 16,
    fontWeight: "500",
    color: tokens.onSurfaceVariant,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  modalCard: {
    width: "100%",
    backgroundColor: tokens.surface,
    borderRadius: 16,
    padding: 24,
    gap: 12,
  },
  modalTitle: {
    fontSize: 17,
    fontFamily: "DMSans_600SemiBold",
    color: tokens.onSurface,
  },
  modalDesc: {
    fontSize: 13,
    fontFamily: "DMSans_400Regular",
    color: tokens.onSurfaceVariant,
    lineHeight: 20,
  },
  methodOption: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 14,
    borderRadius: 12,
    backgroundColor: tokens.background,
    borderWidth: 1,
    borderColor: tokens.outline + "30",
  },
  methodIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  methodOptionTitle: {
    fontSize: 14,
    fontFamily: "DMSans_600SemiBold",
    color: tokens.onSurface,
  },
  methodOptionDesc: {
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    color: tokens.onSurfaceVariant,
    marginTop: 2,
  },
  modalCancelBtn: {
    alignItems: "center",
    paddingVertical: 12,
    marginTop: 4,
  },
  modalCancelText: {
    fontSize: 14,
    fontFamily: "DMSans_500Medium",
    color: tokens.onSurfaceVariant,
  },
});
