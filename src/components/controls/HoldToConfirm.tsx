import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  cancelAnimation,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { springs } from '../../motion/springs';
import { haptics } from '../../motion/haptics';
import { theme } from '../../theme/theme';

/**
 * Transition 02 — Hold to confirm.
 *
 * Destructive actions are not one tap: press and hold while a fill
 * sweeps across the button; release early and it drains back.
 * Completing the hold fires onConfirm with a success haptic.
 */
export default function HoldToConfirm({
  label,
  icon,
  onConfirm,
  holdMs = 900,
  color = theme.colors.danger,
}: {
  label: string;
  icon?: keyof typeof Ionicons.glyphMap;
  onConfirm: () => void;
  holdMs?: number;
  color?: string;
}) {
  const fill = useSharedValue(0);
  const scale = useSharedValue(1);

  const confirm = () => {
    haptics.success();
    onConfirm();
    fill.value = withSpring(0, springs.gentle);
  };

  const fillStyle = useAnimatedStyle(() => ({
    width: `${fill.value * 100}%`,
  }));
  const wrapStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Pressable
      onPressIn={() => {
        haptics.warning();
        scale.value = withSpring(0.97, springs.snappy);
        fill.value = withTiming(1, { duration: holdMs }, (finished) => {
          if (finished) runOnJS(confirm)();
        });
      }}
      onPressOut={() => {
        scale.value = withSpring(1, springs.bouncy);
        if (fill.value < 1) {
          cancelAnimation(fill);
          fill.value = withSpring(0, springs.gentle);
        }
      }}
    >
      <Animated.View style={[styles.button, wrapStyle]}>
        <Animated.View style={[styles.fill, { backgroundColor: color }, fillStyle]} />
        <View style={styles.row}>
          {icon && <Ionicons name={icon} size={17} color="#fff" style={{ marginRight: 8 }} />}
          <Text style={styles.label}>{label}</Text>
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 16,
    borderCurve: 'continuous',
    overflow: 'hidden',
    backgroundColor: 'rgba(255,69,58,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,69,58,0.45)',
  },
  fill: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    opacity: 0.85,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
  },
  label: { color: '#fff', fontSize: 15, fontWeight: '600' },
});
