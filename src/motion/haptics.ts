import * as Haptics from 'expo-haptics';

/**
 * Tiny haptics vocabulary, mirroring how iOS pairs touch feedback with
 * motion. Fire-and-forget: haptics must never block or crash the UI
 * (e.g. on web, where there is no taptic engine).
 */
const safe = (fn: () => Promise<void>) => {
  try {
    fn().catch(() => {});
  } catch {
    // no haptics on this platform — fine
  }
};

export const haptics = {
  /** Light tick — toggle flips, pill glides, detents. */
  tick: () => safe(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),
  /** Medium thump — menu opens, app launches. */
  thump: () => safe(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)),
  /** Selection change — segmented control, slider detent. */
  select: () => safe(() => Haptics.selectionAsync()),
  /** Success — hold-to-confirm completes, download finishes, favourite. */
  success: () => safe(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
  /** Warning — destructive hold starts. */
  warning: () => safe(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning)),
};
