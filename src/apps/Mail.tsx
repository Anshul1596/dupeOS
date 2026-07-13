import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import GlassCard from '../components/GlassCard';
import { theme } from '../theme/theme';

const initial = [
  { id: '1', from: 'Vercel', subject: 'Your deployment is live', unread: true },
  { id: '2', from: 'GitHub', subject: 'New pull request review requested', unread: true },
  { id: '3', from: 'Figma', subject: 'Comment on Arsenal section', unread: false },
];

export default function Mail() {
  const [mail, setMail] = useState(initial);
  return (
    <ScrollView style={{ flex: 1, paddingTop: 10 }} showsVerticalScrollIndicator={false}>
      {mail.map((m) => (
        <Pressable
          key={m.id}
          onPress={() => setMail((prev) => prev.map((x) => (x.id === m.id ? { ...x, unread: false } : x)))}
        >
          <GlassCard radius={16} style={styles.card}>
            <View style={styles.row}>
              {m.unread && <View style={styles.dot} />}
              <View style={{ flex: 1, marginLeft: m.unread ? 8 : 16 }}>
                <Text style={[styles.from, m.unread && styles.unread]}>{m.from}</Text>
                <Text style={styles.subject} numberOfLines={1}>
                  {m.subject}
                </Text>
              </View>
            </View>
          </GlassCard>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: { padding: 14, marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center' },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#0A84FF' },
  from: { color: theme.colors.textDim, fontSize: 13 },
  unread: { color: '#fff', fontWeight: '700' },
  subject: { color: '#fff', marginTop: 2 },
});
