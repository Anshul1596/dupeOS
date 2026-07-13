import React from 'react';
import { StyleSheet, View, Text, Pressable, ScrollView } from 'react-native';
import Animated, { SlideInUp, SlideOutUp, FadeIn, FadeOut } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from './GlassCard';
import { usePhone } from '../state/PhoneContext';
import { theme } from '../theme/theme';

export default function NotificationCenter({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { notifications, dismissNotification, clearNotifications } = usePhone();

  if (!visible) return null;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <Animated.View entering={FadeIn.duration(150)} exiting={FadeOut.duration(150)} style={StyleSheet.absoluteFill}>
        <Pressable style={styles.backdrop} onPress={onClose} />
      </Animated.View>
      <Animated.View entering={SlideInUp.duration(280)} exiting={SlideOutUp.duration(220)} style={styles.panel}>
        <View style={styles.handle} />
        <View style={styles.headerRow}>
          <Text style={styles.headerText}>Notifications</Text>
          {notifications.length > 0 && (
            <Pressable onPress={clearNotifications}>
              <Text style={styles.clearText}>Clear All</Text>
            </Pressable>
          )}
        </View>
        <ScrollView style={{ maxHeight: 420 }} showsVerticalScrollIndicator={false}>
          {notifications.length === 0 ? (
            <Text style={styles.emptyText}>No Notifications</Text>
          ) : (
            notifications.map((n) => (
              <GlassCard key={n.id} radius={18} style={styles.card}>
                <Pressable style={styles.cardRow} onLongPress={() => dismissNotification(n.id)} delayLongPress={300}>
                  <LinearGradient colors={n.colors} style={styles.iconBadge}>
                    <Ionicons name={n.icon as any} size={16} color="#fff" />
                  </LinearGradient>
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <View style={styles.cardTopRow}>
                      <Text style={styles.appName}>{n.appName}</Text>
                      <Text style={styles.time}>{n.time}</Text>
                    </View>
                    <Text style={styles.title}>{n.title}</Text>
                    <Text style={styles.body} numberOfLines={2}>
                      {n.body}
                    </Text>
                  </View>
                </Pressable>
              </GlassCard>
            ))
          )}
        </ScrollView>
        <Text style={styles.hint}>Hold a notification to dismiss</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)' },
  panel: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(30,25,45,0.55)',
    paddingTop: 60,
    paddingHorizontal: 16,
    paddingBottom: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  handle: { width: 36, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.4)', alignSelf: 'center', marginBottom: 14 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  headerText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  clearText: { color: '#60A5FA', fontSize: 14, fontWeight: '600' },
  emptyText: { color: theme.colors.textDim, textAlign: 'center', marginTop: 40 },
  card: { marginBottom: 10 },
  cardRow: { flexDirection: 'row', alignItems: 'center', padding: 12 },
  iconBadge: { width: 30, height: 30, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  cardTopRow: { flexDirection: 'row', justifyContent: 'space-between' },
  appName: { color: theme.colors.textDim, fontSize: 12, fontWeight: '600' },
  time: { color: theme.colors.textDim, fontSize: 12 },
  title: { color: '#fff', fontWeight: '700', marginTop: 2 },
  body: { color: 'rgba(255,255,255,0.85)', marginTop: 2, fontSize: 13 },
  hint: { color: theme.colors.textDim, textAlign: 'center', fontSize: 11, marginTop: 8 },
});