import { Pressable, StyleSheet, Text, View } from "react-native";
import { Banknote, ChevronRight } from "lucide-react-native";
import { tokens } from "@/lib/tokens";

interface Props {
  onPress: () => void;
}

export function EligibilityPromoCard({ onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.iconBox}>
        <Banknote size={28} color={tokens.accent} />
      </View>
      <View style={styles.textCol}>
        <Text style={styles.title}>Découvrez nos produits bancaires</Text>
        <Text style={styles.desc}>
          Vérifiez votre éligibilité à nos produits d'épargne, cartes et crédits
          en quelques clics.
        </Text>
      </View>
      <ChevronRight size={20} color={tokens.onSurfaceVariant} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: tokens.surface,
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: tokens.outline,
  },
  pressed: { opacity: 0.7 },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: tokens.accentContainer,
    alignItems: "center",
    justifyContent: "center",
  },
  textCol: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 15,
    color: tokens.onSurface,
  },
  desc: {
    fontFamily: "DMSans_500Medium",
    fontSize: 12,
    color: tokens.onSurfaceVariant,
    lineHeight: 16,
  },
});
