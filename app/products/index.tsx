import { useState, useMemo } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { useRouter, Stack } from "expo-router";
import { Search, SlidersHorizontal } from "lucide-react-native";
import { tokens } from "@/lib/tokens";
import { useProducts } from "@/queries/useEligibility";
import type { ProductListItem } from "@/types/eligibility";

const categoryLabels: Record<string, string> = {
  ALL: "Tous",
  ACCOUNT: "Comptes",
  CARD: "Cartes",
  LOAN: "Crédits",
};

export default function ProductsPage() {
  const router = useRouter();
  const { data: products, isLoading } = useProducts();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<string>("ALL");

  const filtered = useMemo(() => {
    let list = products ?? [];
    if (filter !== "ALL") {
      list = list.filter((p) => p.category === filter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.description ?? "").toLowerCase().includes(q),
      );
    }
    return list;
  }, [products, search, filter]);

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={tokens.accent} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Produits Bancaires" }} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.pageTitle}>Produits Bancaires</Text>

        <View style={styles.searchRow}>
          <Search size={16} color={tokens.muted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Rechercher un produit..."
            placeholderTextColor={tokens.muted}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <View style={styles.filterRow}>
          {Object.entries(categoryLabels).map(([key, label]) => {
            const active = filter === key;
            return (
              <Pressable
                key={key}
                onPress={() => setFilter(key)}
                style={[
                  styles.filterChip,
                  { backgroundColor: active ? tokens.accent : tokens.surface },
                ]}
              >
                <Text
                  style={[
                    styles.filterLabel,
                    { color: active ? tokens.onAccent : tokens.onSurfaceVariant },
                  ]}
                >
                  {label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.list}>
          {filtered.map((product) => (
            <ProductCard
              key={product.code}
              product={product}
              onPress={() => router.push(`/products/${product.code}`)}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

function ProductCard({
  product,
  onPress,
}: {
  product: ProductListItem;
  onPress: () => void;
}) {
  const icons: Record<string, string> = {
    ACCOUNT: "🏦",
    CARD: "💳",
    LOAN: "💰",
  };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.cardIconBox}>
        <Text style={styles.cardIcon}>{icons[product.category] ?? "📦"}</Text>
      </View>
      <View style={styles.cardBody}>
        <Text style={styles.cardName}>{product.name}</Text>
        <Text style={styles.cardDesc} numberOfLines={2}>
          {product.description}
        </Text>
        <View style={styles.cardTags}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>
              {categoryLabels[product.category]}
            </Text>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagTextAccent}>
              {product._count.rules} règles
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: tokens.background },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: tokens.background,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 120 },
  pageTitle: {
    fontSize: 22,
    fontWeight: "600",
    color: tokens.onSurface,
    fontFamily: "DMSans_600SemiBold",
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 20,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginHorizontal: 16,
    marginBottom: 12,
    height: 40,
    borderRadius: 10,
    backgroundColor: tokens.surface,
    paddingHorizontal: 12,
  },
  searchInput: {
    flex: 1,
    fontFamily: "DMSans_500Medium",
    fontSize: 13,
    color: tokens.onSurface,
    height: "100%",
  },
  filterRow: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  filterChip: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  filterLabel: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 13,
  },
  list: { gap: 12, paddingHorizontal: 16 },
  card: {
    flexDirection: "row",
    gap: 14,
    backgroundColor: tokens.surface,
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: tokens.outline,
  },
  pressed: { opacity: 0.7 },
  cardIconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: tokens.accentContainer,
    alignItems: "center",
    justifyContent: "center",
  },
  cardIcon: { fontSize: 22 },
  cardBody: { flex: 1, gap: 6 },
  cardName: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 15,
    color: tokens.onSurface,
  },
  cardDesc: {
    fontFamily: "DMSans_500Medium",
    fontSize: 12,
    color: tokens.onSurfaceVariant,
    lineHeight: 16,
  },
  cardTags: { flexDirection: "row", gap: 6, marginTop: 2 },
  tag: {
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 4,
    backgroundColor: tokens.accentContainer,
  },
  tagText: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 11,
    color: tokens.accent,
  },
  tagTextAccent: {
    fontFamily: "DMSans_600SemiBold",
    fontSize: 11,
    color: tokens.accent,
  },
});
