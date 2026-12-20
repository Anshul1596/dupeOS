import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '../components/GlassCard';
import { theme } from '../theme/theme';
import SegmentedPill from '../components/controls/SegmentedPill';
import { SkeletonBlock, SkeletonHandoff } from '../components/controls/Skeleton';

// Open-Meteo: free, no API key required.
const LOCATIONS = [
  { name: 'Cupertino', lat: 37.323, lon: -122.032 },
  { name: 'New Delhi', lat: 28.6139, lon: 77.209 },
  { name: 'Tokyo', lat: 35.6762, lon: 139.6503 },
];

const WEATHER_CODE_MAP: Record<number, { label: string; icon: keyof typeof Ionicons.glyphMap }> = {
  0: { label: 'Clear Sky', icon: 'sunny' },
  1: { label: 'Mostly Clear', icon: 'sunny' },
  2: { label: 'Partly Cloudy', icon: 'partly-sunny' },
  3: { label: 'Overcast', icon: 'cloud' },
  45: { label: 'Fog', icon: 'cloud' },
  48: { label: 'Fog', icon: 'cloud' },
  51: { label: 'Light Drizzle', icon: 'rainy' },
  61: { label: 'Rain', icon: 'rainy' },
  63: { label: 'Rain', icon: 'rainy' },
  65: { label: 'Heavy Rain', icon: 'rainy' },
  71: { label: 'Snow', icon: 'snow' },
  80: { label: 'Rain Showers', icon: 'rainy' },
  95: { label: 'Thunderstorm', icon: 'thunderstorm' },
};

function describe(code: number) {
  return WEATHER_CODE_MAP[code] ?? { label: 'Unknown', icon: 'cloud' as const };
}

export default function Weather() {
  const [locationIndex, setLocationIndex] = useState(0);
  const [data, setData] = useState<{ temp: number; wind: number; code: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const location = LOCATIONS[locationIndex];

  const fetchWeather = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${location.lat}&longitude=${location.lon}&current_weather=true`
      );
      const json = await res.json();
      setData({
        temp: Math.round(json.current_weather.temperature),
        wind: Math.round(json.current_weather.windspeed),
        code: json.current_weather.weathercode,
      });
    } catch (e) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locationIndex]);

  const condition = data ? describe(data.code) : null;

  return (
    <View style={{ flex: 1, paddingTop: 20 }}>
      <GlassCard radius={26} style={styles.card}>
        <Text style={styles.city}>{location.name}</Text>

        <SkeletonHandoff
          loading={loading}
          skeleton={
            <View style={{ alignItems: 'center', marginVertical: 12 }}>
              <SkeletonBlock radius={28} style={{ width: 56, height: 56, marginBottom: 14 }} />
              <SkeletonBlock radius={12} style={{ width: 110, height: 44, marginBottom: 10 }} />
              <SkeletonBlock radius={8} style={{ width: 90, height: 16 }} />
            </View>
          }
        >
          {error || !data || !condition ? (
            <Text style={styles.condition}>Couldn't reach the weather service</Text>
          ) : (
            <View style={{ alignItems: 'center' }}>
              <Ionicons name={condition.icon} size={56} color="#fff" style={{ marginVertical: 12 }} />
              <Text style={styles.temp}>{data.temp}°C</Text>
              <Text style={styles.condition}>{condition.label}</Text>
              <Text style={styles.wind}>Wind {data.wind} km/h</Text>
            </View>
          )}
        </SkeletonHandoff>

        <Pressable style={styles.refreshButton} onPress={fetchWeather}>
          <Ionicons name="refresh" size={16} color="#fff" />
          <Text style={styles.refreshText}>Refresh</Text>
        </Pressable>

        <View style={{ alignSelf: 'stretch' }}>
          <SegmentedPill
            options={LOCATIONS.map((loc) => ({ label: loc.name, value: loc.name }))}
            value={location.name}
            onChange={(name) => setLocationIndex(LOCATIONS.findIndex((l) => l.name === name))}
          />
        </View>
      </GlassCard>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 28, alignItems: 'center' },
  city: { color: '#fff', fontSize: 22, fontWeight: '600' },
  temp: { color: '#fff', fontSize: 48, fontWeight: '200' },
  condition: { color: theme.colors.textDim, marginBottom: 6 },
  wind: { color: theme.colors.textDim, marginBottom: 18, fontSize: 12 },
  refreshButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 18,
    marginBottom: 16,
  },
  refreshText: { color: '#fff', marginLeft: 6, fontWeight: '600' },
  cityRow: { flexDirection: 'row' },
  cityChip: { paddingHorizontal: 10, paddingVertical: 6 },
  cityChipText: { color: 'rgba(255,255,255,0.5)', fontSize: 12 },
  cityChipActive: { color: '#fff', fontWeight: '700' },
});
