import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme/theme';

export default function Safari() {
  const [url, setUrl] = useState('');
  return (
    <View style={{ flex: 1, paddingTop: 10 }}>
      <View style={styles.bar}>
        <Ionicons name="lock-closed" size={12} color={theme.colors.textDim} />
        <TextInput
          style={styles.input}
          placeholder="Search or enter website name"
          placeholderTextColor="rgba(255,255,255,0.4)"
          value={url}
          onChangeText={setUrl}
        />
      </View>
      <View style={styles.page}>
        <Text style={styles.pageText}>{url ? `Loading ${url}...` : 'Start typing a URL above'}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 16,
  },
  input: { color: '#fff', marginLeft: 8, flex: 1 },
  page: { flex: 1, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  pageText: { color: theme.colors.textDim },
});
