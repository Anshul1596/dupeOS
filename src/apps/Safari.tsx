import React, { useRef, useState } from 'react';
import { View, StyleSheet, TextInput, Pressable, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme/theme';

const HOME_URL = 'https://www.wikipedia.org';

function normalizeUrl(input: string) {
  const trimmed = input.trim();
  if (!trimmed) return HOME_URL;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.includes('.') && !trimmed.includes(' ')) return `https://${trimmed}`;
  return `https://www.google.com/search?q=${encodeURIComponent(trimmed)}`;
}

export default function Safari() {
  const webRef = useRef<WebView>(null);
  const [input, setInput] = useState('');
  const [currentUrl, setCurrentUrl] = useState(HOME_URL);
  const [loading, setLoading] = useState(true);
  const [canGoBack, setCanGoBack] = useState(false);

  const load = () => setCurrentUrl(normalizeUrl(input));

  return (
    <View style={{ flex: 1, paddingTop: 6 }}>
      <View style={styles.bar}>
        <Ionicons name="lock-closed" size={12} color={theme.colors.textDim} />
        <TextInput
          style={styles.input}
          placeholder="Search or enter website name"
          placeholderTextColor="rgba(255,255,255,0.4)"
          value={input}
          onChangeText={setInput}
          onSubmitEditing={load}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="go"
        />
        {loading && <ActivityIndicator size="small" color="#fff" />}
      </View>

      <View style={styles.webWrap}>
        <WebView
          ref={webRef}
          source={{ uri: currentUrl }}
          onLoadStart={() => setLoading(true)}
          onLoadEnd={() => setLoading(false)}
          onNavigationStateChange={(nav) => {
            setCanGoBack(nav.canGoBack);
            setInput(nav.url);
          }}
          style={styles.web}
        />
      </View>

      <View style={styles.toolbar}>
        <Pressable disabled={!canGoBack} onPress={() => webRef.current?.goBack()}>
          <Ionicons name="chevron-back" size={22} color={canGoBack ? '#fff' : 'rgba(255,255,255,0.3)'} />
        </Pressable>
        <Pressable onPress={() => webRef.current?.reload()}>
          <Ionicons name="refresh" size={20} color="#fff" />
        </Pressable>
        <Pressable
          onPress={() => {
            setInput('');
            setCurrentUrl(HOME_URL);
          }}
        >
          <Ionicons name="home" size={20} color="#fff" />
        </Pressable>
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
  input: { color: '#fff', marginLeft: 8, flex: 1 },
  webWrap: { flex: 1, borderRadius: 16, overflow: 'hidden', backgroundColor: '#111' },
  web: { flex: 1 },
  toolbar: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 12 },
});
