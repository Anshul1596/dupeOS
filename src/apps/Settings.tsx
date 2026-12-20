import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '../components/GlassCard';
import SquashToggle from '../components/controls/SquashToggle';
import SegmentedPill from '../components/controls/SegmentedPill';
import HoldToConfirm from '../components/controls/HoldToConfirm';
import { usePhone, ToggleKey } from '../state/PhoneContext';
import { theme } from '../theme/theme';

const ROWS: { key: ToggleKey; icon: keyof typeof Ionicons.glyphMap; label: string; color: string }[] = [
  { key: 'wifi', icon: 'wifi', label: 'Wi-Fi', color: '#0A84FF' },
  { key: 'bluetooth', icon: 'bluetooth', label: 'Bluetooth', color: '#0A84FF' },
  { key: 'airplane', icon: 'airplane', label: 'Airplane Mode', color: '#FF9F0A' },
  { key: 'dnd', icon: 'moon', label: 'Do Not Disturb', color: '#5E5CE6' },
];

/**
 * Settings, rebuilt on the dupeOS control primitives:
 * squash toggles (01), gliding segmented pill (04) for appearance,
 * and hold-to-confirm (02) for the destructive reset.
 */
export default function Settings() {
  const { toggles, toggle, appearance, setAppearance, clearNotifications } = usePhone();
  const [resetDone, setResetDone] = useState(false);

  return (
    <ScrollView style={{ flex: 1, paddingTop: 10 }} showsVerticalScrollIndicator={false}>
      <GlassCard radius={24} style={styles.card}>
        {ROWS.map((row, i) => (
          <View key={row.key} style={[styles.row, i !== ROWS.length - 1 && styles.divider]}>
            <View style={[styles.iconBadge, { backgroundColor: row.color }]}>
              <Ionicons name={row.icon} size={16} color="#fff" />
            </View>
            <Text style={styles.label}>{row.label}</Text>
            <SquashToggle value={toggles[row.key]} onChange={() => toggle(row.key)} />
          </View>
        ))}
      </GlassCard>

      <GlassCard radius={24} style={styles.card}>
        <Text style={styles.sectionTitle}>Appearance</Text>
        <SegmentedPill
          options={[
            { label: 'Light', value: 'light' },
            { label: 'Dark', value: 'dark' },
            { label: 'Auto', value: 'auto' },
          ]}
          value={appearance}
          onChange={setAppearance}
        />
        <Text style={styles.footnote}>
          Liquid Glass adapts its tint and specular edge to the appearance.
        </Text>
      </GlassCard>

      <GlassCard radius={24} style={styles.card}>
        <Text style={styles.sectionTitle}>Reset</Text>
        <HoldToConfirm
          label={resetDone ? 'Notifications cleared' : 'Hold to clear notifications'}
          icon="trash-outline"
          onConfirm={() => {
            clearNotifications();
            setResetDone(true);
          }}
        />
        <Text style={styles.footnote}>Destructive actions need a hold, not a tap.</Text>
      </GlassCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: { padding: 14, marginBottom: 16 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 4 },
  divider: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: theme.colors.separator },
  iconBadge: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderCurve: 'continuous',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  label: { color: '#fff', flex: 1, fontSize: 16 },
  sectionTitle: { color: '#fff', fontSize: 16, fontWeight: '600', marginBottom: 12 },
  footnote: { color: theme.colors.textDim, fontSize: 12, marginTop: 10 },
});
