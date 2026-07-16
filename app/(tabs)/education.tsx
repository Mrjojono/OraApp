import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  RefreshControl,
  Pressable,
} from "react-native";
import { useRouter } from "expo-router";
import { tokens } from "@/lib/tokens";
import { useNetworkStatus } from "@/hooks/useNetworkStatus";
import { OfflineState } from "@/components/ui/OfflineState";
import { useEducationPaths, useRecommendedLessons } from "@/queries/useEducation";
import { SkeletonList } from "@/components/ui/Skeleton";
import { ErrorState } from "@/components/ui/ErrorState";
import { EmptyState } from "@/components/ui/EmptyState";
import { RecoCard } from "@/components/education/RecoCard";
import { PathCard } from "@/components/education/PathCard";
import { EligibilityPromoCard } from "@/components/education/EligibilityPromoCard";

export default function Education() {
  const { isConnected, connectionStatus, recheck } = useNetworkStatus();
  const router = useRouter();
  const {
    data: paths,
    isLoading,
    error,
    refetch,
    isRefetching,
  } = useEducationPaths();
  const { data: recommended } = useRecommendedLessons();

  if (!isConnected) {
    return <OfflineState variant={connectionStatus} onRetry={recheck} />;
  }

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
        >
          <Text style={styles.pageTitle}>Éducation</Text>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recommandé pour vous</Text>
            <SkeletonList count={2} />
          </View>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Mes parcours</Text>
            <SkeletonList count={3} />
          </View>
        </ScrollView>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <ErrorState onRetry={refetch} />
      </View>
    );
  }

  if (!paths || paths.length === 0) {
    return (
      <View style={styles.container}>
        <EmptyState
          title="Aucun parcours disponible"
          description="Les parcours éducatifs apparaîtront ici bientôt."
          variant="data"
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
        }
      >
        <Text style={styles.pageTitle}>Éducation</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recommandé pour vous</Text>
          {recommended && recommended.length > 0 ? (
            recommended.map((reco, idx) => (
              <RecoCard
                key={reco.lessonId}
                recommendation={reco}
                highlighted={idx === 0}
                onPress={() =>
                  router.push(`/education/path/${paths.find((p) => p.title === reco.pathTitle)?.id}` as any)
                }
              />
            ))
          ) : (
            <Text style={styles.emptyText}>
              Aucune recommandation disponible pour le moment.
            </Text>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mes parcours</Text>
          {paths.map((path) => (
            <PathCard
              key={path.id}
              path={path}
              onPress={() =>
                router.push(`/education/path/${path.id}` as any)
              }
            />
          ))}
        </View>

        <View style={styles.section}>
          <EligibilityPromoCard onPress={() => router.push("/products")} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tokens.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: "600",
    color: tokens.onSurface,
    fontFamily: "DMSans_600SemiBold",
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 20,
  },
  section: {
    gap: 12,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: tokens.onSurface,
    fontFamily: "DMSans_600SemiBold",
  },
  emptyText: {
    fontFamily: "DMSans_400Regular",
    fontSize: 13,
    color: tokens.onSurfaceVariant,
    textAlign: "center",
    paddingVertical: 24,
  },
});
