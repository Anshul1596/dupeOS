import React, { useRef } from 'react';
import { StyleSheet, Text, View, LayoutChangeEvent } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  clamp,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { springs, transform } from '../motion/springs';
import { haptics } from '../motion/haptics';

type Props = {
  value: number; // 0-1
  onChange: (v: number) => void;
  icon: keyof typeof Ionicons.glyphMap;
  /** Accessible label shown in the velocity tooltip. */
  label?: string;
};

/**
 * Transition 09 — Velocity tilt.
 *
 * The Control Center slider, rebuilt on shared values (no React state
 * round-trip per move). While dragging, a glass tooltip showing the
 * percentage floats beside the thumb and *tilts* in proportion to
 * drag velocity — flick fast and it leans hard, then springs upright
 * as you slow down, like a physical tag on a string.
 */
export default function GlassSlider({ value, onChange, icon, label }: Props) {
  const fill = useSharedValue(value);
  const dragging = useSharedValue(0);
  const tilt = useSharedValue(0);
  const containerHeight = useRef(140);
  const lastDetent = useRef(Math.round(value * 10));

  React.useEffect(() => {
    if (!dragging.value) fill.value = withSpring(value, springs.snappy);
  }, [value, fill, dragging]);

  const commit = (v: number) => {
    onChange(v);
    const detent = Math.round(v * 10);
    if (detent !== lastDetent.current) {
      lastDetent.current = detent;
      haptics.select();
    }
  };

  const pan = Gesture.Pan()
    .onBegin((e) => {
      dragging.value = withSpring(1, springs.snappy);
      const h = containerHeight.current;
      fill.value = clamp(1 - e.y / h, 0, 1);
      runOnJS(commit)(fill.value);
    })
    .onUpdate((e) => {
      const h = containerHeight.current;
      fill.value = clamp(1 - e.y / h, 0, 1);
      // Lean the tooltip with vertical velocity (px/s -> degrees).
      tilt.value = clamp(-e.velocityY / 55, -18, 18);
      runOnJS(commit)(fill.value);
    })
    .onFinalize(() => {
      dragging.value = withSpring(0, springs.liquid);
      tilt.value = withSpring(0, springs.bouncy);
    });

  const fillStyle = useAnimatedStyle(() => ({
    height: `${fill.value * 100}%`,
  }));
  const tooltipStyle = useAnimatedStyle(() => ({
    opacity: dragging.value,
    transform: transform([
      { translateY: interpolate(fill.value, [0, 1], [52, -52]) },
      { rotate: `${tilt.value}deg` },
      { scale: interpolate(dragging.value, [0, 1], [0.7, 1]) },
    ]),
  }));

  return (
    <View style={styles.wrap}>
      <Animated.View style={[styles.tooltip, tooltipStyle]} pointerEvents="none">
        <Text style={styles.tooltipText}>
          {label ? `${label} ` : ''}
          {Math.round(value * 100)}%
        </Text>
      </Animated.View>
      <GestureDetector gesture={pan}>
        <View
          style={styles.track}
          onLayout={(e: LayoutChangeEvent) => {
            containerHeight.current = e.nativeEvent.layout.height;
          }}
        >
          <Animated.View style={[styles.fill, fillStyle]} />
          <View style={styles.iconWrap}>
            <Ionicons name={icon} size={18} color="#fff" />
          </View>
        </View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center' },
  tooltip: {
    position: 'absolute',
    top: '50%',
    zIndex: 5,
    backgroundColor: 'rgba(30,25,45,0.85)',
    borderRadius: 999,
    borderCurve: 'continuous',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    borderTopColor: 'rgba(255,255,255,0.6)',
  },
  tooltipText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  track: {
    width: 54,
    height: 140,
    borderRadius: 20,
    borderCurve: 'continuous',
    backgroundColor: 'rgba(255,255,255,0.15)',
    overflow: 'hidden',
    justifyContent: 'flex-end',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    borderTopColor: 'rgba(255,255,255,0.5)',
  },
  fill: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255,255,255,0.55)',
  },
  iconWrap: { alignItems: 'center', paddingBottom: 10 },
});
