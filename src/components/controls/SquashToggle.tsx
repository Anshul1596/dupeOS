import React, { useEffect } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { springs, transform } from '../../motion/springs';
import { haptics } from '../../motion/haptics';
import { theme } from '../../theme/theme';

/**
 * Transition 01 — Toggle squash.
 *
 * The knob does not just slide: while pressed it stretches toward its
 * destination (scaleX up, scaleY down — squash & stretch), and on
 * release it springs across and settles with a slight overshoot.
 * Track colour is interpolated from the same progress value, so the
 * whole control is one continuous motion.
 */
export default function SquashToggle({
  value,
  onChange,
  onColor = theme.colors.systemGreen,
}: {
  value: boolean;
  onChange: (v: boolean) => void;
  onColor?: string;
}) {
  const progress = useSharedValue(value ? 1 : 0);
  const pressed = useSharedValue(0);

  useEffect(() => {
    progress.value = withSpring(value ? 1 : 0, springs.snappy);
  }, [value, progress]);

  const trackStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      ['rgba(255,255,255,0.22)', onColor]
    ),
  }));

  const knobStyle = useAnimatedStyle(() => {
    // Stretch while pressed, in the direction of travel.
    const stretch = interpolate(pressed.value, [0, 1], [1, 1.35]);
    const squash = interpolate(pressed.value, [0, 1], [1, 0.82]);
    return {
      transform: transform([
        { translateX: interpolate(progress.value, [0, 1], [2, 22]) },
        { scaleX: stretch },
        { scaleY: squash },
      ]),
    };
  });

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      onPressIn={() => {
        pressed.value = withSpring(1, springs.stiff);
      }}
      onPressOut={() => {
        pressed.value = withSpring(0, springs.bouncy);
      }}
      onPress={() => {
        haptics.tick();
        onChange(!value);
      }}
      hitSlop={8}
    >
      <Animated.View style={[styles.track, trackStyle]}>
        <Animated.View style={[styles.knob, knobStyle]} />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  track: {
    width: 51,
    height: 31,
    borderRadius: 999,
    borderCurve: 'continuous',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    borderTopColor: 'rgba(255,255,255,0.5)',
  },
  knob: {
    width: 27,
    height: 27,
    borderRadius: 999,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
});
