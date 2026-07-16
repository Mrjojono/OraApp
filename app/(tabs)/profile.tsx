import { View, ScrollView, StyleSheet, RefreshControl } from "react-native";
import { useCallback, useState } from "react";
import { tokens } from "@/lib/tokens";
import { useNetworkStatus } from "@/hooks/useNetworkStatus";
import { OfflineState } from "@/components/ui/OfflineState";
import ProfileHeader from "@/components/profile/ProfileHeader";
import ProfileInfo from "@/components/profile/ProfileInfo";
import ProfileStats from "@/components/profile/ProfileStats";
import ProfileSettings from "@/components/profile/ProfileSettings";
import ProfileLogout from "@/components/profile/ProfileLogout";
import { useUserStats } from "@/queries/useUserStats";

export default function Profile() {
  const { isConnected, connectionStatus, recheck } = useNetworkStatus();
  const [refreshing, setRefreshing] = useState(false);
  const { data: stats } = useUserStats();

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  if (!isConnected) {
    return <OfflineState variant={connectionStatus} onRetry={recheck} />;
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <ProfileHeader />
      <ProfileInfo />
      <ProfileStats
        deposits={stats?.deposits != null ? `${(stats.deposits / 1000).toFixed(0)}K F` : undefined}
        loans={stats?.loans != null ? `${(stats.loans / 1000).toFixed(0)}K F` : undefined}
        savings={stats?.savings != null ? `${(stats.savings / 1000).toFixed(0)}K F` : undefined}
        score={stats?.score != null ? `${stats.score}/100` : undefined}
      />
      <ProfileSettings />
      <ProfileLogout />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: tokens.background,
    paddingHorizontal: 16,
  },
  content: {
    paddingTop: 16,
    paddingBottom: 120,
    gap: 16,
  },
});
