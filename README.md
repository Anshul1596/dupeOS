# dupeOS — iOS 26/27 Liquid Glass Home Screen Simulator

A simulated iPhone home screen built with React Native + Expo + TypeScript, rebuilt around iOS 26's **Liquid Glass** design language: translucent glass materials with specular edges, continuous ("squircle") corners, spring physics instead of timed animations, and haptics paired with motion.

## The 10 transitions

The motion system implements ten high-craft micro-interactions as reusable primitives in `src/components/controls/`, wired into the real OS surfaces:

| # | Transition | Where it lives |
|---|---|---|
| 01 | **Toggle squash** — knob stretches toward its destination, springs across | Settings switches, Control Center tiles |
| 02 | **Hold to confirm** — fill sweeps while held, drains if released | Settings → Reset |
| 03 | **Magnetic button** — control is attracted to your finger, springs back | Control Center tiles, flashlight, Music play, Done button |
| 04 | **Tap pill glide** — glass pill springs between segments | Settings appearance, Weather cities, page dots |
| 05 | **Skeleton handoff** — shimmer placeholder morphs into content | Photos library, Weather |
| 06 | **Button to progress** — button morphs into its own progress, then "Open" | App Store "Get" |
| 07 | **Origin-aware menu** — context menu grows out of the long-pressed icon | Home Screen long-press |
| 08 | **Search expand** — compact glass pill springs open into a search field | App Library |
| 09 | **Velocity tilt** — slider tooltip leans with drag velocity | Control Center brightness/volume |
| 10 | **Liquid heart** — favourite fills like liquid rising in glass | Photos, Music |

Plus the core iOS behaviours: app windows spring-zoom out of their icon (corner radius morphing icon → screen), long-press jiggle/edit mode, Control Center, Notification Center, App Library, dock, and boot screen.

## Architecture

```
App.tsx                     entry point
src/
  motion/
    springs.ts              shared spring configs (snappy/liquid/bouncy/gentle)
                            — the whole OS moves like one material
    haptics.ts              haptics vocabulary (tick/thump/select/success)
  theme/theme.ts            iOS system colours, glass materials, type scale
  components/
    GlassCard.tsx           Liquid Glass material: blur + tint + specular
                            gradient + bright top edge, continuous corners
    controls/               the 10 transition primitives (above)
    AppIcon, Dock, ControlCenter, NotificationCenter,
    AppLibrary, GlassSlider (velocity tilt), PageDots, PhoneStatusBar
  screens/                  BootScreen, HomeScreen, AppScreen (spring zoom)
  apps/                     17 simulated app screens
  state/PhoneContext.tsx    central phone state (toggles, notifications,
                            photos, favourites, appearance, ...)
  data/apps.ts              home-screen app catalogue
```

Design rules the codebase follows:

- **Springs, not durations.** iOS animates with response/damping; every control pulls from `src/motion/springs.ts`.
- **One material.** All surfaces are `GlassCard` (Liquid Glass) so tint, specular edge and corners stay consistent.
- **Haptics with motion.** Toggles tick, menus thump, confirmations succeed — via `src/motion/haptics.ts`.
- **Shared values over state.** Sliders and gestures run on Reanimated shared values, not React state round-trips.

## Tech stack

React Native 0.81 · Expo SDK 54 · TypeScript · Reanimated 4 · Gesture Handler · expo-blur · expo-haptics

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with the **Expo Go** app (iOS or Android), or press `i` / `a` for a simulator/emulator, or `w` for web.

```bash
npm run typecheck   # tsc --noEmit
```

## How the glass effect works

`GlassCard` layers four things over whatever is behind it:

1. `expo-blur`'s `<BlurView>` — blurs the wallpaper behind the surface
2. A soft white tint — the "milky" Liquid Glass body
3. A specular gradient — bright along the top edge, fading down, like light catching the rim of real glass
4. A hairline border, brighter on top — the glass edge highlight

Corners use `borderCurve: 'continuous'` for true iOS squircle geometry.

## Roadmap

- Drag-and-drop icon reordering with `react-native-gesture-handler`
- Multiple home-screen pages with paging
- Lock screen with Liquid Glass clock and widgets
- Dynamic Island-style live activities
