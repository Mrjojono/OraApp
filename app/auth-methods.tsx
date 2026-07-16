import { useState, useEffect } from "react";
import { View, Text, Switch, ActivityIndicator, StyleSheet } from "react-native";
import { ScanFace, FingerprintPattern, KeyRound, ShieldCheck } from "lucide-react-native";
import * as LocalAuthentication from "expo-local-authentication";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens } from "@/lib/tokens";
import { BackLink } from "@/components/ui/back-button";
import { useBiometricGate } from "@/hooks/useBiometricGate";

const AUTH_METHOD_KEY = "authMethod";

interface AuthMethod {
  key: string;
  label: string;
  icon: typeof ScanFace;
  available: boolean;
}

export default function AuthMethodsPage() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { isAvailable, isEnabled, enable, disable } = useBiometricGate();
  const [loading, setLoading] = useState(true);
  const [methods, setMethods] = useState<AuthMethod[]>([]);
  const [devicePin, setDevicePin] = useState(false);

  useEffect(() => {
    (async () => {
      const types = await LocalAuthentication.supportedAuthenticationTypesAsync();
      const level = await LocalAuthentication.getEnrolledLevelAsync();
      const hasPin =
        level === LocalAuthentication.SecurityLevel.SECRET ||
        level === LocalAuthentication.SecurityLevel.BIOMETRIC_WEAK;

      const detected: AuthMethod[] = [];
      if (types.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
        detected.push({
          key: "faceid",
          label: "Reconnaissance faciale",
          icon: ScanFace,
          available: true,
        });
      }
      if (types.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) {
        detected.push({
          key: "fingerprint",
          label: "Empreinte digitale",
          icon: FingerprintPattern,
          available: true,
        });
      }
      if (types.includes(LocalAuthentication.AuthenticationType.IRIS)) {
        detected.push({
          key: "iris",
          label: "Iris",
          icon: ScanFace,
          available: true,
        });
      }

      setMethods(detected);
      setDevicePin(hasPin);
      setLoading(false);
    })();
  }, []);

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <BackLink onPress={() => router.back()} />
        <Text style={styles.title}>Méthode de verrouillage</Text>
        <View style={{ width: 60 }} />
      </View>

      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator size="small" color={tokens.muted} style={{ marginTop: 40 }} />
        ) : (
          <>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Disponible sur votre appareil</Text>

              {methods.length > 0 && (
                <View style={styles.row}>
                  <ScanFace size={18} color={tokens.accent} />
                  <View style={styles.col}>
                    <Text style={styles.label}>Données biométriques</Text>
                    <Text style={styles.hint}>
                      {methods.map((m) => m.label).join(" / ")}
                    </Text>
                  </View>
                  <Switch
                    value={isEnabled}
                    onValueChange={(val) => (val ? enable() : disable())}
                    trackColor={{ false: tokens.outline, true: tokens.accent }}
                    thumbColor={isEnabled ? "#FFF" : tokens.onSurfaceVariant}
                    ios_backgroundColor={tokens.outline}
                  />
                </View>
              )}

              <View style={[styles.row, styles.rowBorder]}>
                <KeyRound size={18} color={devicePin ? tokens.accent : tokens.onSurfaceVariant} />
                <View style={styles.col}>
                  <Text style={styles.label}>Code PIN / Mot de passe</Text>
                  <Text style={styles.hint}>
                    {devicePin ? "Configuré sur l'appareil" : "Non configuré"}
                  </Text>
                </View>
                <ShieldCheck size={16} color={devicePin ? tokens.accent : tokens.muted} />
              </View>
            </View>

            <Text style={styles.footer}>
              Les méthodes disponibles dépendent de la sécurité configurée sur votre appareil
              (Paramètres → Sécurité → Verrouillage écran).
            </Text>
          </>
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
  rowBorder: {
    borderTopWidth: 0.5,
    borderTopColor: tokens.outline,
  },
  col: {
    flex: 1,
  },
  label: {
    fontSize: 15,
    fontFamily: "DMSans_500Medium",
    color: tokens.onSurface,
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
    marginTop: 24,
    lineHeight: 18,
    paddingHorizontal: 16,
  },
});
