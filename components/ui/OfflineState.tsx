import { View, Text } from "react-native";
import { WifiOff } from "lucide-react-native";
import { tokens } from "@/lib/tokens";

interface OfflineStateProps {
  illustration?: React.ReactNode;
}

export function OfflineState({ illustration }: OfflineStateProps) {
  return (
    <View className="flex-1 items-center justify-center px-8 py-20">
      {illustration ? (
        <View className="mb-6 opacity-80">{illustration}</View>
      ) : (
        <View className="mb-6 w-40 h-40 rounded-full bg-[#1A1A1A] items-center justify-center">
          <WifiOff size={64} color={tokens.onSurfaceVariant} />
        </View>
      )}
      <Text className="text-foreground text-lg font-semibold text-center mb-1">
        Vous êtes hors ligne
      </Text>
      <Text className="text-muted-foreground text-sm text-center leading-5 max-w-xs">
        Certaines fonctionnalités ne sont pas disponibles sans connexion.
        Rétablissez votre connexion pour continuer.
      </Text>
    </View>
  );
}
