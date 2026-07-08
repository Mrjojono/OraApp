import Svg, { Circle, Path, Rect, G, Line } from "react-native-svg";

interface Props {
  size?: number;
}

export function NoData({ size = 200 }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 200 200" fill="none">
      <Circle cx="100" cy="100" r="90" fill="#1A1A1A" />
      <Rect
        x="50"
        y="60"
        width="100"
        height="80"
        rx="10"
        fill="#242424"
        stroke="#4A4A4E"
        strokeWidth="2"
      />
      <Line
        x1="65"
        y1="85"
        x2="135"
        y2="85"
        stroke="#4A4A4E"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <Line
        x1="65"
        y1="100"
        x2="115"
        y2="100"
        stroke="#4A4A4E"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <Line
        x1="65"
        y1="115"
        x2="95"
        y2="115"
        stroke="#4A4A4E"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <G opacity="0.3">
        <Line
          x1="140"
          y1="70"
          x2="155"
          y2="85"
          stroke="#34C759"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <Line
          x1="155"
          y1="70"
          x2="140"
          y2="85"
          stroke="#34C759"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </G>
      <Path
        d="M95 140h10"
        stroke="#A5A5A5"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </Svg>
  );
}
