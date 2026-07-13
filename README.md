# Phone Testing Website — iOS "Liquid Glass" Home Screen (React Native / Expo)

A learning project: a simulated phone home screen UI, built with React Native +
Expo, styled after iOS's glassy look — blurred translucent icons/dock, and the
classic long-press "jiggle mode" for rearranging/deleting apps.

## What's inside

```
App.tsx                        entry point
src/theme/theme.ts             colors, radii, spacing
src/components/GlassCard.tsx   the reusable frosted-glass surface (BlurView + tint + hairline border)
src/components/AppIcon.tsx     app icon: press-scale + long-press jiggle + delete badge
src/components/Dock.tsx        glass dock at the bottom
src/components/PhoneStatusBar.tsx  mock time / signal / wifi / battery row
src/components/PageDots.tsx    page indicator dots
src/data/apps.ts               sample app icon data (edit this to add/remove apps)
src/screens/HomeScreen.tsx     wires it all together
```

## Run it

1. Install [Node.js](https://nodejs.org) and the Expo CLI isn't required globally —
   `npx` handles it.
2. Unzip this project, then from inside the folder:

   ```bash
   npm install
   npx expo install --fix
   npx expo start
   ```

   The `expo install --fix` step snaps every Expo/React Native package to the
   exact patch version SDK 54 expects (it's more reliable than trusting the
   pinned numbers in `package.json`, since Expo re-publishes patches often).

3. Scan the QR code with the **Expo Go** app on your phone (iOS or Android),
   or press `i` / `a` in the terminal for a simulator/emulator, or `w` for web.

### Notes on the SDK 51 → 54 upgrade

- **React Native 0.81 + React 19.1** — comes bundled with SDK 54, no action needed.
- **Reanimated v3 → v4** — v4 introduces a new peer package,
  `react-native-worklets`, and only supports the **New Architecture**
  (which is the default and only architecture on new SDK 54 projects, so this
  should already be fine). It's included in `package.json` already.
- **Babel config simplified** — `babel-preset-expo` now auto-detects and
  configures the Reanimated/Worklets babel plugin, so `babel.config.js` no
  longer manually lists `react-native-reanimated/plugin`. If you had an older
  version of this file with that line still in it, remove it — leaving both
  can cause a duplicate-plugin error.
- If `npx expo start` complains about a native module mismatch after this
  upgrade, run `npx expo-doctor` — it flags exactly which installed package
  doesn't match what SDK 54 expects.

## How the glass effect works

`GlassCard` layers three things on top of whatever background is behind it:

1. `expo-blur`'s `<BlurView>` — blurs the wallpaper behind the surface.
2. A soft white semi-transparent tint — gives the "milky" iOS look rather
   than plain frosted glass.
3. A 1px semi-transparent white border — mimics the light-catching edge
   highlight real glass has.

Every app icon and the dock use this same component, so the whole UI reads
as one consistent material.

## How the jiggle mode works

Long-press any icon (`AppIcon.tsx`) to flip `editing` to `true` in
`HomeScreen`. While `editing` is true, every icon runs a looped Reanimated
sequence rotating a couple of degrees left/right/back, each with a tiny random
start delay so the whole grid doesn't move in perfect unison (that randomness
is what sells the "alive" look on a real iPhone). A small gray "–" badge
appears top-left of each icon to delete it. Tap "Done" or tap empty space to
exit edit mode.

## Where to take this next

- Add drag-and-drop reordering with `react-native-gesture-handler`'s
  `Pressable`/`PanGestureHandler` + `Animated.View` position swapping.
- Add a second/third home screen page and wire up `PageDots` + a horizontal
  `FlatList` with paging.
- Add a Control Center-style pull-down sheet using another `GlassCard`.
- Add haptic feedback on long-press with `expo-haptics`.
- Make tapping an icon "open" a fake app screen (a new glass sheet that
  animates in) to simulate a whole OS, not just the home screen.
