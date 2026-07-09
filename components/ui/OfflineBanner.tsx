import { useEffect, useRef, useState } from "react";
import { Text, StyleSheet, ActivityIndicator } from "react-native";
import { WifiOff, CloudOff, CheckCircle } from "lucide-react-native";
import { FadeInDown, FadeOutUp } from "react-native-reanimated";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens } from "@/lib/tokens";
import { useNetworkStatus } from "@/hooks/useNetworkStatus";

type BannerState = "hidden" | "offline" | "reconnecting" | "reconnected";

export function OfflineBanner() {
  const { isConnected, isChecking, connectionStatus } = useNetworkStatus();
  const insets = useSafeAreaInsets();
  const [banner, setBanner] = useState<BannerState>("hidden");
  const prevConnected = useRef(isConnected);

  useEffect(() => {
    if (isConnected) {
      if (prevConnected.current === false) {
        setBanner("reconnected");
      } else {
        setBanner("hidden");
      }
    } else if (isChecking) {
      setBanner("reconnecting");
    } else {
      setBanner("offline");
    }
    prevConnected.current = isConnected;
  }, [isConnected, isChecking]);

  useEffect(() => {
    if (banner !== "reconnected") return;
    const t = setTimeout(() => setBanner("hidden"), 2500);
    return () => clearTimeout(t);
  }, [banner]);

  if (banner === "hidden") return null;

  const isReconnecting = banner === "reconnecting";
  const isReconnected = banner === "reconnected";

  const bgColor = isReconnected
    ? tokens.accent
    : isReconnecting
      ? tokens.warning
      : tokens.negative;

  const textColor = isReconnecting ? "#1A1A1A" : "#FFFFFF";

  return (
    <Animated.View
      entering={FadeInDown.duration(300)}
      exiting={FadeOutUp.duration(300)}
      style={[styles.banner, { backgroundColor: bgColor, paddingTop: insets.top }]}
    >
      {isReconnecting ? (
        <ActivityIndicator size={16} color="#1A1A1A" />
      ) : isReconnected ? (
        <CheckCircle size={16} color="#FFF" />
      ) : connectionStatus === "server-down" ? (
        <CloudOff size={16} color="#FFF" />
      ) : (
        <WifiOff size={16} color="#FFF" />
      )}
      {!isReconnecting && !isReconnected && (
        <ActivityIndicator size={12} color="#FFFFFF" style={{ opacity: 0.7 }} />
      )}
      <Text style={[styles.text, { color: textColor }]}>
        {isReconnecting
          ? "Reconnexion…"
          : isReconnected
            ? "Connecté"
            : connectionStatus === "server-down"
              ? "Service momentanément indisponible"
              : "Vous êtes hors ligne"}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  banner: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 9999,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingBottom: 8,
    paddingHorizontal: 16,
  },
  text: {
    fontSize: 13,
    fontFamily: "DMSans_500Medium",
  },
});
