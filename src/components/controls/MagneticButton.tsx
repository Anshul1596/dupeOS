import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { springs, transform } from '../../motion/springs';
import { haptics } from '../../motion/haptics';

/**
 * Transition 03 — Magnetic button.
 *
 * On desktop this is a hover effect; on iOS the equivalent is touch:
 * the control is attracted toward your finger while you hold/drag it
 * (at a fraction of the finger's travel, so it feels tethered), grows
 * slightly, and springs back to rest on release. A tap still fires
 * onPress; dragging too far cancels, like a real iOS button.
 */
export default function MagneticButton({
  children,
  onPress,
  style,
  strength = 0.35,
  maxTravel = 26,
}: {
  children: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  strength?: number;
  maxTravel?: number;
}) {
  const tx = useSharedValue(0);
  const ty = useSharedValue(0);
  const scale = useSharedValue(1);

  const clamp = (v: number) => Math.max(-maxTravel, Math.min(maxTravel, v));

  const pan = Gesture.Pan()
    .minDistance(0)
    .onBegin(() => {
      scale.value = withSpring(1.06, springs.snappy);
    })
    .onUpdate((e) => {
      tx.value = clamp(e.translationX * strength);
      ty.value = clamp(e.translationY * strength);
    })
    .onEnd((e) => {
      const dist = Math.hypot(e.translationX, e.translationY);
      if (dist < 44 && onPress) {
        runOnJS(haptics.tick)();
        runOnJS(onPress)();
      }
    })
    .onFinalize(() => {
      tx.value = withSpring(0, springs.bouncy);
      ty.value = withSpring(0, springs.bouncy);
      scale.value = withSpring(1, springs.bouncy);
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: transform([{ translateX: tx.value }, { translateY: ty.value }, { scale: scale.value }]),
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>
    </GestureDetector>
  );
}
