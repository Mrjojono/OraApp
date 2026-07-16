import { useState, useEffect, useRef, useCallback } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ActivityIndicator,
  Modal,
  TouchableOpacity,
} from "react-native";
import { ShieldCheck, CheckCircle, AlertCircle, Copy, Eye, EyeOff, Mail, Smartphone } from "lucide-react-native";
import { useRouter, useLocalSearchParams, useFocusEffect } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens } from "@/lib/tokens";
import { BackLink } from "@/components/ui/back-button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useMfaStatus, useEnableMfa, useVerifyMfa, useDisableMfa, useEnableEmailMfa, useVerifyEmailMfa } from "@/queries/useMfa";

export default function MfaSetupPage() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { method: queryMethod } = useLocalSearchParams<{ method?: string }>();

  const { data: mfaStatus, isLoading: statusLoading } = useMfaStatus();
  const enableMfaMutation = useEnableMfa();
  const enableEmailMfaMutation = useEnableEmailMfa();
  const verifyMfaMutation = useVerifyMfa();
  const verifyEmailMfaMutation = useVerifyEmailMfa();
  const disableMfaMutation = useDisableMfa();

  const isEnabled = mfaStatus?.enabled ?? false;
  const activeMethod = mfaStatus?.method ?? null;

  const [secret, setSecret] = useState<string | null>(null);
  const [uri, setUri] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [showSecret, setShowSecret] = useState(false);
  const [showDisableModal, setShowDisableModal] = useState(false);
  const [disablePassword, setDisablePassword] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [enabling, setEnabling] = useState(false);

  const setupMode = queryMethod === "email" || queryMethod === "totp" ? queryMethod : null;

  const hasEnabledRef = useRef(false);

  // Reset state when screen gains focus (Expo Router keeps components mounted)
  useFocusEffect(
    useCallback(() => {
      hasEnabledRef.current = false;
      setSecret(null);
      setUri(null);
      setCode("");
      setEmailSent(false);
      setError("");
    }, [])
  );

  // Auto-enable on mount when arriving from method select
  useEffect(() => {
    if (!setupMode || isEnabled || hasEnabledRef.current) return;
    hasEnabledRef.current = true;
    let cancelled = false;
    (async () => {
      setEnabling(true);
      setError("");
      try {
        if (setupMode === "totp") {
          const result = await enableMfaMutation.mutateAsync();
          if (!cancelled) {
            setSecret(result.secret);
            setUri(result.uri);
          }
        } else {
          await enableEmailMfaMutation.mutateAsync();
          if (!cancelled) setEmailSent(true);
        }
      } catch (e: any) {
        if (!cancelled) {
          setError(e?.response?.data?.message || "Erreur lors de l'activation");
        }
      } finally {
        if (!cancelled) setEnabling(false);
      }
    })();
    return () => { cancelled = true; };
  }, [setupMode, isEnabled]);

  const handleVerify = async () => {
    if (code.length !== 6) {
      setError("Le code doit contenir 6 chiffres");
      return;
    }
    setError("");
    try {
      if (setupMode === "email") {
        await verifyEmailMfaMutation.mutateAsync(code);
      } else {
        await verifyMfaMutation.mutateAsync(code);
      }
      setSecret(null);
      setUri(null);
      setCode("");
      setEmailSent(false);
    } catch (e: any) {
      setError(e?.response?.data?.message || "Code invalide");
    }
  };

  const handleCopySecret = async () => {
    if (secret) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDisable = async () => {
    if (!disablePassword) {
      setError("Entrez votre mot de passe");
      return;
    }
    try {
      await disableMfaMutation.mutateAsync(disablePassword);
      setShowDisableModal(false);
      setDisablePassword("");
    } catch (e: any) {
      setError(e?.response?.data?.message || "Mot de passe invalide");
    }
  };

  // Loading state
  if (statusLoading) {
    return (
      <View style={[styles.screen, { paddingTop: insets.top }]}>
        <View style={styles.header}>
          <BackLink onPress={() => router.back()} />
          <Text style={styles.title}>Double authentification</Text>
          <View style={{ width: 60 }} />
        </View>
        <ActivityIndicator size="large" color={tokens.accent} style={{ marginTop: 40 }} />
      </View>
    );
  }

  // Enabling state (waiting for backend to send code / generate secret)
  if (enabling) {
    return (
      <View style={[styles.screen, { paddingTop: insets.top }]}>
        <View style={styles.header}>
          <BackLink onPress={() => router.back()} />
          <Text style={styles.title}>Double authentification</Text>
          <View style={{ width: 60 }} />
        </View>
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color={tokens.accent} />
          <Text style={styles.loadingText}>
            {setupMode === "email" ? "Envoi du code par email..." : "Génération du secret..."}
          </Text>
        </View>
      </View>
    );
  }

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

        {/* ===== MFA ALREADY ENABLED — show status ===== */}
        {isEnabled && !secret && (
          <View style={styles.card}>
            <View style={styles.row}>
              <CheckCircle size={18} color={tokens.positive} />
              <Text style={[styles.label, { color: tokens.positive }]}>
                Double authentification activée
              </Text>
            </View>
            <View style={[styles.row, { borderTopWidth: 0.5, borderTopColor: tokens.outline }]}>
              {activeMethod === "EMAIL" ? (
                <Mail size={18} color={tokens.accent} />
              ) : (
                <ShieldCheck size={18} color={tokens.accent} />
              )}
              <View style={{ flex: 1 }}>
                <Text style={styles.label}>
                  Méthode : {activeMethod === "EMAIL" ? "Code par email" : "Application TOTP"}
                </Text>
                <Text style={styles.hint}>
                  {activeMethod === "EMAIL"
                    ? "Un code sera envoyé à votre adresse email"
                    : "Google Authenticator, Authy, 1Password..."}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={() => setShowDisableModal(true)}
              style={styles.row}
            >
              <AlertCircle size={18} color={tokens.negative} />
              <Text style={[styles.label, { color: tokens.negative }]}>
                Désactiver le MFA
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* ===== NO METHOD PARAM — no MFA yet, redirect to selection ===== */}
        {!isEnabled && !setupMode && (
          <View style={styles.card}>
            <View style={styles.row}>
              <AlertCircle size={18} color={tokens.onSurfaceVariant} />
              <View style={{ flex: 1 }}>
                <Text style={styles.label}>Aucune double authentification</Text>
                <Text style={styles.hint}>Activez-la pour protéger votre compte.</Text>
              </View>
            </View>
          </View>
        )}

        {!isEnabled && !setupMode && (
          <TouchableOpacity
            onPress={() => router.push("/securite")}
            style={styles.enableBtn}
          >
            <Text style={styles.enableBtnText}>Choisir une méthode</Text>
          </TouchableOpacity>
        )}

        {/* ===== TOTP SETUP ===== */}
        {setupMode === "totp" && secret && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Configuration TOTP</Text>

            <View style={styles.stepRow}>
              <View style={styles.stepNum}><Text style={styles.stepNumText}>1</Text></View>
              <Text style={styles.stepText}>
                Ouvrez votre application d&apos;authentification
              </Text>
            </View>
            <Text style={styles.stepDetail}>
              Google Authenticator, Authy, 1Password ou une autre app compatible TOTP
            </Text>

            <View style={styles.stepRow}>
              <View style={styles.stepNum}><Text style={styles.stepNumText}>2</Text></View>
              <Text style={styles.stepText}>
                Ajoutez un compte avec le secret ci-dessous
              </Text>
            </View>

            <View style={styles.secretContainer}>
              <View style={styles.secretHeader}>
                <Text style={styles.secretLabel}>Secret</Text>
                <View style={styles.secretActions}>
                  <TouchableOpacity onPress={() => setShowSecret(!showSecret)} style={styles.secretAction}>
                    {showSecret ? (
                      <EyeOff size={16} color={tokens.onSurfaceVariant} />
                    ) : (
                      <Eye size={16} color={tokens.onSurfaceVariant} />
                    )}
                  </TouchableOpacity>
                  <TouchableOpacity onPress={handleCopySecret} style={styles.secretAction}>
                    {copied ? (
                      <CheckCircle size={16} color={tokens.positive} />
                    ) : (
                      <Copy size={16} color={tokens.accent} />
                    )}
                  </TouchableOpacity>
                </View>
              </View>
              <Text style={styles.secretValue} selectable>
                {showSecret ? secret : "••••••••••••••••"}
              </Text>
              {copied && <Text style={styles.copiedText}>Copié !</Text>}
            </View>

            <View style={styles.stepRow}>
              <View style={styles.stepNum}><Text style={styles.stepNumText}>3</Text></View>
              <Text style={styles.stepText}>
                Entrez le code à 6 chiffres généré par l&apos;app
              </Text>
            </View>

            <View style={styles.codeRow}>
              <TextInput
                value={code}
                onChangeText={setCode}
                placeholder="000000"
                placeholderTextColor={tokens.muted}
                style={styles.codeInput}
                keyboardType="number-pad"
                maxLength={6}
                autoFocus
              />
              <TouchableOpacity
                onPress={handleVerify}
                disabled={verifyMfaMutation.isPending || code.length !== 6}
                style={[
                  styles.verifyBtn,
                  (verifyMfaMutation.isPending || code.length !== 6) && styles.verifyBtnDisabled,
                ]}
              >
                {verifyMfaMutation.isPending ? (
                  <ActivityIndicator size="small" color={tokens.onAccent} />
                ) : (
                  <Text style={styles.verifyBtnText}>Activer</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* ===== EMAIL SETUP ===== */}
        {setupMode === "email" && emailSent && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Vérification par email</Text>

            <View style={styles.stepRow}>
              <View style={styles.stepNum}><Text style={styles.stepNumText}>1</Text></View>
              <Text style={styles.stepText}>
                Un code a été envoyé à votre adresse email
              </Text>
            </View>
            <Text style={styles.stepDetail}>
              Vérifiez votre boîte de réception (et les spams)
            </Text>

            <View style={styles.stepRow}>
              <View style={styles.stepNum}><Text style={styles.stepNumText}>2</Text></View>
              <Text style={styles.stepText}>
                Entrez le code à 6 chiffres pour activer
              </Text>
            </View>

            <View style={styles.codeRow}>
              <TextInput
                value={code}
                onChangeText={setCode}
                placeholder="000000"
                placeholderTextColor={tokens.muted}
                style={styles.codeInput}
                keyboardType="number-pad"
                maxLength={6}
                autoFocus
              />
              <TouchableOpacity
                onPress={handleVerify}
                disabled={verifyEmailMfaMutation.isPending || code.length !== 6}
                style={[
                  styles.verifyBtn,
                  (verifyEmailMfaMutation.isPending || code.length !== 6) && styles.verifyBtnDisabled,
                ]}
              >
                {verifyEmailMfaMutation.isPending ? (
                  <ActivityIndicator size="small" color={tokens.onAccent} />
                ) : (
                  <Text style={styles.verifyBtnText}>Activer</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        )}

        {error ? (
          <Alert icon={AlertCircle} variant="destructive">
            <AlertTitle>Erreur</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : null}
      </View>

      <Modal visible={showDisableModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Désactiver le MFA</Text>
            <Text style={styles.modalDesc}>
              Entrez votre mot de passe pour confirmer la désactivation.
            </Text>
            <TextInput
              value={disablePassword}
              onChangeText={setDisablePassword}
              placeholder="Mot de passe"
              placeholderTextColor={tokens.muted}
              style={styles.modalInput}
              secureTextEntry
              autoFocus
            />
            <View style={styles.modalActions}>
              <TouchableOpacity
                onPress={() => {
                  setShowDisableModal(false);
                  setDisablePassword("");
                  setError("");
                }}
                style={styles.modalCancel}
              >
                <Text style={styles.modalCancelText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleDisable}
                disabled={disableMfaMutation.isPending}
                style={styles.modalConfirm}
              >
                {disableMfaMutation.isPending ? (
                  <ActivityIndicator size="small" color={tokens.onAccent} />
                ) : (
                  <Text style={styles.modalConfirmText}>Désactiver</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  centerContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  loadingText: {
    fontSize: 14,
    color: tokens.onSurfaceVariant,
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
  enableBtn: {
    alignItems: "center",
    justifyContent: "center",
    height: 50,
    borderRadius: 8,
    backgroundColor: tokens.accent,
  },
  enableBtnText: {
    fontSize: 15,
    fontFamily: "DMSans_600SemiBold",
    color: tokens.onAccent,
  },
  stepRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 2,
  },
  stepNum: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: tokens.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  stepNumText: {
    fontSize: 12,
    fontFamily: "DMSans_700Bold",
    color: tokens.onAccent,
  },
  stepText: {
    flex: 1,
    fontSize: 13,
    fontFamily: "DMSans_500Medium",
    color: tokens.onSurface,
    lineHeight: 18,
  },
  stepDetail: {
    fontSize: 11,
    fontFamily: "DMSans_400Regular",
    color: tokens.onSurfaceVariant,
    paddingHorizontal: 48,
    paddingBottom: 4,
    lineHeight: 16,
  },
  secretContainer: {
    marginHorizontal: 16,
    marginTop: 8,
    padding: 14,
    borderRadius: 10,
    backgroundColor: tokens.background,
    borderWidth: 1,
    borderColor: tokens.outline,
  },
  secretHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  secretLabel: {
    fontSize: 11,
    fontFamily: "DMSans_500Medium",
    color: tokens.onSurfaceVariant,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  secretActions: {
    flexDirection: "row",
    gap: 12,
  },
  secretAction: {
    padding: 4,
  },
  secretValue: {
    fontSize: 16,
    fontFamily: "DMSans_600SemiBold",
    color: tokens.onSurface,
    letterSpacing: 2,
  },
  copiedText: {
    fontSize: 11,
    fontFamily: "DMSans_500Medium",
    color: tokens.positive,
    marginTop: 6,
  },
  codeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
  },
  codeInput: {
    flex: 1,
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: tokens.outline,
    backgroundColor: tokens.background,
    paddingHorizontal: 16,
    fontSize: 20,
    fontFamily: "DMSans_600SemiBold",
    color: tokens.onSurface,
    letterSpacing: 8,
    textAlign: "center",
  },
  verifyBtn: {
    height: 48,
    paddingHorizontal: 24,
    borderRadius: 8,
    backgroundColor: tokens.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  verifyBtnDisabled: {
    opacity: 0.5,
  },
  verifyBtnText: {
    fontSize: 14,
    fontFamily: "DMSans_600SemiBold",
    color: tokens.onAccent,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  modalCard: {
    width: "100%",
    backgroundColor: tokens.surface,
    borderRadius: 16,
    padding: 24,
    gap: 12,
  },
  modalTitle: {
    fontSize: 17,
    fontFamily: "DMSans_600SemiBold",
    color: tokens.onSurface,
  },
  modalDesc: {
    fontSize: 13,
    fontFamily: "DMSans_400Regular",
    color: tokens.onSurfaceVariant,
    lineHeight: 20,
  },
  modalInput: {
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: tokens.outline,
    backgroundColor: tokens.background,
    paddingHorizontal: 16,
    fontSize: 15,
    fontFamily: "DMSans_500Medium",
    color: tokens.onSurface,
    marginTop: 8,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
    marginTop: 8,
  },
  modalCancel: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  modalCancelText: {
    fontSize: 14,
    fontFamily: "DMSans_500Medium",
    color: tokens.onSurfaceVariant,
  },
  modalConfirm: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: tokens.negative,
  },
  modalConfirmText: {
    fontSize: 14,
    fontFamily: "DMSans_600SemiBold",
    color: "#FFF",
  },
});
