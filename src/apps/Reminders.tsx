import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '../components/GlassCard';
import { usePhone } from '../state/PhoneContext';
import { theme } from '../theme/theme';

export default function Reminders() {
  const { reminders, addReminder, toggleReminder, deleteReminder } = usePhone();
  const [text, setText] = useState('');

  const submit = () => {
    addReminder(text);
    setText('');
  };

  return (
    <View style={{ flex: 1, paddingTop: 10 }}>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="New reminder..."
          placeholderTextColor="rgba(255,255,255,0.4)"
          value={text}
          onChangeText={setText}
          onSubmitEditing={submit}
        />
        <Pressable style={styles.addButton} onPress={submit}>
          <Ionicons name="add" size={22} color="#fff" />
        </Pressable>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        {reminders.map((r) => (
          <GlassCard key={r.id} radius={18} style={styles.card}>
            <View style={styles.row}>
              <Pressable onPress={() => toggleReminder(r.id)} hitSlop={10} style={styles.checkbox}>
                <Ionicons
                  name={r.done ? 'checkmark-circle' : 'ellipse-outline'}
                  size={22}
                  color={r.done ? '#34D399' : 'rgba(255,255,255,0.5)'}
                />
              </Pressable>
              <Text style={[styles.text, r.done && styles.done]}>{r.text}</Text>
              <Pressable onPress={() => deleteReminder(r.id)} hitSlop={10}>
                <Ionicons name="close" size={18} color="rgba(255,255,255,0.4)" />
              </Pressable>
            </View>
          </GlassCard>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  inputRow: { flexDirection: 'row', marginBottom: 14 },
  input: {
    flex: 1,
    color: '#fff',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 8,
  },
  addButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: theme.colors.glassTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: { padding: 12, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center' },
  checkbox: { marginRight: 10 },
  text: { flex: 1, color: '#fff', fontSize: 15 },
  done: { textDecorationLine: 'line-through', color: theme.colors.textDim },
});
