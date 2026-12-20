import React, { useEffect } from 'react';
import { Dimensions, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '../GlassCard';
import { IconRect } from '../AppIcon';
import { springs, transform } from '../../motion/springs';
import { haptics } from '../../motion/haptics';
import { theme } from '../../theme/theme';

export type MenuAction = {
  id: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  destructive?: boolean;
  onPress: () => void;
};

const MENU_WIDTH = 250;
const ROW_HEIGHT = 48;

/**
 * Transition 07 — Origin-aware menu.
 *
 * The context menu grows out of the exact element you long-pressed:
 * it starts as a small glass blob sitting on the icon's rect and
 * springs open to full size, anchored to that origin (flipping above
 * the icon when there is no room below). Dismissing shrinks it back
 * into the icon. The rest of the screen dims and blurs behind it.
 */
export default function OriginMenu({
  origin,
  actions,
  onClose,
}: {
  origin: IconRect;
  actions: MenuAction[];
  onClose: () => void;
}) {
  const { width: screenW, height: screenH } = Dimensions.get('window');
  const menuHeight = actions.length * ROW_HEIGHT;
  const below = origin.y + origin.height + 12 + menuHeight < screenH - 40;
  const top = below ? origin.y + origin.height + 12 : origin.y - menuHeight - 12;
  const left = Math.max(16, Math.min(origin.x + origin.width / 2 - MENU_WIDTH / 2, screenW - MENU_WIDTH - 16));

  // Vector from menu centre back to the icon centre — the menu starts
  // translated/scaled onto the icon and springs to its resting place.
  const startTx = origin.x + origin.width / 2 - (left + MENU_WIDTH / 2);
  const startTy = origin.y + origin.height / 2 - (top + menuHeight / 2);

  const progress = useSharedValue(0);

  useEffect(() => {
    haptics.thump();
    progress.value = withSpring(1, springs.liquid);
  }, [progress]);

  const close = (after?: () => void) => {
    progress.value = withSpring(0, springs.snappy, (finished) => {
      if (finished) {
        runOnJS(onClose)();
        if (after) runOnJS(after)();
      }
    });
  };

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 1], [0, 1]),
  }));
  const menuStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 0.35, 1], [0, 1, 1]),
    transform: transform([
      { translateX: interpolate(progress.value, [0, 1], [startTx, 0]) },
      { translateY: interpolate(progress.value, [0, 1], [startTy, 0]) },
      { scale: interpolate(progress.value, [0, 1], [0.18, 1]) },
    ]),
  }));

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <Animated.View style={[StyleSheet.absoluteFill, backdropStyle]}>
        <Pressable style={styles.backdrop} onPress={() => close()} />
      </Animated.View>
      <Animated.View style={[styles.menuWrap, { top, left, width: MENU_WIDTH }, menuStyle]}>
        <GlassCard radius={theme.radius.menu} intensity={65} style={styles.menu}>
          {actions.map((action, i) => (
            <Pressable
              key={action.id}
              style={[styles.row, i !== actions.length - 1 && styles.divider]}
              onPress={() => {
                haptics.tick();
                close(action.onPress);
              }}
            >
              <Text style={[styles.label, action.destructive && styles.destructive]}>
                {action.label}
              </Text>
              <Ionicons
                name={action.icon}
                size={19}
                color={action.destructive ? theme.colors.danger : '#fff'}
              />
            </Pressable>
          ))}
        </GlassCard>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(10,8,24,0.45)' },
  menuWrap: { position: 'absolute', zIndex: 40 },
  menu: { backgroundColor: theme.colors.materialThick },
  row: {
    height: ROW_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  divider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
  },
  label: { color: '#fff', fontSize: 16 },
  destructive: { color: theme.colors.danger },
});
