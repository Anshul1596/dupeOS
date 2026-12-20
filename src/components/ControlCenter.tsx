import React from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from './GlassCard';
import GlassSlider from './GlassSlider';
import MagneticButton from './controls/MagneticButton';
import { usePhone, ToggleKey } from '../state/PhoneContext';
import { springs } from '../motion/springs';
import { haptics } from '../motion/haptics';
import { theme } from '../theme/theme';

const TOGGLES: { key: ToggleKey; icon: keyof typeof Ionicons.glyphMap; label: string; on: string }[] = [
  { key: 'airplane', icon: 'airplane', label: 'Airplane Mode', on: '#FF9F0A' },
  { key: 'wifi', icon: 'wifi', label: 'Wi-Fi', on: '#0A84FF' },
  { key: 'bluetooth', icon: 'bluetooth', label: 'Bluetooth', on: '#0A84FF' },
  { key: 'dnd', icon: 'moon', label: 'Do Not Disturb', on: '#5E5CE6' },
];

/**
 * One Control Center toggle: magnetic attraction toward the finger
 * (Transition 03) plus a squash-and-pop when its state flips
 * (Transition 01's physics, applied to a tile).
 */
function ToggleTile({
  icon,
  label,
  onColor,
  active,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onColor: string;
  active: boolean;
  onPress: () => void;
}) {
  const pop = useSharedValue(1);
  const popStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pop.value }],
  }));

  return (
    <View style={styles.toggleWrap}>
      <MagneticButton
        onPress={() => {
          pop.value = withSpring(0.88, springs.stiff, () => {
            pop.value = withSpring(1, springs.bouncy);
          });
          haptics.tick();
          onPress();
        }}
      >
        <Animated.View style={popStyle}>
          <GlassCard
            radius={24}
            tintColor={active ? onColor : undefined}
            style={styles.toggleCard}
          >
            <View style={styles.toggleInner}>
              <Ionicons name={icon} size={22} color="#fff" />
            </View>
          </GlassCard>
        </Animated.View>
      </MagneticButton>
      <Text style={styles.toggleLabel}>{label}</Text>
    </View>
  );
}

export default function ControlCenter({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { toggles, toggle, brightness, setBrightness, volume, setVolume } = usePhone();
  const panelY = useSharedValue(0);

  React.useEffect(() => {
    if (visible) panelY.value = withSpring(0, springs.liquid);
  }, [visible, panelY]);

  const panelStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: panelY.value }],
  }));

  if (!visible) return null;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <Animated.View entering={FadeIn.duration(150)} exiting={FadeOut.duration(150)} style={StyleSheet.absoluteFill}>
        <Pressable style={styles.backdrop} onPress={onClose} />
      </Animated.View>
      <Animated.View style={[styles.panel, panelStyle]}>
        <View style={styles.handle} />
        <View style={styles.toggleGrid}>
          {TOGGLES.map((t) => (
            <ToggleTile
              key={t.key}
              icon={t.icon}
              label={t.label}
              onColor={t.on}
              active={toggles[t.key]}
              onPress={() => toggle(t.key)}
            />
          ))}
        </View>

        <View style={styles.sliderRow}>
          <View style={styles.sliderCol}>
            <GlassSlider value={brightness} onChange={setBrightness} icon="sunny" label="Brightness" />
            <Text style={styles.sliderLabel}>Brightness</Text>
          </View>
          <View style={styles.sliderCol}>
            <GlassSlider value={volume} onChange={setVolume} icon="volume-high" label="Volume" />
            <Text style={styles.sliderLabel}>Volume</Text>
          </View>
          <View style={styles.sliderCol}>
            <MagneticButton onPress={() => toggle('flashlight')}>
              <GlassCard
                radius={24}
                tintColor={toggles.flashlight ? '#F5C518' : undefined}
                style={styles.flashCard}
              >
                <Ionicons name="flashlight" size={26} color="#fff" />
              </GlassCard>
            </MagneticButton>
            <Text style={styles.sliderLabel}>Flashlight</Text>
          </View>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)' },
  panel: {
    position: 'absolute',
    top: 60,
    right: 16,
    left: 16,
    backgroundColor: theme.colors.materialThick,
    borderRadius: theme.radius.sheet,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    borderTopColor: 'rgba(255,255,255,0.55)',
    padding: 16,
  },
  handle: { width: 36, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.4)', alignSelf: 'center', marginBottom: 14 },
  toggleGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  toggleWrap: { width: '48%', marginBottom: 14 },
  toggleCard: { paddingVertical: 14 },
  toggleInner: { alignItems: 'flex-start', paddingLeft: 14 },
  toggleLabel: { color: theme.colors.textDim, fontSize: 12, marginTop: 4, marginLeft: 4 },
  sliderRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  sliderCol: { alignItems: 'center' },
  flashCard: { width: 54, height: 140, alignItems: 'center', justifyContent: 'center' },
  sliderLabel: { color: theme.colors.textDim, fontSize: 12, marginTop: 6 },
});
