import { Text, StyleSheet } from "react-native";
import { WifiOff } from "lucide-react-native";
import { FadeInDown, FadeOutUp } from "react-native-reanimated";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens } from "@/lib/tokens";
import { useNetworkStatus } from "@/hooks/useNetworkStatus";

export function OfflineBanner() {
  const { isConnected } = useNetworkStatus();
  const insets = useSafeAreaInsets();

  if (isConnected) return null;

  return (
    <Animated.View
      entering={FadeInDown.duration(300)}
      exiting={FadeOutUp.duration(300)}
      style={[styles.banner, { paddingTop: insets.top }]}
    >
      <WifiOff size={16} color="#FFF" />
      <Text style={styles.text}>Vous êtes hors ligne</Text>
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
    backgroundColor: tokens.negative,
    paddingBottom: 8,
    paddingHorizontal: 16,
  },
  text: {
    fontSize: 13,
    fontFamily: "DMSans_500Medium",
    color: "#FFFFFF",
  },
});
