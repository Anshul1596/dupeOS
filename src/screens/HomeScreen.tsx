import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  Pressable,
  Text,
  SafeAreaView,
  ScrollView,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import PhoneStatusBar from '../components/PhoneStatusBar';
import PageDots from '../components/PageDots';
import AppIcon, { IconRect } from '../components/AppIcon';
import Dock from '../components/Dock';
import AppLibrary from '../components/AppLibrary';
import NotificationCenter from '../components/NotificationCenter';
import ControlCenter from '../components/ControlCenter';
import OriginMenu from '../components/controls/OriginMenu';
import MagneticButton from '../components/controls/MagneticButton';
import AppScreen from './AppScreen';
import { apps as initialApps, dockApps, AppItem } from '../data/apps';
import { theme } from '../theme/theme';

const { width } = Dimensions.get('window');

type ActiveApp = { app: AppItem; rect?: IconRect };
type MenuState = { app: AppItem; rect: IconRect };

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

export default function HomeScreen() {
  const [apps, setApps] = useState<AppItem[]>(initialApps);
  const [editing, setEditing] = useState(false);
  const [page, setPage] = useState(0);
  const [activeApp, setActiveApp] = useState<ActiveApp | null>(null);
  const [menu, setMenu] = useState<MenuState | null>(null);
  const [notifOpen, setNotifOpen] = useState(false);
  const [controlOpen, setControlOpen] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  const removeApp = (id: string) => {
    setApps((prev) => prev.filter((a) => a.id !== id));
  };

  const openApp = (app: AppItem, rect?: IconRect) => {
    if (editing) return;
    setActiveApp({ app, rect });
  };

  // Long-press: iOS opens an origin-aware context menu growing out of
  // the icon; jiggle/edit mode is one of its actions, not the default.
  const onIconLongPress = (app: AppItem, rect: IconRect) => {
    if (editing) return;
    setMenu({ app, rect });
  };

  const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / width);
    setPage(idx);
  };

  // Swipe down on the left half of the status-bar strip -> Notification Center
  const notifSwipe = Gesture.Pan().onEnd((e) => {
    if (e.translationY > 25) setNotifOpen(true);
  });

  // Swipe down on the right half of the status-bar strip -> Control Center
  const controlSwipe = Gesture.Pan().onEnd((e) => {
    if (e.translationY > 25) setControlOpen(true);
  });

  const rows = chunk(apps, 4);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[theme.colors.wallpaperTop, theme.colors.wallpaperBottom]}
        style={StyleSheet.absoluteFill}
      />

      <Pressable style={styles.container} onPress={() => editing && setEditing(false)}>
        <SafeAreaView style={styles.container}>
          <PhoneStatusBar />

          <View style={styles.gestureRow} pointerEvents="box-none">
            <GestureDetector gesture={notifSwipe}>
              <Pressable style={styles.gestureZone} onPress={() => setNotifOpen(true)} />
            </GestureDetector>
            <GestureDetector gesture={controlSwipe}>
              <Pressable style={styles.gestureZone} onPress={() => setControlOpen(true)} />
            </GestureDetector>
          </View>

          <View style={styles.header}>
            {editing && (
              <MagneticButton onPress={() => setEditing(false)} style={styles.doneButton}>
                <Text style={styles.doneText}>Done</Text>
              </MagneticButton>
            )}
          </View>

          <ScrollView
            ref={scrollRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={onScrollEnd}
            scrollEnabled={!editing}
            directionalLockEnabled
          >
            <View style={{ width }}>
              <View style={styles.grid}>
                {rows.map((row, ri) => (
                  <View key={ri} style={styles.gridRow}>
                    {row.map((item) => (
                      <AppIcon
                        key={item.id}
                        app={item}
                        editing={editing}
                        onLongPress={(rect) => onIconLongPress(item, rect)}
                        onDelete={() => removeApp(item.id)}
                        onPress={(rect) => openApp(item, rect)}
                      />
                    ))}
                    {row.length < 4 &&
                      Array.from({ length: 4 - row.length }).map((_, i) => (
                        <View key={`pad-${i}`} style={styles.padSlot} />
                      ))}
                  </View>
                ))}
              </View>
            </View>
            <View style={{ width }}>
              <AppLibrary apps={[...initialApps, ...dockApps]} onOpenApp={openApp} />
            </View>
          </ScrollView>

          <PageDots count={2} active={page} />
          <Dock editing={editing} onAppPress={openApp} />
        </SafeAreaView>
      </Pressable>

      {activeApp && (
        <AppScreen app={activeApp.app} originRect={activeApp.rect} onClose={() => setActiveApp(null)} />
      )}
      {menu && (
        <OriginMenu
          origin={menu.rect}
          onClose={() => setMenu(null)}
          actions={[
            {
              id: 'open',
              label: `Open ${menu.app.name}`,
              icon: 'open-outline',
              onPress: () => openApp(menu.app, menu.rect),
            },
            {
              id: 'edit',
              label: 'Edit Home Screen',
              icon: 'create-outline',
              onPress: () => setEditing(true),
            },
            {
              id: 'remove',
              label: 'Remove App',
              icon: 'trash-outline',
              destructive: true,
              onPress: () => removeApp(menu.app.id),
            },
          ]}
        />
      )}
      <NotificationCenter visible={notifOpen} onClose={() => setNotifOpen(false)} />
      <ControlCenter visible={controlOpen} onClose={() => setControlOpen(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gestureRow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 50,
    flexDirection: 'row',
    zIndex: 5,
  },
  gestureZone: { flex: 1 },
  header: {
    height: 36,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  doneButton: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 999,
    borderCurve: 'continuous',
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    borderTopColor: 'rgba(255,255,255,0.65)',
  },
  doneText: { color: '#fff', fontWeight: '600' },
  grid: { paddingHorizontal: 16, paddingTop: 10 },
  gridRow: { flexDirection: 'row', justifyContent: 'space-between' },
  padSlot: { width: 78 },
});
