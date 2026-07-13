import React, { useRef, useEffect } from 'react';
import { StyleSheet, View, LayoutChangeEvent } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, runOnJS } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  value: number; // 0-1
  onChange: (v: number) => void;
  icon: keyof typeof Ionicons.glyphMap;
};

export default function GlassSlider({ value, onChange, icon }: Props) {
  const fill = useSharedValue(value);
  const containerHeight = useRef(140);

  useEffect(() => {
    fill.value = withTiming(value, { duration: 150 });
  }, [value]);

  const updateFromY = (y: number) => {
    const h = containerHeight.current;
    let v = 1 - y / h;
    v = Math.max(0, Math.min(1, v));
    onChange(v);
  };

  const pan = Gesture.Pan()
    .onStart((e) => {
      runOnJS(updateFromY)(e.y);
    })
    .onUpdate((e) => {
      runOnJS(updateFromY)(e.y);
    });

  const fillStyle = useAnimatedStyle(() => ({
    height: `${fill.value * 100}%`,
  }));

  return (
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
  );
}

const styles = StyleSheet.create({
  track: {
    width: 54,
    height: 140,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    overflow: 'hidden',
    justifyContent: 'flex-end',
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