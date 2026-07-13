import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];

export default function Phone() {
  const [digits, setDigits] = useState('');
  return (
    <View style={{ flex: 1, paddingTop: 20, alignItems: 'center' }}>
      <Text style={styles.display}>{digits || 'Enter a number'}</Text>
      <View style={styles.pad}>
        {KEYS.map((k) => (
          <Pressable key={k} style={styles.key} onPress={() => setDigits((d) => d + k)}>
            <Text style={styles.keyText}>{k}</Text>
          </Pressable>
        ))}
      </View>
      <Pressable style={styles.callButton} onPress={() => setDigits('')}>
        <Ionicons name="call" size={26} color="#fff" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  display: { color: '#fff', fontSize: 24, marginBottom: 24, minHeight: 32 },
  pad: { flexDirection: 'row', flexWrap: 'wrap', width: 260, justifyContent: 'space-between' },
  key: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  keyText: { color: '#fff', fontSize: 24 },
  callButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#34C759',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
});
