import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { springs } from '../motion/springs';

/**
 * Page indicator: the active dot stretches into a glass pill and the
 * pill glides between pages (Transition 04 at micro scale).
 */
function Dot({ active }: { active: boolean }) {
  const width = useSharedValue(active ? 18 : 6);
  useEffect(() => {
    width.value = withSpring(active ? 18 : 6, springs.liquid);
  }, [active, width]);
  const style = useAnimatedStyle(() => ({
    width: width.value,
    backgroundColor: active ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.35)',
  }));
  return <Animated.View style={[styles.dot, style]} />;
}

export default function PageDots({ count, active }: { count: number; active: number }) {
  return (
    <View style={styles.row}>
      {Array.from({ length: count }).map((_, i) => (
        <Dot key={i} active={i === active} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  dot: { height: 6, borderRadius: 3, marginHorizontal: 3 },
});
