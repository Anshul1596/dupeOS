import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import GlassCard from '../components/GlassCard';
import { usePhone } from '../state/PhoneContext';
import { theme } from '../theme/theme';

const THREADS: { id: string; name: string; preview: string; colors: [string, string] }[] = [
  { id: '1', name: 'Aisha', preview: 'Hey, are we still on for tomorrow?', colors: ['#34D399', '#059669'] },
  { id: '2', name: 'Dev Team', preview: 'PR merged, check the build', colors: ['#60A5FA', '#2563EB'] },
  { id: '3', name: 'Mom', preview: 'Call me when you get a chance', colors: ['#F472B6', '#DB2777'] },
];

export default function Messages() {
  const { addNotification } = usePhone();
  return (
    <ScrollView style={{ flex: 1, paddingTop: 10 }} showsVerticalScrollIndicator={false}>
      {THREADS.map((t) => (
        <Pressable
          key={t.id}
          onPress={() =>
            addNotification({
              appId: 'messages',
              appName: 'Messages',
              icon: 'chatbubble',
              colors: ['#34D399', '#059669'],
              title: t.name,
              body: 'Typing...',
            })
          }
        >
          <GlassCard radius={18} style={styles.card}>
            <View style={styles.row}>
              <LinearGradient colors={t.colors} style={styles.avatar}>
                <Text style={styles.avatarText}>{t.name[0]}</Text>
              </LinearGradient>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.name}>{t.name}</Text>
                <Text style={styles.preview} numberOfLines={1}>
                  {t.preview}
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
  card: { padding: 14, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontWeight: '700' },
  name: { color: '#fff', fontWeight: '700' },
  preview: { color: theme.colors.textDim, marginTop: 2 },
});
