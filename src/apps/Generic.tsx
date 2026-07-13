import React from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '../components/GlassCard';
import { theme } from '../theme/theme';

export function GenericApp({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <GlassCard radius={26} style={styles.card}>
        <Ionicons name={icon} size={40} color="#fff" style={{ marginBottom: 12 }} />
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.desc}>{description}</Text>
        {actionLabel && (
          <Pressable style={styles.button} onPress={onAction}>
            <Text style={styles.buttonText}>{actionLabel}</Text>
          </Pressable>
        )}
      </GlassCard>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 28, alignItems: 'center', maxWidth: 300 },
  title: { color: '#fff', fontSize: 18, fontWeight: '700', marginBottom: 6 },
  desc: { color: theme.colors.textDim, textAlign: 'center', marginBottom: 16 },
  button: { backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 18 },
  buttonText: { color: '#fff', fontWeight: '600' },
});
