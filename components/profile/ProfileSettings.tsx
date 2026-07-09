import { View, Text, Pressable, StyleSheet } from "react-native";
import { Bell, Eye, Info, Lock, ChevronRight } from "lucide-react-native";
import { useRouter } from "expo-router";
import { tokens } from "@/lib/tokens";

export default function ProfileSettings() {
  const router = useRouter();

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Paramètres</Text>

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
