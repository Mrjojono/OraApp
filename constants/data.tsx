import {
  Home,
  Wallet,
  User2,
  Banknote,
  ScrollText,
  Star,
  BookOpen,
} from "lucide-react-native";
import { View, Text } from "react-native";
import { tokens } from "@/lib/tokens";
const ICON_SIZE = 24;

const TabIcon = ({
  focused,
  color,
  icon: Icon,
  title,
}: {
  focused: boolean;
  color: string;
  icon: React.ComponentType<{
    size: number;
    color: string;
    strokeWidth: number;
  }>;
  title: string;
}) => (
  <View
    style={{
      width: 55,
      height: 50,
      borderRadius: 9,
      marginBottom: 10,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: focused ? "#34C75920" : "transparent",
      paddingVertical: 2,
    }}
  >
    <Icon size={ICON_SIZE} color={color} strokeWidth={2.5} />
    <Text
      style={{
        fontSize: 9,
        lineHeight: 13,
        fontFamily: "DMSans_500Medium",
        color,
        marginTop: 2,
      }}
      numberOfLines={1}
    >
      {title}
    </Text>
  </View>
);

export const tabs: AppTab[] = [
  {
    name: "index",
    title: "Home",
    icon: ({ focused, color }) => (
      <TabIcon focused={focused} color={color} icon={Home} title="Accueil" />
    ),
  },
  {
    name: "analysis",
    title: "Analysis",
    icon: ({ focused, color }) => (
      <TabIcon
        focused={focused}
        color={color}
        icon={Banknote}
        title="Analyse"
      />
    ),
  },
  {
    name: "education",
    title: "Education",
    icon: ({ focused, color }) => (
      <TabIcon
        focused={focused}
        color={color}
        icon={BookOpen}
        title="Éducation"
      />
    ),
  },
  {
    name: "score",
    title: "Score",
    icon: ({ focused, color }) => (
      <TabIcon focused={focused} color={color} icon={Star} title="Score" />
    ),
  },
  {
    name: "profile",
    title: "Profile",
    icon: ({ focused, color }) => (
      <TabIcon focused={focused} color={color} icon={User2} title="Profil" />
    ),
  },
];

export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  9: 36,
  10: 40,
  11: 44,
  12: 48,
  13: 52,
  14: 56,
  16: 64,
  18: 72,
  20: 80,
  24: 96,
  30: 120,
} as const;

export const components = {
  tabBar: {
    height: spacing[14],
    horizontalInset: spacing[5],
    radius: spacing[3],
    iconFrame: spacing[7],
  },
} as const;
