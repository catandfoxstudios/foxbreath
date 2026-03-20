// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolWeight, SymbolViewProps } from "expo-symbols";
import { ComponentProps } from "react";
import { OpaqueColorValue, type StyleProp, type TextStyle } from "react-native";

type IconMapping = Record<SymbolViewProps["name"], ComponentProps<typeof MaterialIcons>["name"]>;
type IconSymbolName = keyof typeof MAPPING;

/**
 * SF Symbols to Material Icons mappings for FoxBreath AI
 */
const MAPPING = {
  "house.fill": "home",
  "paperplane.fill": "send",
  "chevron.left.forwardslash.chevron.right": "code",
  "chevron.right": "chevron-right",
  "bubble.left.and.bubble.right.fill": "chat",
  "brain.head.profile": "psychology",
  "slider.horizontal.3": "tune",
  "square.and.arrow.up": "ios-share",
  "gearshape.fill": "settings",
  "trash.fill": "delete",
  "checkmark.circle.fill": "check-circle",
  "xmark.circle.fill": "cancel",
  "mic.fill": "mic",
  "arrow.clockwise": "refresh",
  "lock.shield.fill": "security",
  "doc.text.fill": "description",
  "star.fill": "star",
  "moon.fill": "dark-mode",
  "sun.max.fill": "light-mode",
  "info.circle.fill": "info",
  "arrow.down.circle.fill": "download",
  "arrow.up.circle.fill": "upload",
  "magnifyingglass": "search",
  "waveform": "graphic-eq",
  "person.fill": "person",
  "sparkles": "auto-awesome",
  "cpu": "memory",
  "externaldrive.fill": "storage",
  "chevron.left": "chevron-left",
  "plus": "add",
  "minus": "remove",
} as IconMapping;

export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}
