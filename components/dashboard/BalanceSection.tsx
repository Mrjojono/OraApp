import { StyleSheet, View, Text } from "react-native";
import { tokens } from "@/lib/tokens";

interface Props {
  label?: string;
  amount?: string;
  changeText?: string;
  syncText?: string;
}

export function BalanceSection({
  label = "Solde disponible",
  amount,
  changeText,
  syncText = "Sync en cours…",
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.amount}>{amount ?? "—"}</Text>
      <View style={styles.row}>
        <Text style={styles.change}>{changeText ?? ""}</Text>
        {changeText ? <Text style={styles.sync}>{syncText}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 13, paddingBottom: 24, gap: 4 },
  label: {
    fontFamily: "DMSans_500Medium",
    fontSize: 13,
    color: "#8E8E93",
  },
  amount: {
    fontFamily: "PlayfairDisplay_700Bold",
    fontSize: 44,
    color: tokens.onSurface,
    letterSpacing: -1,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 4,
  },
  change: {
    fontFamily: "DMSans_500Medium",
    fontSize: 13,
    color: tokens.positive,
  },
  sync: {
    fontFamily: "DMSans_500Medium",
    fontSize: 11,
    color: tokens.muted,
  },
});
