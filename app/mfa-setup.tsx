import { useState, useEffect } from "react";
import { View, Text, Switch, Pressable, StyleSheet } from "react-native";
import { ShieldCheck, Smartphone, Mail } from "lucide-react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens } from "@/lib/tokens";
import { BackLink } from "@/components/ui/back-button";

const MFA_ENABLED_KEY = "mfaEnabled";
const MFA_METHOD_KEY = "mfaMethod";

export default function MfaSetupPage() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [enabled, setEnabled] = useState(false);
  const [method, setMethod] = useState<"sms" | "email">("sms");
  useEffect(() => {
    (async () => {
      const e = await AsyncStorage.getItem(MFA_ENABLED_KEY);
      const m = await AsyncStorage.getItem(MFA_METHOD_KEY);
      setEnabled(e === "true");
      if (m === "sms" || m === "email") setMethod(m);
    })();
  }, []);

  const toggleEnabled = (val: boolean) => {
    setEnabled(val);
    AsyncStorage.setItem(MFA_ENABLED_KEY, val ? "true" : "false");
  };

  const selectMethod = (m: "sms" | "email") => {
    setMethod(m);
    AsyncStorage.setItem(MFA_METHOD_KEY, m);
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <BackLink onPress={() => router.back()} />
        <Text style={styles.title}>Double authentification</Text>
        <View style={{ width: 60 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.infoCard}>
          <ShieldCheck size={20} color={tokens.accent} />
          <Text style={styles.infoText}>
            Ajoutez une couche de sécurité supplémentaire à votre compte. Un code
            unique vous sera envoyé à chaque connexion.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Statut</Text>
          <View style={styles.row}>
            <ShieldCheck size={18} color={tokens.accent} />
            <Text style={styles.label}>Activer la double authentification</Text>
            <Switch
              value={enabled}
              onValueChange={toggleEnabled}
              trackColor={{ false: tokens.outline, true: tokens.accent }}
              thumbColor={enabled ? "#FFF" : tokens.onSurfaceVariant}
              ios_backgroundColor={tokens.outline}
            />
          </View>
        </View>

        {enabled && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Méthode de réception</Text>

            <Pressable
              onPress={() => selectMethod("sms")}
              style={({ pressed }) => [
                styles.row,
                pressed && styles.rowPressed,
              ]}
            >
              <Smartphone size={18} color={method === "sms" ? tokens.accent : tokens.onSurfaceVariant} />
              <View style={styles.col}>
                <Text style={styles.label}>Par SMS</Text>
                <Text style={styles.hint}>Recevoir un code par message texte</Text>
              </View>
              {method === "sms" && <ShieldCheck size={16} color={tokens.accent} />}
            </Pressable>

            <Pressable
              onPress={() => selectMethod("email")}
              style={({ pressed }) => [
                styles.row,
                pressed && styles.rowPressed,
              ]}
            >
              <Mail size={18} color={method === "email" ? tokens.accent : tokens.onSurfaceVariant} />
              <View style={styles.col}>
                <Text style={styles.label}>Par e-mail</Text>
                <Text style={styles.hint}>Recevoir un code par courrier électronique</Text>
              </View>
              {method === "email" && <ShieldCheck size={16} color={tokens.accent} />}
            </Pressable>
          </View>
        )}

        {enabled && (
          <Text style={styles.footer}>
            La configuration sera effective une fois connecté au serveur.
          </Text>
        )}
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
  infoCard: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: tokens.accent + "12",
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
  },
  infoText: {
    flex: 1,
    fontFamily: "DMSans_400Regular",
    fontSize: 12,
    color: tokens.onSurfaceVariant,
    lineHeight: 18,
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
  col: {
    flex: 1,
  },
  label: {
    fontSize: 15,
    fontFamily: "DMSans_500Medium",
    color: tokens.onSurface,
    flex: 1,
  },
  hint: {
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    color: tokens.onSurfaceVariant,
    marginTop: 2,
  },
  footer: {
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    color: tokens.onSurfaceVariant,
    textAlign: "center",
    marginTop: 8,
    lineHeight: 18,
    paddingHorizontal: 16,
  },
});
