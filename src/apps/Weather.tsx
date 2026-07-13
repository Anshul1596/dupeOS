import React from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '../components/GlassCard';
import { usePhone } from '../state/PhoneContext';
import { theme } from '../theme/theme';

const conditionFor = (temp: number) => {
  if (temp > 85) return { label: 'Sunny', icon: 'sunny' as const };
  if (temp > 65) return { label: 'Partly Cloudy', icon: 'partly-sunny' as const };
  if (temp > 50) return { label: 'Cloudy', icon: 'cloud' as const };
  return { label: 'Rainy', icon: 'rainy' as const };
};

export default function Weather() {
  const { weatherTemp, refreshWeather } = usePhone();
  const condition = conditionFor(weatherTemp);

  return (
    <View style={{ flex: 1, paddingTop: 20 }}>
      <GlassCard radius={26} style={styles.card}>
        <Text style={styles.city}>Cupertino</Text>
        <Ionicons name={condition.icon} size={56} color="#fff" style={{ marginVertical: 12 }} />
        <Text style={styles.temp}>{weatherTemp}°</Text>
        <Text style={styles.condition}>{condition.label}</Text>
        <Pressable style={styles.refreshButton} onPress={refreshWeather}>
          <Ionicons name="refresh" size={16} color="#fff" />
          <Text style={styles.refreshText}>Refresh</Text>
        </Pressable>
      </GlassCard>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 28, alignItems: 'center' },
  city: { color: '#fff', fontSize: 22, fontWeight: '600' },
  temp: { color: '#fff', fontSize: 48, fontWeight: '200' },
  condition: { color: theme.colors.textDim, marginBottom: 18 },
  refreshButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 18,
  },
  refreshText: { color: '#fff', marginLeft: 6, fontWeight: '600' },
});
