import Svg, { Circle, Path, Rect, G } from "react-native-svg";

interface Props {
  size?: number;
}

export function EmptyWallet({ size = 200 }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 200 200" fill="none">
      <Circle cx="100" cy="100" r="90" fill="#1A1A1A" />
      <Path
        d="M60 80h80v60a8 8 0 01-8 8H68a8 8 0 01-8-8V80z"
        fill="#242424"
        stroke="#4A4A4E"
        strokeWidth="2"
      />
      <Path
        d="M60 88h80v12H60z"
        fill="#2C2C2E"
      />
      <Circle cx="100" cy="110" r="10" fill="#34C759" opacity="0.15" />
      <Circle cx="100" cy="110" r="5" fill="#34C759" />
      <Path
        d="M130 72h16a6 6 0 016 6v10"
        stroke="#4A4A4E"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <Path
        d="M130 68v4"
        stroke="#A5A5A5"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <Path
        d="M80 130h28"
        stroke="#4A4A4E"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </Svg>
  );
}
