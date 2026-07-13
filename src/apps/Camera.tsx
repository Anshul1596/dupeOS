import React from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { usePhone } from '../state/PhoneContext';
import { theme } from '../theme/theme';

export default function Camera() {
  const { takePhoto, photos } = usePhone();
  const flash = useSharedValue(0);

  const flashStyle = useAnimatedStyle(() => ({ opacity: flash.value }));

  const handleShutter = () => {
    flash.value = withTiming(1, { duration: 60 }, () => {
      flash.value = withTiming(0, { duration: 200 });
    });
    takePhoto();
  };

  return (
    <View style={{ flex: 1, paddingTop: 20 }}>
      <View style={styles.viewfinder}>
        <Text style={styles.hint}>Viewfinder</Text>
        <Animated.View style={[StyleSheet.absoluteFill, styles.flash, flashStyle]} />
      </View>
      <Text style={styles.count}>{photos.length} photos in library</Text>
      <Pressable onPress={handleShutter} style={styles.shutterOuter}>
        <View style={styles.shutterInner} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  viewfinder: {
    flex: 1,
    borderRadius: 24,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    overflow: 'hidden',
  },
  hint: { color: theme.colors.textDim },
  flash: { backgroundColor: '#fff' },
  count: { color: theme.colors.textDim, textAlign: 'center', marginBottom: 14 },
  shutterOuter: {
    width: 78,
    height: 78,
    borderRadius: 39,
    borderWidth: 4,
    borderColor: '#fff',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  shutterInner: { width: 62, height: 62, borderRadius: 31, backgroundColor: '#fff' },
});
