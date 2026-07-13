import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

export default function BootScreen({ onDone }: { onDone: () => void }) {
  const logoOpacity = useSharedValue(0);
  const barProgress = useSharedValue(0);

  useEffect(() => {
    logoOpacity.value = withTiming(1, { duration: 500 });
    barProgress.value = withTiming(1, { duration: 1600 });
    const t = setTimeout(() => onDone(), 2200);
    return () => clearTimeout(t);
  }, []);

  const logoStyle = useAnimatedStyle(() => ({ opacity: logoOpacity.value }));
  const barStyle = useAnimatedStyle(() => ({ width: `${barProgress.value * 100}%` }));

  return (
    <View style={styles.container}>
      <Animated.View style={logoStyle}>
        <Ionicons name="logo-apple" size={72} color="#fff" />
      </Animated.View>
      <View style={styles.barTrack}>
        <Animated.View style={[styles.barFill, barStyle]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', alignItems: 'center', justifyContent: 'center' },
  barTrack: {
    width: 120,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginTop: 36,
    overflow: 'hidden',
  },
  barFill: { height: '100%', backgroundColor: '#fff', borderRadius: 2 },
});