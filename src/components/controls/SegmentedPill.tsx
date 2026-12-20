import React, { useState } from 'react';
import { LayoutChangeEvent, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { springs } from '../../motion/springs';
import { haptics } from '../../motion/haptics';
import { theme } from '../../theme/theme';

/**
 * Transition 04 — Tap pill glide.
 *
 * A segmented control where the selection is a glass pill that glides
 * (springs) between segments instead of each segment toggling its own
 * background. The pill stretches slightly mid-flight because the
 * spring overshoots — that overshoot is the whole effect.
 */
export default function SegmentedPill<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { label: string; value: T }[];
  value: T;
  onChange: (v: T) => void;
}) {
  const [width, setWidth] = useState(0);
  const index = Math.max(
    0,
    options.findIndex((o) => o.value === value)
  );
  const pillX = useSharedValue(0);

  const segmentWidth = width > 0 ? (width - 4) / options.length : 0;

  React.useEffect(() => {
    pillX.value = withSpring(index * segmentWidth, springs.liquid);
  }, [index, segmentWidth, pillX]);

  const pillStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: pillX.value }],
    width: segmentWidth,
  }));

  const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width);

  return (
    <View style={styles.track} onLayout={onLayout}>
      {segmentWidth > 0 && <Animated.View style={[styles.pill, pillStyle]} />}
      {options.map((option) => {
        const active = option.value === value;
        return (
          <Pressable
            key={option.value}
            style={styles.segment}
            onPress={() => {
              if (!active) haptics.select();
              onChange(option.value);
            }}
          >
            <Text style={[styles.label, active && styles.labelActive]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderRadius: 999,
    borderCurve: 'continuous',
    padding: 2,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    borderTopColor: 'rgba(255,255,255,0.45)',
  },
  pill: {
    position: 'absolute',
    top: 2,
    bottom: 2,
    left: 2,
    borderRadius: 999,
    borderCurve: 'continuous',
    backgroundColor: 'rgba(255,255,255,0.32)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    borderTopColor: 'rgba(255,255,255,0.7)',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  segment: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 7,
    zIndex: 1,
  },
  label: { color: theme.colors.textDim, fontSize: 14, fontWeight: '600' },
  labelActive: { color: '#fff' },
});
