import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../theme/theme';
import LiquidHeart from '../components/controls/LiquidHeart';
import MagneticButton from '../components/controls/MagneticButton';
import { usePhone } from '../state/PhoneContext';

export default function Music() {
  const [playing, setPlaying] = useState(false);
  const { favouriteSong, toggleFavouriteSong } = usePhone();
  const [progress, setProgress] = useState(0.2);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setProgress((p) => (p >= 1 ? 0 : p + 0.01));
    }, 300);
    return () => clearInterval(t);
  }, [playing]);

  return (
    <View style={{ flex: 1, paddingTop: 20, alignItems: 'center' }}>
      <LinearGradient colors={['#F87171', '#B91C1C']} style={styles.art} />
      <View style={styles.titleRow}>
        <View>
          <Text style={styles.title}>Midnight Drive</Text>
          <Text style={styles.artist}>Synth Wave</Text>
        </View>
        <LiquidHeart active={favouriteSong} onChange={toggleFavouriteSong} size={28} />
      </View>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
      </View>
      <View style={styles.controls}>
        <Ionicons name="play-skip-back" size={26} color="#fff" />
        <MagneticButton onPress={() => setPlaying((p) => !p)} style={styles.playButton}>
          <Ionicons name={playing ? 'pause' : 'play'} size={26} color="#fff" />
        </MagneticButton>
        <Ionicons name="play-skip-forward" size={26} color="#fff" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  art: { width: 220, height: 220, borderRadius: 24, borderCurve: 'continuous', marginBottom: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)', borderTopColor: 'rgba(255,255,255,0.65)' },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', paddingHorizontal: 8 },
  title: { color: '#fff', fontSize: 18, fontWeight: '700' },
  artist: { color: theme.colors.textDim, marginBottom: 20 },
  progressTrack: { width: '100%', height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.2)', marginBottom: 24 },
  progressFill: { height: '100%', borderRadius: 2, backgroundColor: '#fff' },
  controls: { flexDirection: 'row', alignItems: 'center', width: '60%', justifyContent: 'space-between' },
  playButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
