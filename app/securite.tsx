import { View, Text, Pressable, StyleSheet } from "react-native";
import { ScanFace, Lock, ShieldCheck, ChevronRight } from "lucide-react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens } from "@/lib/tokens";
import { BackLink } from "@/components/ui/back-button";

export default function SecuritePage() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <BackLink onPress={() => router.back()} />
        <Text style={styles.title}>Sécurité</Text>
        <View style={{ width: 60 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Mot de passe</Text>
          <Pressable
            onPress={() => router.push("/change-password" as any)}
            style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
          >
            <Lock size={18} color={tokens.onSurfaceVariant} />
            <Text style={styles.label}>Modifier le mot de passe</Text>
            <ChevronRight size={16} color={tokens.muted} style={styles.arrow} />
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Authentification</Text>

          <Pressable
            onPress={() => router.push("/auth-methods" as any)}
            style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
          >
            <ScanFace size={18} color={tokens.accent} />
            <Text style={styles.label}>Méthode de verrouillage</Text>
            <ChevronRight size={16} color={tokens.muted} style={styles.arrow} />
          </Pressable>

          <Pressable
            onPress={() => router.push("/mfa-setup" as any)}
            style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
          >
            <ShieldCheck size={18} color={tokens.accent} />
            <Text style={styles.label}>Double authentification (MFA)</Text>
            <ChevronRight size={16} color={tokens.muted} style={styles.arrow} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: tokens.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingRight: 16,
    paddingBottom: 4,
  },
  title: {
    fontSize: 17,
    fontFamily: "DMSans_600SemiBold",
    color: tokens.onSurface,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 8,
    gap: 12,
  },
  card: {
    backgroundColor: tokens.surface,
    borderRadius: 12,
    paddingVertical: 4,
  },
  cardTitle: {
    fontSize: 13,
    fontFamily: "DMSans_500Medium",
    color: tokens.onSurfaceVariant,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 4,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  rowPressed: {
    backgroundColor: tokens.accentContainer,
    borderRadius: 8,
  },
  label: {
    fontSize: 15,
    fontFamily: "DMSans_500Medium",
    color: tokens.onSurface,
    flex: 1,
  },
  arrow: {
    marginLeft: "auto",
  },
});
