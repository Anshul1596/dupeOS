import React, { useEffect, useState, useRef } from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import GlassCard from '../components/GlassCard';
import { theme } from '../theme/theme';

function formatMs(ms: number) {
  const totalSec = Math.floor(ms / 1000);
  const mm = Math.floor(totalSec / 60).toString().padStart(2, '0');
  const ss = (totalSec % 60).toString().padStart(2, '0');
  const cs = Math.floor((ms % 1000) / 10).toString().padStart(2, '0');
  return `${mm}:${ss}.${cs}`;
}

export default function Clock() {
  const [now, setNow] = useState(new Date());
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef(0);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    if (running) {
      startRef.current = Date.now() - elapsed;
      const tick = () => {
        setElapsed(Date.now() - startRef.current);
        timeout = setTimeout(tick, 30);
      };
      tick();
    }
    return () => clearTimeout(timeout);
  }, [running]);

  const hh = now.getHours().toString().padStart(2, '0');
  const mm = now.getMinutes().toString().padStart(2, '0');
  const ss = now.getSeconds().toString().padStart(2, '0');

  return (
    <View style={{ flex: 1, paddingTop: 20 }}>
      <GlassCard radius={26} style={styles.clockCard}>
        <Text style={styles.bigTime}>{`${hh}:${mm}:${ss}`}</Text>
        <Text style={styles.dateText}>
          {now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
        </Text>
      </GlassCard>

      <GlassCard radius={26} style={styles.stopwatchCard}>
        <Text style={styles.stopwatchLabel}>Stopwatch</Text>
        <Text style={styles.stopwatchTime}>{formatMs(elapsed)}</Text>
        <View style={styles.row}>
          <Pressable
            style={[styles.button, running ? styles.stopButton : styles.startButton]}
            onPress={() => setRunning((r) => !r)}
          >
            <Text style={styles.buttonText}>{running ? 'Stop' : 'Start'}</Text>
          </Pressable>
          <Pressable
            style={[styles.button, styles.resetButton]}
            onPress={() => {
              setRunning(false);
              setElapsed(0);
            }}
          >
            <Text style={styles.buttonText}>Reset</Text>
          </Pressable>
        </View>
      </GlassCard>
    </View>
  );
}

const styles = StyleSheet.create({
  clockCard: { padding: 24, alignItems: 'center', marginBottom: 16 },
  bigTime: { color: '#fff', fontSize: 40, fontWeight: '200', letterSpacing: 2 },
  dateText: { color: theme.colors.textDim, marginTop: 6 },
  stopwatchCard: { padding: 24, alignItems: 'center' },
  stopwatchLabel: { color: theme.colors.textDim, fontSize: 13, marginBottom: 8 },
  stopwatchTime: { color: '#fff', fontSize: 34, fontWeight: '300', marginBottom: 16 },
  row: { flexDirection: 'row' },
  button: { paddingHorizontal: 22, paddingVertical: 10, borderRadius: 20, marginHorizontal: 8 },
  startButton: { backgroundColor: 'rgba(52,211,153,0.3)' },
  stopButton: { backgroundColor: 'rgba(255,59,48,0.3)' },
  resetButton: { backgroundColor: 'rgba(255,255,255,0.15)' },
  buttonText: { color: '#fff', fontWeight: '600' },
});
