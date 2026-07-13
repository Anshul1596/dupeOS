import React from 'react';
import { StyleSheet, View, Text, Switch, ScrollView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '../components/GlassCard';
import { usePhone, ToggleKey } from '../state/PhoneContext';
import { theme } from '../theme/theme';

const ROWS: { key: ToggleKey; icon: keyof typeof Ionicons.glyphMap; label: string; color: string }[] = [
  { key: 'wifi', icon: 'wifi', label: 'Wi-Fi', color: '#0A84FF' },
  { key: 'bluetooth', icon: 'bluetooth', label: 'Bluetooth', color: '#0A84FF' },
  { key: 'airplane', icon: 'airplane', label: 'Airplane Mode', color: '#FF9F0A' },
  { key: 'dnd', icon: 'moon', label: 'Do Not Disturb', color: '#5E5CE6' },
];

export default function Settings() {
  const { toggles, toggle, brightness, setBrightness } = usePhone();

  return (
    <ScrollView style={{ flex: 1, paddingTop: 10 }} showsVerticalScrollIndicator={false}>
      <GlassCard radius={20} style={styles.card}>
        {ROWS.map((row, i) => (
          <View key={row.key} style={[styles.row, i !== ROWS.length - 1 && styles.divider]}>
            <View style={[styles.iconBadge, { backgroundColor: row.color }]}>
              <Ionicons name={row.icon} size={16} color="#fff" />
            </View>
            <Text style={styles.label}>{row.label}</Text>
            <Switch
              value={toggles[row.key]}
              onValueChange={() => toggle(row.key)}
              trackColor={{ true: '#34C759', false: 'rgba(255,255,255,0.2)' }}
            />
          </View>
        ))}
      </GlassCard>

      <GlassCard radius={20} style={styles.card}>
        <View style={styles.brightnessHeader}>
          <Ionicons name="sunny" size={16} color="#fff" />
          <Text style={styles.label}>Brightness — {Math.round(brightness * 100)}%</Text>
        </View>
        <View style={styles.brightnessBar}>
          {[0.2, 0.4, 0.6, 0.8, 1].map((v) => (
            <Pressable key={v} onPress={() => setBrightness(v)} style={{ marginRight: 6 }}>
              <Ionicons name="ellipse" size={12} color={brightness >= v ? '#fff' : 'rgba(255,255,255,0.2)'} />
            </Pressable>
          ))}
        </View>
      </GlassCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: { padding: 8, marginBottom: 16 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 8 },
  divider: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: 'rgba(255,255,255,0.15)' },
  iconBadge: { width: 26, height: 26, borderRadius: 7, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  label: { color: '#fff', flex: 1, fontSize: 15 },
  brightnessHeader: { flexDirection: 'row', alignItems: 'center', padding: 8, marginBottom: 8 },
  brightnessBar: { flexDirection: 'row', paddingHorizontal: 8, paddingBottom: 8 },
});
