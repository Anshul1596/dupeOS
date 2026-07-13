import React from 'react';
import { StyleSheet, View, StyleProp, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { theme } from '../theme/theme';

type Props = {
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  radius?: number;
  intensity?: number; // blur strength, 0-100
};

/**
 * The reusable "liquid glass" surface used everywhere: app icons,
 * the dock, widgets, sheets. It layers:
 *  1. BlurView -> frosted background blur
 *  2. a soft white tint overlay -> the "milky" glass look
 *  3. a hairline border with higher opacity on top -> the glass edge highlight
 */
export default function GlassCard({ children, style, radius = theme.radius.card, intensity = 40 }: Props) {
  return (
    <View style={[{ borderRadius: radius, overflow: 'hidden' }, style]}>
      <BlurView intensity={intensity} tint="light" style={StyleSheet.absoluteFill} />
      <View
        style={[
          StyleSheet.absoluteFill,
          {
            backgroundColor: theme.colors.glassTint,
            borderRadius: radius,
          },
        ]}
      />
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          {
            borderRadius: radius,
            borderWidth: 1,
            borderColor: theme.colors.glassBorder,
          },
        ]}
      />
      {children}
    </View>
  );
}