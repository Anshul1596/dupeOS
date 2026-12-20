import React, { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { springs } from '../../motion/springs';
import { haptics } from '../../motion/haptics';
import { theme } from '../../theme/theme';

/**
 * Transition 10 — Liquid heart.
 *
 * Favouriting fills the heart like liquid rising inside glass: a red
 * heart is clipped by a rising fill level while the whole icon does a
 * squash-and-pop spring. Unfavouriting drains it back down.
 */
export default function LiquidHeart({
  active,
  onChange,
  size = 26,
}: {
  active: boolean;
  onChange: (v: boolean) => void;
  size?: number;
}) {
  const fill = useSharedValue(active ? 1 : 0);
  const pop = useSharedValue(1);

  useEffect(() => {
    fill.value = withSpring(active ? 1 : 0, springs.liquid);
  }, [active, fill]);

  const fillStyle = useAnimatedStyle(() => ({
    height: `${interpolate(fill.value, [0, 1], [0, 100])}%`,
  }));
  const popStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pop.value }],
  }));

  return (
    <Pressable
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel={active ? 'Remove from favourites' : 'Add to favourites'}
      onPress={() => {
        haptics.success();
        pop.value = withSequence(
          withSpring(0.78, springs.stiff),
          withSpring(1.22, springs.bouncy),
          withSpring(1, springs.bouncy)
        );
        onChange(!active);
      }}
    >
      <Animated.View style={[{ width: size, height: size }, popStyle]}>
        <Ionicons name="heart-outline" size={size} color="rgba(255,255,255,0.75)" />
        <View style={[styles.clip, { width: size, height: size }]}>
          <Animated.View style={[styles.rise, fillStyle]}>
            <View style={{ position: 'absolute', bottom: 0 }}>
              <Ionicons name="heart" size={size} color={theme.colors.systemPink} />
            </View>
          </Animated.View>
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  clip: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  rise: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    overflow: 'hidden',
  },
});
