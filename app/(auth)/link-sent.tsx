import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import Animated from "react-native-reanimated";
import { useRouter, useLocalSearchParams } from "expo-router";
import { MailCheck } from "lucide-react-native";
import { useAnimation } from "@/hooks/useAnimation";
import { tokens } from "@/lib/tokens";

export default function LinkSentScreen() {
  const router = useRouter();
  const { entrance, pressScale } = useAnimation();
  const { contact } = useLocalSearchParams<{ contact?: string }>();

  const displayContact = contact
    ? String(contact).replace(/^(.)(.*)(@.*)$/, "$1****$3")
    : "votre adresse email";

  return (
    <View style={[styles.screen, { backgroundColor: tokens.background }]}>
      <View style={styles.content}>
        <Animated.View entering={entrance.slideDown.delay(100)}>
          <View style={styles.iconCircle}>
            <MailCheck size={48} color={tokens.positive} />
          </View>
        </Animated.View>

        <Animated.Text
          entering={entrance.slideDown.delay(250)}
          style={[styles.title, { color: tokens.onSurface }]}
        >
          LIEN ENVOYÉ !
        </Animated.Text>

        <Animated.View
          entering={entrance.slideUp.delay(400)}
          style={styles.card}
        >
          <Text style={[styles.cardTitle, { color: tokens.onSurface }]}>
            Vérifiez votre boîte de réception
          </Text>
          <Text style={[styles.cardBody, { color: tokens.onSurfaceVariant }]}>
            Un lien de création de mot de passe a été envoyé à{" "}
            <Text style={{ color: tokens.accent, fontWeight: "600" }}>
              {displayContact}
            </Text>
            .
          </Text>
          <View style={[styles.divider, { backgroundColor: tokens.outline }]} />
          <Text style={[styles.cardHint, { color: tokens.onSurfaceVariant }]}>
            Cliquez sur le lien dans l&apos;email pour définir votre mot de
            passe. Le lien est valide pendant 24 heures.
          </Text>
        </Animated.View>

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

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  content: {
    alignItems: "center",
    gap: 24,
    width: "100%",
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(48, 209, 88, 0.12)",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontFamily: "BebasNeue",
    fontWeight: "bold",
    textAlign: "center",
  },
  card: {
    width: "100%",
    backgroundColor: tokens.surface,
    borderRadius: 12,
    padding: 20,
    gap: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  cardBody: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  divider: {
    height: 1,
    opacity: 0.3,
  },
  cardHint: {
    fontSize: 13,
    textAlign: "center",
    lineHeight: 18,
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
    fontWeight: "600",
    color: tokens.onSurface,
  },
});
