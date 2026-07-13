import React from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import Animated, {
  SlideInUp,
  SlideOutDown,
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { AppItem } from '../data/apps';
import { appScreens } from '../apps';
import { theme } from '../theme/theme';

export default function AppScreen({ app, onClose }: { app: AppItem; onClose: () => void }) {
  const translateY = useSharedValue(0);
  const Content = appScreens[app.id];

  const pan = Gesture.Pan()
    .onUpdate((e) => {
      if (e.translationY > 0) translateY.value = e.translationY;
    })
    .onEnd((e) => {
      if (e.translationY > 120) {
        translateY.value = withTiming(800, { duration: 200 }, () => runOnJS(onClose)());
      } else {
        translateY.value = withTiming(0, { duration: 200 });
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View
      entering={SlideInUp.duration(260)}
      exiting={SlideOutDown.duration(220)}
      style={[StyleSheet.absoluteFill, styles.screen, animatedStyle]}
    >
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
            <Pressable onPress={onClose} hitSlop={10}>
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
  screen: { zIndex: 20 },
  header: { paddingTop: 54, paddingHorizontal: 16, paddingBottom: 10 },
  handle: { width: 36, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.3)', alignSelf: 'center', marginBottom: 12 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  titleWrap: { flexDirection: 'row', alignItems: 'center' },
  miniIcon: { width: 26, height: 26, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  title: { color: '#fff', fontSize: 18, fontWeight: '700' },
  body: { flex: 1, paddingHorizontal: 16 },
});