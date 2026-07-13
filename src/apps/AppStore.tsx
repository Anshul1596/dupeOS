import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import GlassCard from '../components/GlassCard';

const initial: { id: string; name: string; colors: [string, string]; installed: boolean }[] = [
  { id: '1', name: 'Shader Lab', colors: ['#A78BFA', '#7C3AED'], installed: false },
  { id: '2', name: 'Regex Viz', colors: ['#34D399', '#059669'], installed: false },
  { id: '3', name: 'Bundle Analyzer', colors: ['#F87171', '#B91C1C'], installed: true },
];

export default function AppStore() {
  const [apps, setApps] = useState(initial);
  return (
    <ScrollView style={{ flex: 1, paddingTop: 10 }} showsVerticalScrollIndicator={false}>
      {apps.map((a) => (
        <GlassCard key={a.id} radius={16} style={styles.card}>
          <View style={styles.row}>
            <LinearGradient colors={a.colors} style={styles.icon} />
            <Text style={styles.name}>{a.name}</Text>
            <Pressable
              style={[styles.button, a.installed && styles.installedButton]}
              onPress={() =>
                setApps((prev) => prev.map((x) => (x.id === a.id ? { ...x, installed: !x.installed } : x)))
              }
            >
              <Text style={styles.buttonText}>{a.installed ? 'Open' : 'Get'}</Text>
            </Pressable>
          </View>
        </GlassCard>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: { padding: 12, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  icon: { width: 44, height: 44, borderRadius: 12 },
  name: { color: '#fff', flex: 1, marginLeft: 12, fontWeight: '600' },
  button: { backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 16, paddingVertical: 6, borderRadius: 14 },
  installedButton: { backgroundColor: 'rgba(255,255,255,0.08)' },
  buttonText: { color: '#fff', fontWeight: '600' },
});
