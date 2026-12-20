import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import GlassCard from '../components/GlassCard';
import ProgressButton, { ProgressButtonState } from '../components/controls/ProgressButton';

type StoreApp = {
  id: string;
  name: string;
  colors: [string, string];
  state: ProgressButtonState;
};

const initial: StoreApp[] = [
  { id: '1', name: 'Shader Lab', colors: ['#A78BFA', '#7C3AED'], state: 'idle' },
  { id: '2', name: 'Regex Viz', colors: ['#34D399', '#059669'], state: 'idle' },
  { id: '3', name: 'Bundle Analyzer', colors: ['#F87171', '#B91C1C'], state: 'done' },
];

/**
 * App Store: "Get" morphs into its own download progress and then
 * into "Open" (Transition 06 — button to progress).
 */
export default function AppStore() {
  const [apps, setApps] = useState(initial);

  const install = (id: string) => {
    setApps((prev) => prev.map((x) => (x.id === id ? { ...x, state: 'working' } : x)));
    setTimeout(() => {
      setApps((prev) => prev.map((x) => (x.id === id ? { ...x, state: 'done' } : x)));
    }, 1700);
  };

  return (
    <ScrollView style={{ flex: 1, paddingTop: 10 }} showsVerticalScrollIndicator={false}>
      {apps.map((a) => (
        <GlassCard key={a.id} radius={20} style={styles.card}>
          <View style={styles.row}>
            <LinearGradient colors={a.colors} style={styles.icon} />
            <Text style={styles.name}>{a.name}</Text>
            <ProgressButton
              label="Get"
              doneLabel="Open"
              state={a.state}
              onPress={() => install(a.id)}
            />
          </View>
        </GlassCard>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: { padding: 12, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 13,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
    borderTopColor: 'rgba(255,255,255,0.6)',
  },
  name: { color: '#fff', flex: 1, marginLeft: 12, fontWeight: '600', fontSize: 16 },
});
