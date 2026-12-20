import React, { useEffect } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { springs, transform } from '../../motion/springs';

/**
 * Transition 05 — Skeleton handoff.
 *
 * A shimmering placeholder that occupies the exact shape of the
 * incoming content. When the real content arrives it does not pop:
 * the skeleton fades/scales down while the content springs up from
 * slightly smaller — a handoff, not a swap.
 */
export function SkeletonBlock({
  style,
  radius = 14,
}: {
  style?: StyleProp<ViewStyle>;
  radius?: number;
}) {
  const shimmer = useSharedValue(0);

  useEffect(() => {
    shimmer.value = withRepeat(withTiming(1, { duration: 1100 }), -1, false);
  }, [shimmer]);

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: interpolate(shimmer.value, [0, 1], [-160, 320]) }],
  }));

  return (
    <View style={[styles.block, { borderRadius: radius, borderCurve: 'continuous' }, style]}>
      <Animated.View style={[StyleSheet.absoluteFill, shimmerStyle]}>
        <LinearGradient
          colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.22)', 'rgba(255,255,255,0)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ width: 160, height: '100%' }}
        />
      </Animated.View>
    </View>
  );
}

export function SkeletonHandoff({
  loading,
  skeleton,
  children,
}: {
  loading: boolean;
  skeleton: React.ReactNode;
  children: React.ReactNode;
}) {
  const progress = useSharedValue(loading ? 0 : 1);

  useEffect(() => {
    progress.value = withSpring(loading ? 0 : 1, springs.liquid);
  }, [loading, progress]);

  const skeletonStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 1], [1, 0]),
    transform: [{ scale: interpolate(progress.value, [0, 1], [1, 0.97]) }],
  }));
  const contentStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: transform([
      { scale: interpolate(progress.value, [0, 1], [0.96, 1]) },
      { translateY: interpolate(progress.value, [0, 1], [10, 0]) },
    ]),
  }));

  return (
    <View>
      {loading && (
        <Animated.View style={skeletonStyle} pointerEvents="none">
          {skeleton}
        </Animated.View>
      )}
      {!loading && <Animated.View style={contentStyle}>{children}</Animated.View>}
    </View>
  );
}

const styles = StyleSheet.create({
  block: {
    backgroundColor: 'rgba(255,255,255,0.13)',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
});
