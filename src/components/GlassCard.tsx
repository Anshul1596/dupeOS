import React from 'react';
import { StyleSheet, View, StyleProp, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../theme/theme';

type Props = {
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  radius?: number;
  intensity?: number; // blur strength, 0-100
  /** Optional colour wash blended into the glass (e.g. an "on" toggle). */
  tintColor?: string;
};

/**
 * Liquid Glass — the material the whole OS is built from.
 *
 * Layers, back to front:
 *  1. BlurView            — refracts/blurs whatever is behind the surface
 *  2. milky tint          — lifts the surface off the wallpaper
 *  3. specular gradient   — bright along the top edge, fading down,
 *                           like light catching the rim of real glass
 *  4. hairline border     — brighter at the top, the glass edge highlight
 *
 * Corners are continuous ("squircle") via borderCurve, matching iOS.
 */
export default function GlassCard({
  children,
  style,
  radius = theme.radius.card,
  intensity = 40,
  tintColor,
}: Props) {
  return (
    <View style={[{ borderRadius: radius, borderCurve: 'continuous', overflow: 'hidden' }, style]}>
      <BlurView intensity={intensity} tint="light" style={StyleSheet.absoluteFill} />
      <View
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: tintColor ?? theme.colors.glassTint, borderRadius: radius },
        ]}
      />
      <LinearGradient
        pointerEvents="none"
        colors={[theme.colors.glassSpecular, 'rgba(255,255,255,0.06)', 'rgba(255,255,255,0)']}
        locations={[0, 0.35, 0.7]}
        style={[StyleSheet.absoluteFill, { opacity: 0.5 }]}
      />
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          {
            borderRadius: radius,
            borderCurve: 'continuous',
            borderWidth: 1,
            borderColor: theme.colors.glassBorder,
            borderTopColor: theme.colors.glassBorderBright,
          },
        ]}
      />
      {children}
    </View>
  );
}

/** Alias that reads better in new code. */
export const LiquidGlass = GlassCard;
