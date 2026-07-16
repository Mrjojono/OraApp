import { View, Text, Switch, ActivityIndicator, StyleSheet } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { Bell, BadgeCheck, Settings, Megaphone } from "lucide-react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens } from "@/lib/tokens";
import { BackLink } from "@/components/ui/back-button";
import { usePreferences, useUpdatePreferences } from "@/queries/usePreferences";

const NOTIF_TYPES: { key: string; label: string; icon: typeof Bell }[] = [
  { key: "SCORE_CHANGE", label: "Variation de score", icon: BadgeCheck },
  { key: "ADVICE", label: "Recommandations", icon: Bell },
  { key: "ELIGIBILITY", label: "Éligibilité", icon: Bell },
  { key: "EDUCATIONAL", label: "Contenu éducatif", icon: Bell },
  { key: "WEEKLY_DIGEST", label: "Résumé hebdomadaire", icon: Bell },
  { key: "SYSTEM", label: "Notifications système", icon: Settings },
  { key: "ADMIN_BROADCAST", label: "Annonces", icon: Megaphone },
];

export default function NotificationPrefsPage() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { data: prefs, isLoading } = usePreferences();
  const updatePrefs = useUpdatePreferences();

  const pushEnabled = prefs?.pushEnabled ?? true;
  const types = prefs?.types ?? {};

  const handlePushToggle = (val: boolean) => {
    updatePrefs.mutate({ pushEnabled: val });
  };

  const handleTypeToggle = (key: string, val: boolean) => {
    updatePrefs.mutate({ types: { [key]: val } });
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <BackLink onPress={() => router.back()} />
        <Text style={styles.title}>Préférences notifications</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {isLoading ? (
          <ActivityIndicator size="small" color={tokens.muted} style={{ marginTop: 40 }} />
        ) : (
          <View style={styles.card}>
            <View style={styles.row}>
              <Bell size={18} color={tokens.accent} />
              <Text style={styles.label}>Notifications push</Text>
              <Switch
                value={pushEnabled}
                onValueChange={handlePushToggle}
                trackColor={{ false: tokens.outline, true: tokens.accent }}
                thumbColor={pushEnabled ? "#FFF" : tokens.onSurfaceVariant}
                ios_backgroundColor={tokens.outline}
              />
            </View>

            {pushEnabled && (
              <View style={styles.divider} />
            )}

            {pushEnabled && NOTIF_TYPES.map((t) => {
              const Icon = t.icon;
              const enabled = types[t.key] ?? true;
              return (
                <View key={t.key} style={[styles.row, styles.subRow]}>
                  <Icon size={16} color={tokens.onSurfaceVariant} />
                  <Text style={styles.subLabel}>{t.label}</Text>
                  <Switch
                    value={enabled}
                    onValueChange={(val) => handleTypeToggle(t.key, val)}
                    trackColor={{ false: tokens.outline, true: tokens.accent }}
                    thumbColor={enabled ? "#FFF" : tokens.onSurfaceVariant}
                    ios_backgroundColor={tokens.outline}
                  />
                </View>
              );
            })}
          </View>
        )}

        <Text style={styles.footer}>
          Ces préférences sont synchronisées avec votre compte.
        </Text>
      </ScrollView>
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
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  title: {
    fontSize: 17,
    fontFamily: "DMSans_600SemiBold",
    color: tokens.onSurface,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: tokens.surface,
    borderRadius: 12,
    paddingVertical: 4,
    marginTop: 8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  subRow: {
    paddingLeft: 44,
    paddingVertical: 10,
  },
  label: {
    fontSize: 15,
    fontFamily: "DMSans_500Medium",
    color: tokens.onSurface,
    flex: 1,
  },
  subLabel: {
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
    color: tokens.onSurfaceVariant,
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: tokens.outline,
    marginHorizontal: 16,
    opacity: 0.3,
  },
  footer: {
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    color: tokens.onSurfaceVariant,
    textAlign: "center",
    marginTop: 24,
    lineHeight: 18,
  },
});
