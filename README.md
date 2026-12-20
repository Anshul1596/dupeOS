# dupeOS — iOS "Liquid Glass" Home Screen Simulator

A simulated iPhone home screen built with React Native + Expo + TypeScript, styled after iOS's glassy look — blurred translucent icons and dock, Control Center, Notification Center, and the classic long-press "jiggle mode" for rearranging/deleting apps.

## Features

- 17 simulated apps (Phone, Messages, Safari, Camera, Photos, Music, Maps, Weather, Clock, Calendar, Notes, Reminders, Mail, Health, Settings, App Store, and more)
- Frosted-glass UI built on a reusable `GlassCard` component (BlurView + tint + hairline border)
- Long-press jiggle/edit mode with delete badges, powered by Reanimated
- Control Center and Notification Center overlays
- Boot screen, app library, page dots, and a mock status bar
- Central phone state via React Context (`PhoneContext`)

## Tech stack

React Native 0.81 · Expo SDK 54 · TypeScript · React Native Reanimated · Gesture Handler · expo-blur

## Project structure

```
App.tsx                  entry point
src/
  apps/                  the 17 simulated app screens
  components/            GlassCard, AppIcon, Dock, ControlCenter,
                         NotificationCenter, PhoneStatusBar, PageDots, ...
  screens/               BootScreen, HomeScreen, AppScreen
  state/                 PhoneContext (central phone state)
  data/                  sample app icon data
  theme/                 colors, radii, spacing
```

## Run it

```bash
npm install
npx expo install --fix   # snap Expo/RN packages to SDK 54 patch versions
npx expo start
```

Scan the QR code with the **Expo Go** app (iOS or Android), or press `i` / `a` for a simulator/emulator, or `w` for web. If `npx expo start` complains about a native module mismatch, run `npx expo-doctor`.

## How the glass effect works

`GlassCard` layers three things over whatever is behind it:

1. `expo-blur`'s `<BlurView>` — blurs the wallpaper behind the surface
2. A soft white semi-transparent tint — gives the "milky" iOS look rather than plain frosted glass
3. A 1px semi-transparent white border — mimics the light-catching edge highlight real glass has

Every app icon and the dock use this same component, so the whole UI reads as one consistent material.

## How jiggle mode works

Long-press any icon (`AppIcon.tsx`) to flip `editing` to `true` in `HomeScreen`. While editing, every icon runs a looped Reanimated sequence rotating a couple of degrees left/right/back, each with a tiny random start delay so the whole grid doesn't move in perfect unison — that randomness is what sells the "alive" look on a real iPhone. A small gray "–" badge appears top-left of each icon to delete it. Tap "Done" or tap empty space to exit edit mode.

## Roadmap

- Drag-and-drop reordering with `react-native-gesture-handler`
- Multiple home-screen pages with paging
- Haptic feedback on long-press with `expo-haptics`
- Tapping an icon opens a fuller simulated app experience
