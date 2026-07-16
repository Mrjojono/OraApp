import { View, Text, Pressable, Switch, StyleSheet, ActivityIndicator, Modal, TextInput, TouchableOpacity } from "react-native";
import { ScanFace, Lock, ShieldCheck, ChevronRight, Mail, Smartphone, AlertCircle } from "lucide-react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useState } from "react";
import { tokens } from "@/lib/tokens";
import { BackLink } from "@/components/ui/back-button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useMfaStatus, useDisableMfa } from "@/queries/useMfa";

export default function SecuritePage() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const { data: mfaStatus, isLoading: statusLoading } = useMfaStatus();
  const disableMfaMutation = useDisableMfa();

  const isEnabled = mfaStatus?.enabled ?? false;
  const activeMethod = mfaStatus?.method ?? null;

  const [showMethodPicker, setShowMethodPicker] = useState(false);
  const [showDisableModal, setShowDisableModal] = useState(false);
  const [disablePassword, setDisablePassword] = useState("");
  const [error, setError] = useState("");

  const handleToggle = (val: boolean) => {
    setError("");
    if (val) {
      setShowMethodPicker(true);
    } else {
      setShowDisableModal(true);
    }
  };

  const handleSelectMethod = (method: "email" | "totp") => {
    setShowMethodPicker(false);
    router.push(`/mfa-setup?method=${method}`);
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

          <View style={styles.mfaRow}>
            <ShieldCheck size={18} color={tokens.accent} />
            <View style={styles.mfaTexts}>
              <Text style={styles.label} numberOfLines={1}>Double authentification (MFA)</Text>
              <Text style={styles.hint}>
                {isEnabled
                  ? activeMethod === "EMAIL"
                    ? "Code par email"
                    : "Application TOTP"
                  : "Non activée"}
              </Text>
            </View>
            {statusLoading ? (
              <ActivityIndicator size="small" color={tokens.accent} />
            ) : (
              <Switch
                value={isEnabled}
                onValueChange={handleToggle}
                trackColor={{ false: tokens.outline, true: tokens.accent }}
                thumbColor={isEnabled ? tokens.onAccent : tokens.onSurfaceVariant}
                ios_backgroundColor={tokens.outline}
              />
            )}
          </View>

          {isEnabled && (
            <Pressable
              onPress={() => router.push(`/mfa-setup?method=${activeMethod === "EMAIL" ? "email" : "totp"}`)}
              style={({ pressed }) => [styles.gererRow, pressed && styles.rowPressed]}
            >
              {activeMethod === "EMAIL" ? (
                <Mail size={18} color={tokens.onSurfaceVariant} />
              ) : (
                <Smartphone size={18} color={tokens.onSurfaceVariant} />
              )}
              <Text style={styles.label}>
                {activeMethod === "EMAIL" ? "Gérer le code par email" : "Gérer l'application"}
              </Text>
              <ChevronRight size={16} color={tokens.muted} style={styles.arrow} />
            </Pressable>
          )}
        </View>

        {error ? (
          <Alert icon={AlertCircle} variant="destructive">
            <AlertTitle>Erreur</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : null}
      </View>

      {/* Method picker modal */}
      <Modal visible={showMethodPicker} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Choisir la méthode</Text>
            <Text style={styles.modalDesc}>
              Sélectionnez comment vous voulez vérifier votre identité.
            </Text>

            <TouchableOpacity
              onPress={() => handleSelectMethod("email")}
              style={styles.methodOption}
            >
              <View style={[styles.methodIcon, { backgroundColor: tokens.accent + "15" }]}>
                <Mail size={22} color={tokens.accent} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.methodOptionTitle}>Code par email</Text>
                <Text style={styles.methodOptionDesc}>Recevez un code à 6 chiffres par email</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleSelectMethod("totp")}
              style={styles.methodOption}
            >
              <View style={[styles.methodIcon, { backgroundColor: tokens.accent + "15" }]}>
                <Smartphone size={22} color={tokens.accent} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.methodOptionTitle}>Application d'authentification</Text>
                <Text style={styles.methodOptionDesc}>Google Authenticator, Authy...</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setShowMethodPicker(false)}
              style={styles.modalCancelBtn}
            >
              <Text style={styles.modalCancelText}>Annuler</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Disable modal */}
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
                style={styles.modalCancelAction}
              >
                <Text style={styles.modalCancelText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleDisable}
                disabled={disableMfaMutation.isPending}
                style={[styles.modalConfirm, disableMfaMutation.isPending && { opacity: 0.5 }]}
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
  mfaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    height: 90,
    paddingVertical: 25,
    paddingHorizontal: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: tokens.outline + "30",
  },
  mfaTexts: {
    flex: 1,
    justifyContent: "center",
  },
  gererRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: tokens.outline + "30",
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
    marginTop: 1,
  },
  arrow: {
    marginLeft: "auto",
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
  methodOption: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 14,
    borderRadius: 12,
    backgroundColor: tokens.background,
    borderWidth: 1,
    borderColor: tokens.outline + "30",
  },
  methodIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  methodOptionTitle: {
    fontSize: 14,
    fontFamily: "DMSans_600SemiBold",
    color: tokens.onSurface,
  },
  methodOptionDesc: {
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    color: tokens.onSurfaceVariant,
    marginTop: 2,
  },
  modalCancelBtn: {
    alignItems: "center",
    paddingVertical: 12,
    marginTop: 4,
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
  modalCancelAction: {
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
