import { useState } from "react";
import { View, Text, Pressable, ActivityIndicator } from "react-native";
import { WifiOff, CloudOff } from "lucide-react-native";
import { tokens } from "@/lib/tokens";
import type { ConnectionStatus } from "@/hooks/useNetworkStatus";

interface OfflineStateProps {
  illustration?: React.ReactNode;
  onRetry?: () => void;
  variant?: ConnectionStatus;
}

const CONTENT = {
  "no-network": {
    icon: WifiOff,
    title: "Vous êtes hors ligne",
    message:
      "Votre appareil n'est connecté à aucun réseau. Activez le WiFi ou les données mobiles pour continuer.",
  },
  "server-down": {
    icon: CloudOff,
    title: "Service indisponible",
    message:
      "Nos serveurs sont momentanément injoignables. Veuillez réessayer dans quelques instants.",
  },
  connected: {
    icon: WifiOff,
    title: "Connecté",
    message: "",
  },
} as const;

export function OfflineState({
  illustration,
  onRetry,
  variant = "no-network",
}: OfflineStateProps) {
  const [retrying, setRetrying] = useState(false);

  const handleRetry = async () => {
    if (!onRetry) return;
    setRetrying(true);
    await Promise.resolve();
    await onRetry();
    setRetrying(false);
  };

  if (variant === "connected") return null;

  return (
    <View className="flex-1 items-center justify-center px-8 py-16">
      {illustration ? (
        <View className="mb-6 opacity-80">{illustration}</View>
      ) : (
        (() => {
          const ICON = CONTENT[variant].icon;
          return (
            <View className="mb-6 w-40 h-40 rounded-full bg-[#1A1A1A] items-center justify-center">
              <ICON size={64} color={tokens.onSurfaceVariant} />
            </View>
          );
        })()
      )}
      <Text className="text-foreground text-lg font-semibold text-center mb-1">
        {CONTENT[variant].title}
      </Text>
      <Text className="text-muted-foreground text-sm text-center leading-5 max-w-xs">
        {CONTENT[variant].message}
      </Text>
      {onRetry && (
        <Pressable
          onPress={handleRetry}
          disabled={retrying}
          className="bg-primary px-6 py-3 rounded-xl active:opacity-80 mt-6 flex-row items-center gap-2"
        >
          {retrying ? (
            <ActivityIndicator size={18} color={tokens.onAccent} />
          ) : null}
          <Text className="text-primary-foreground font-semibold text-sm">
            {retrying ? "Vérification…" : "Réessayer"}
          </Text>
        </Pressable>
      )}
    </View>
  );
}
