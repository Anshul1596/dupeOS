import { WithSpringConfig } from 'react-native-reanimated';
import type { ViewStyle } from 'react-native';

/**
 * The dupeOS motion system.
 *
 * iOS does not animate with fixed durations — it animates with springs
 * described by response (how fast it gets there) and damping (how much
 * it overshoots). Every control in the OS pulls from these shared
 * configs so the whole system moves like one material:
 *
 *  - snappy:  small controls — toggles, pills, icon presses
 *  - liquid:  Liquid Glass morphs — menus, search, sheets, app zoom
 *  - bouncy:  playful confirmations — liquid heart, badge pops
 *  - gentle:  large surfaces settling — panels, cards
 */
export const springs: Record<'snappy' | 'liquid' | 'bouncy' | 'gentle' | 'stiff', WithSpringConfig> = {
  snappy: { damping: 22, stiffness: 420, mass: 0.9 },
  liquid: { damping: 19, stiffness: 260, mass: 1 },
  bouncy: { damping: 11, stiffness: 320, mass: 0.8 },
  gentle: { damping: 26, stiffness: 180, mass: 1.1 },
  stiff: { damping: 30, stiffness: 600, mass: 1 },
};

/** Press feedback scale used by glass controls (iOS shrinks ~4-8%). */
export const PRESS_SCALE = 0.94;
export const PRESS_SCALE_DEEP = 0.9;

/**
 * Multi-part animated transforms. React Native 0.81's transform types
 * reject the standard `[{ translateX }, { scale }]` array shape when
 * the values come from Reanimated shared values, so animated styles
 * build transforms through this typed helper instead of casting inline.
 */
export const transform = (
  parts: Record<string, number | string>[]
): ViewStyle['transform'] => parts as unknown as ViewStyle['transform'];
