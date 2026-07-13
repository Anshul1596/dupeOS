import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import GlassCard from '../components/GlassCard';
import { theme } from '../theme/theme';

export default function Calendar() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const today = now.getDate();
  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <View style={{ flex: 1, paddingTop: 20 }}>
      <GlassCard radius={22} style={styles.card}>
        <Text style={styles.month}>{now.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</Text>
        <View style={styles.grid}>
          {cells.map((d, i) => (
            <View key={i} style={[styles.cell, d === today && styles.today]}>
              {d && <Text style={[styles.cellText, d === today && styles.todayText]}>{d}</Text>}
            </View>
          ))}
        </View>
      </GlassCard>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16 },
  month: { color: '#fff', fontSize: 18, fontWeight: '700', marginBottom: 12, textAlign: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: '14.28%', aspectRatio: 1, alignItems: 'center', justifyContent: 'center' },
  today: { backgroundColor: '#FF3B30', borderRadius: 100 },
  cellText: { color: theme.colors.textDim },
  todayText: { color: '#fff', fontWeight: '700' },
});
