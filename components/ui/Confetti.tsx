import { View, Dimensions, StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
  Extrapolation,
} from "react-native-reanimated";
import { useEffect, useMemo } from "react";

const SCREEN_H = Dimensions.get("window").width;

const COLORS = [
  "#34C759", "#FF9500", "#007AFF", "#FF2D55",
  "#AF52DE", "#FFD60A", "#5AC8FA", "#FF6482",
];

const COUNT = 14;

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 49311;
  return x - Math.floor(x);
}

interface Piece {
  x: number;
  startY: number;
  endY: number;
  w: number;
  h: number;
  color: string;
  rotDeg: number;
  driftX: number;
}

function generatePieces(): Piece[] {
  return Array.from({ length: COUNT }, (_, i) => {
    const r = (n: number) => seededRandom(i * 7 + n);
    return {
      x: r(1) * (Dimensions.get("window").width - 20),
      startY: -20,
      endY: SCREEN_H * 0.6 + r(2) * SCREEN_H * 0.3,
      w: 6 + r(3) * 6,
      h: 4 + r(4) * 6,
      color: COLORS[i % COLORS.length],
      rotDeg: 180 + r(5) * 540,
      driftX: (r(6) - 0.5) * 80,
    };
  });
}

function Particle({
  piece,
  progress,
}: {
  piece: Piece;
  progress: { value: number };
}) {
  const style = useAnimatedStyle(() => {
    const p = progress.value;
    const y = interpolate(p, [0, 1], [piece.startY, piece.endY], Extrapolation.CLAMP);
    const x = piece.x + piece.driftX * p;
    const rot = piece.rotDeg * p;
    const opacity = interpolate(p, [0, 0.1, 0.7, 1], [0, 1, 1, 0], Extrapolation.CLAMP);
    return {
      position: "absolute",
      left: x,
      top: y,
      width: piece.w,
      height: piece.h,
      borderRadius: 2,
      backgroundColor: piece.color,
      opacity,
      transform: [{ rotate: `${rot}deg` }],
    };
  });
  return <Animated.View style={style} />;
}

export function Confetti({ active }: { active: boolean }) {
  const progress = useSharedValue(0);
  const pieces = useMemo(() => generatePieces(), []);

  useEffect(() => {
    if (active) {
      progress.value = 0;
      progress.value = withTiming(1, { duration: 1200 });
    } else {
      progress.value = 0;
    }
  }, [active]);

  if (!active) return null;

  return (
    <View style={s.container} pointerEvents="none">
      {pieces.map((p, i) => (
        <Particle key={i} piece={p} progress={progress} />
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: "hidden",
  },
});
