import React, { useEffect, useRef } from 'react';
import { Pressable, Text, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
  cancelAnimation,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme/theme';
import { AppItem } from '../data/apps';

export type IconRect = { x: number; y: number; width: number; height: number };

type Props = {
  app: AppItem;
  editing: boolean;
  onLongPress: () => void;
  onDelete: () => void;
  // Reports the icon's on-screen rect (measured at tap time) so the caller
  // can animate the app screen zooming in from this exact spot.
  onPress?: (rect: IconRect) => void;
  hideLabel?: boolean;
};

const ICON_SIZE = 62;

export default function AppIcon({ app, editing, onLongPress, onDelete, onPress, hideLabel }: Props) {
  const rotation = useSharedValue(0);
  const pressScale = useSharedValue(1);
  const wrapperRef = useRef<View>(null);

  useEffect(() => {
    if (editing) {
      // give every icon a tiny random offset so the whole grid doesn't
      // jiggle perfectly in sync -- that's what sells the "alive" look
      const startDelay = Math.random() * 120;
      rotation.value = 0;
      setTimeout(() => {
        rotation.value = withRepeat(
          withSequence(
            withTiming(-1.5, { duration: 100 }),
            withTiming(1.5, { duration: 100 }),
            withTiming(0, { duration: 100 })
          ),
          -1,
          true
        );
      }, startDelay);
    } else {
      cancelAnimation(rotation);
      rotation.value = withTiming(0, { duration: 120 });
    }
  }, [editing]);

  const jiggleStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }, { scale: pressScale.value }],
  }));

  const handlePress = () => {
    if (editing) return;
    if (!onPress) return;
    // Measure the icon's live position in the window right as it's tapped,
    // so the app screen can zoom in from exactly here instead of just
    // fading/sliding in from an arbitrary edge.
    wrapperRef.current?.measureInWindow((x, y, width, height) => {
      onPress({ x, y, width, height });
    });
  };

  return (
    <Pressable
      ref={wrapperRef}
      onLongPress={onLongPress}
      delayLongPress={350}
      onPress={handlePress}
      onPressIn={() => {
        pressScale.value = withTiming(0.92, { duration: 100 });
      }}
      onPressOut={() => {
        pressScale.value = withTiming(1, { duration: 100 });
      }}
      style={styles.wrapper}
    >
      <Animated.View style={jiggleStyle}>
        {editing && (
          <Pressable onPress={onDelete} style={styles.deleteBadge} hitSlop={10}>
            <Ionicons name="remove" size={14} color="#fff" />
          </Pressable>
        )}
        <LinearGradient
          colors={app.colors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.icon}
        >
          <Ionicons name={app.icon} size={28} color="#fff" />
        </LinearGradient>
      </Animated.View>
      {!hideLabel && (
        <Text numberOfLines={1} style={styles.label}>
          {app.name}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: 78,
    alignItems: 'center',
    marginBottom: 18,
  },
  icon: {
    width: ICON_SIZE,
    height: ICON_SIZE,
    borderRadius: theme.radius.icon,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  label: {
    color: theme.colors.text,
    fontSize: 12,
    marginTop: 6,
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowRadius: 3,
  },
  deleteBadge: {
    position: 'absolute',
    top: -6,
    left: -6,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#8E8E93',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.6)',
  },
});
