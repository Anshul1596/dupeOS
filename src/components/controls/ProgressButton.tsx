import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { springs } from '../../motion/springs';
import { haptics } from '../../motion/haptics';
import { theme } from '../../theme/theme';

export type ProgressButtonState = 'idle' | 'working' | 'done';

/**
 * Transition 06 — Button to progress.
 *
 * The button itself becomes the progress indicator: on tap it morphs
 * (width springs down to a pill/circle), a fill sweeps across it as
 * work progresses, then it springs back open as a checkmark/"done"
 * state. No spinner floating next to a disabled button.
 */
export default function ProgressButton({
  label,
  doneLabel,
  state,
  onPress,
  durationMs = 1600,
}: {
  label: string;
  doneLabel: string;
  state: ProgressButtonState;
  onPress: () => void;
  durationMs?: number;
}) {
  const morph = useSharedValue(0); // 0 idle, 1 working, 2 done
  const fill = useSharedValue(0);
  const [measuredWidth, setMeasuredWidth] = useState(76);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (state === 'working') {
      morph.value = withSpring(1, springs.liquid);
      fill.value = 0;
      fill.value = withTiming(1, { duration: durationMs });
    } else if (state === 'done') {
      morph.value = withSpring(2, springs.bouncy);
      fill.value = withSpring(1, springs.snappy);
    } else {
      morph.value = withSpring(0, springs.liquid);
      fill.value = 0;
    }
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [state, durationMs, morph, fill]);

  const buttonStyle = useAnimatedStyle(() => ({
    width: interpolate(morph.value, [0, 1, 2], [measuredWidth, 76, measuredWidth]),
    transform: [{ scale: interpolate(morph.value, [0, 1, 2], [1, 0.96, 1]) }],
  }));
  const fillStyle = useAnimatedStyle(() => ({
    width: `${fill.value * 100}%`,
    opacity: interpolate(morph.value, [0, 0.4, 2], [0, 1, 0.35]),
  }));
  const labelStyle = useAnimatedStyle(() => ({
    opacity: interpolate(morph.value, [0, 0.5, 1.5, 2], [1, 0, 0, 1]),
  }));

  return (
    <Pressable
      disabled={state !== 'idle'}
      onPress={() => {
        haptics.tick();
        onPress();
      }}
      onLayout={(e) => {
        if (state === 'idle') setMeasuredWidth(Math.max(76, e.nativeEvent.layout.width));
      }}
    >
      <Animated.View style={[styles.button, buttonStyle]}>
        <Animated.View style={[styles.fill, fillStyle]} />
        <Animated.View style={[styles.row, labelStyle]}>
          {state === 'done' && (
            <Ionicons name="checkmark" size={15} color="#fff" style={{ marginRight: 4 }} />
          )}
          <Text style={styles.label}>{state === 'done' ? doneLabel : label}</Text>
        </Animated.View>
        {state === 'working' && (
          <View style={styles.row}>
            <Ionicons name="arrow-down" size={15} color="#fff" />
          </View>
        )}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 32,
    borderRadius: 999,
    borderCurve: 'continuous',
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    borderTopColor: 'rgba(255,255,255,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  fill: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    backgroundColor: theme.colors.systemBlue,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  label: { color: '#fff', fontSize: 14, fontWeight: '700' },
});
