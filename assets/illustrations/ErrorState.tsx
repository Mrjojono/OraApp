import Svg, { Circle, Path, Rect, G } from "react-native-svg";

interface Props {
  size?: number;
}

export function ErrorIllus({ size = 200 }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 200 200" fill="none">
      <Circle cx="100" cy="100" r="90" fill="#1A1A1A" />
      <Rect
        x="70"
        y="55"
        width="60"
        height="60"
        rx="8"
        fill="#3A2A1A"
        stroke="#FF453A"
        strokeWidth="2"
        opacity="0.8"
      />
      <Path
        d="M100 72v18"
        stroke="#FF453A"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <Circle cx="100" cy="100" r="3" fill="#FF453A" />
      <Path
        d="M85 135h30"
        stroke="#4A4A4E"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <Path
        d="M75 142h50"
        stroke="#4A4A4E"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <G opacity="0.15">
        <Circle cx="100" cy="130" r="25" fill="#FF453A" />
      </G>
    </Svg>
  );
}
