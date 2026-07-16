import { View, Text, Pressable, StyleSheet } from "react-native";
import { Bell, Eye, Info, Lock, ChevronRight, ShieldAlert } from "lucide-react-native";
import { useRouter } from "expo-router";
import { tokens } from "@/lib/tokens";
import { useMfaStatus } from "@/queries/useMfa";

export default function ProfileSettings() {
  const router = useRouter();
  const { data: mfaStatus } = useMfaStatus();
  const mfaEnabled = mfaStatus?.enabled ?? false;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Paramètres</Text>

      {!mfaEnabled && (
        <Pressable
          onPress={() => router.push("/securite" as any)}
          style={({ pressed }) => [styles.warningBanner, pressed && styles.rowPressed]}
        >
          <ShieldAlert size={18} color={tokens.negative} />
          <View style={styles.warningContent}>
            <Text style={styles.warningTitle}>Activez la double authentification</Text>
            <Text style={styles.warningDesc}>
              Protégez votre compte avec un code de vérification supplémentaire.
            </Text>
          </View>
          <ChevronRight size={16} color={tokens.negative} />
        </Pressable>
      )}

      <Pressable
        onPress={() => router.push("/securite" as any)}
        style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
      >
        <Lock size={18} color={tokens.onSurfaceVariant} />
        <Text style={styles.label}>Sécurité</Text>
        <ChevronRight size={16} color={tokens.muted} style={styles.arrow} />
      </Pressable>

      <Pressable
        onPress={() => router.push("/notification-prefs" as any)}
        style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
      >
        <Bell size={18} color={tokens.onSurfaceVariant} />
        <Text style={styles.label}>Notifications</Text>
        <ChevronRight size={16} color={tokens.muted} style={styles.arrow} />
      </Pressable>

      <Pressable
        onPress={() => router.push("/confidentialite" as any)}
        style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
      >
        <Eye size={18} color={tokens.onSurfaceVariant} />
        <Text style={styles.label}>Confidentialité</Text>
        <ChevronRight size={16} color={tokens.muted} style={styles.arrow} />
      </Pressable>

      <Pressable
        onPress={() => router.push("/a-propos" as any)}
        style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
      >
        <Info size={18} color={tokens.onSurfaceVariant} />
        <Text style={styles.label}>À propos</Text>
        <ChevronRight size={16} color={tokens.muted} style={styles.arrow} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: tokens.surface,
    borderRadius: 8,
    paddingVertical: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    color: tokens.onSurface,
    marginBottom: 4,
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  warningBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginHorizontal: 8,
    marginVertical: 4,
    borderRadius: 10,
    backgroundColor: "rgba(255, 69, 58, 0.08)",
    borderWidth: 1,
    borderColor: "rgba(255, 69, 58, 0.2)",
  },
  warningContent: {
    flex: 1,
    gap: 2,
  },
  warningTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: tokens.negative,
  },
  warningDesc: {
    fontSize: 11,
    color: tokens.onSurfaceVariant,
    lineHeight: 16,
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
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: tokens.onSurface,
    flex: 1,
  },
  arrow: {
    marginLeft: "auto",
  },
});
