import React, { useEffect } from 'react';
import { StyleSheet, View, Text, Pressable, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  runOnJS,
  interpolate,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { AppItem } from '../data/apps';
import { IconRect } from '../components/AppIcon';
import { appScreens } from '../apps';
import { theme } from '../theme/theme';
import { springs, transform } from '../motion/springs';
import { haptics } from '../motion/haptics';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

export default function AppScreen({
  app,
  originRect,
  onClose,
}: {
  app: AppItem;
  originRect?: IconRect;
  onClose: () => void;
}) {
  const Content = appScreens[app.id];

  // Fallback: if we somehow don't have the tapped icon's position (e.g. it
  // was opened programmatically), zoom in from the center of the screen
  // instead of guessing a side.
  const rect: IconRect = originRect ?? {
    x: SCREEN_W / 2 - 5,
    y: SCREEN_H / 2 - 5,
    width: 10,
    height: 10,
  };

  const initialScale = Math.max(rect.width / SCREEN_W, rect.height / SCREEN_H, 0.12);
  const initialTx = rect.x + rect.width / 2 - SCREEN_W / 2;
  const initialTy = rect.y + rect.height / 2 - SCREEN_H / 2;

  // progress: 0 = shrunk down sitting exactly on top of the icon, 1 = fullscreen
  const progress = useSharedValue(0);
  // live finger-drag offset used only for the swipe-down-to-close gesture
  const dragY = useSharedValue(0);

  useEffect(() => {
    // App launch is a spring, not a timed zoom: the window grows out
    // of the icon and settles like liquid glass.
    haptics.thump();
    progress.value = withSpring(1, springs.liquid);
  }, []);

  const closeAnimated = () => {
    dragY.value = withSpring(0, springs.liquid);
    progress.value = withSpring(0, springs.liquid, (finished) => {
      if (finished) runOnJS(onClose)();
    });
  };

  const pan = Gesture.Pan()
    .onUpdate((e) => {
      if (e.translationY > 0) dragY.value = e.translationY;
    })
    .onEnd((e) => {
      if (e.translationY > 120) {
        runOnJS(closeAnimated)();
      } else {
        dragY.value = withSpring(0, springs.bouncy);
      }
    });

  const animatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(progress.value, [0, 1], [initialScale, 1]);
    const tx = interpolate(progress.value, [0, 1], [initialTx, 0]);
    const ty = interpolate(progress.value, [0, 1], [initialTy, 0]);
    const opacity = interpolate(progress.value, [0, 1], [0, 1]);
    return {
      opacity,
      borderRadius: interpolate(progress.value, [0, 1], [theme.radius.icon, 36]),
      transform: transform([{ translateX: tx }, { translateY: ty + dragY.value }, { scale }]),
    };
  });

  return (
    <Animated.View style={[StyleSheet.absoluteFill, styles.screen, animatedStyle]}>
      <LinearGradient
        colors={[theme.colors.wallpaperTop, theme.colors.wallpaperBottom]}
        style={StyleSheet.absoluteFill}
      />
      <GestureDetector gesture={pan}>
        <View style={styles.header}>
          <View style={styles.handle} />
          <View style={styles.headerRow}>
            <View style={styles.titleWrap}>
              <LinearGradient colors={app.colors} style={styles.miniIcon}>
                <Ionicons name={app.icon} size={14} color="#fff" />
              </LinearGradient>
              <Text style={styles.title}>{app.name}</Text>
            </View>
            <Pressable onPress={closeAnimated} hitSlop={10}>
              <Ionicons name="close-circle" size={26} color="rgba(255,255,255,0.6)" />
            </Pressable>
          </View>
        </View>
      </GestureDetector>
      <View style={styles.body}>{Content ? <Content /> : null}</View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: { zIndex: 20, borderRadius: 24, overflow: 'hidden' },
  header: { paddingTop: 54, paddingHorizontal: 16, paddingBottom: 10 },
  handle: { width: 36, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.3)', alignSelf: 'center', marginBottom: 12 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  titleWrap: { flexDirection: 'row', alignItems: 'center' },
  miniIcon: { width: 26, height: 26, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  title: { color: '#fff', fontSize: 18, fontWeight: '700' },
  body: { flex: 1, paddingHorizontal: 16 },
});
