import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '../components/GlassCard';
import { usePhone } from '../state/PhoneContext';
import { theme } from '../theme/theme';

export default function Health() {
  const { steps, addSteps } = usePhone();
  return (
    <View style={{ flex: 1, paddingTop: 20 }}>
      <GlassCard radius={26} style={styles.card}>
        <Ionicons name="footsteps" size={40} color="#FB7185" style={{ marginBottom: 10 }} />
        <Text style={styles.steps}>{steps.toLocaleString()}</Text>
        <Text style={styles.label}>steps today</Text>
        <Pressable style={styles.button} onPress={() => addSteps(120)}>
          <Text style={styles.buttonText}>Simulate a walk</Text>
        </Pressable>
      </GlassCard>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 28, alignItems: 'center' },
  steps: { color: '#fff', fontSize: 40, fontWeight: '200' },
  label: { color: theme.colors.textDim, marginBottom: 18 },
  button: { backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 18 },
  buttonText: { color: '#fff', fontWeight: '600' },
});
