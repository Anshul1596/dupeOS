import React, { useState } from 'react';
import { View, StyleSheet, TextInput, Pressable } from 'react-native';
import { WebView } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme/theme';

// No API key needed -- Google's public embeddable maps endpoint renders a
// real, pannable/zoomable map for a plain-text query.
export default function Maps() {
  const [query, setQuery] = useState('Cupertino, CA');
  const [search, setSearch] = useState('Cupertino, CA');

  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(search)}&output=embed`;

  return (
    <View style={{ flex: 1, paddingTop: 6 }}>
      <View style={styles.bar}>
        <Ionicons name="search" size={16} color={theme.colors.textDim} />
        <TextInput
          style={styles.input}
          placeholder="Search Maps"
          placeholderTextColor="rgba(255,255,255,0.4)"
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={() => setSearch(query)}
          returnKeyType="search"
        />
        <Pressable onPress={() => setSearch(query)}>
          <Ionicons name="arrow-forward-circle" size={22} color="#fff" />
        </Pressable>
      </View>
      <View style={styles.mapWrap}>
        <WebView source={{ uri: mapUrl }} style={{ flex: 1 }} />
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
    paddingVertical: 8,
    marginBottom: 10,
  },
  input: { color: '#fff', marginLeft: 8, flex: 1, marginRight: 8 },
  mapWrap: { flex: 1, borderRadius: 16, overflow: 'hidden', backgroundColor: '#111' },
});
