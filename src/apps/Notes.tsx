import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from '../components/GlassCard';
import { usePhone } from '../state/PhoneContext';
import { theme } from '../theme/theme';

export default function Notes() {
  const { notes, addNote, deleteNote } = usePhone();
  const [text, setText] = useState('');

  const submit = () => {
    addNote(text);
    setText('');
  };

  return (
    <View style={{ flex: 1, paddingTop: 10 }}>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="New note..."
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
        {notes.map((n) => (
          <GlassCard key={n.id} radius={18} style={styles.noteCard}>
            <View style={styles.noteRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.noteText}>{n.text}</Text>
                <Text style={styles.noteTime}>{n.time}</Text>
              </View>
              <Pressable onPress={() => deleteNote(n.id)} hitSlop={10}>
                <Ionicons name="trash" size={18} color="rgba(255,255,255,0.5)" />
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
  noteCard: { padding: 14, marginBottom: 10 },
  noteRow: { flexDirection: 'row', alignItems: 'center' },
  noteText: { color: '#fff', fontSize: 15 },
  noteTime: { color: theme.colors.textDim, fontSize: 11, marginTop: 4 },
});
