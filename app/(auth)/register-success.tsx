import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import Animated from "react-native-reanimated";
import { useRouter } from "expo-router";
import { CheckCircle } from "lucide-react-native";
import { useAnimation } from "@/hooks/useAnimation";
import { tokens } from "@/lib/tokens";

export default function RegisterSuccessScreen() {
  const router = useRouter();
  const { entrance, pressScale } = useAnimation();

  return (
    <View style={[styles.screen, { backgroundColor: tokens.background }]}>
      <View style={styles.content}>
        <Animated.View entering={entrance.slideDown.delay(100)}>
          <CheckCircle size={80} color={tokens.positive} style={{ alignSelf: "center" }} />
        </Animated.View>

        <Animated.Text
          entering={entrance.slideDown.delay(250)}
          style={[styles.title, { color: tokens.onSurface }]}
        >
          COMPTE CRÉÉ !
        </Animated.Text>

        <Animated.Text
          entering={entrance.slideUp.delay(400)}
          style={[styles.subtitle, { color: tokens.onSurfaceVariant }]}
        >
          Votre compte a été créé avec succès. Vous pouvez maintenant vous
          connecter et commencer à utiliser l&apos;application.
        </Animated.Text>

        <Animated.View entering={entrance.slideUp.delay(600)} style={styles.btnWrapper}>
          <TouchableOpacity
            onPressIn={pressScale.onPressIn}
            onPressOut={pressScale.onPressOut}
            onPress={() => router.replace("/(auth)/email")}
            style={styles.btn}
          >
            <Animated.View style={pressScale.style}>
              <Text style={styles.btnText} numberOfLines={1}>Se connecter</Text>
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
    gap: 20,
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
  btnWrapper: {
    marginTop: 24,
    width: "100%",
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
