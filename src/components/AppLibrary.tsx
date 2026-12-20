import React, { useMemo, useState } from 'react';
import { StyleSheet, View, FlatList, Text } from 'react-native';
import AppIcon, { IconRect } from './AppIcon';
import ExpandingSearch from './controls/ExpandingSearch';
import { AppItem } from '../data/apps';
import { theme } from '../theme/theme';

/**
 * App Library with the iOS 26 search pill: compact glass pill that
 * springs open into a full search field (Transition 08) and actually
 * filters the grid as you type.
 */
export default function AppLibrary({
  apps,
  onOpenApp,
}: {
  apps: AppItem[];
  onOpenApp: (app: AppItem, rect?: IconRect) => void;
}) {
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return apps;
    return apps.filter((a) => a.name.toLowerCase().includes(q));
  }, [apps, query]);

  return (
    <View style={styles.container}>
      <ExpandingSearch value={query} onChangeText={setQuery} placeholder="App Library" />
      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        numColumns={4}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.grid}
        ListEmptyComponent={<Text style={styles.empty}>No apps match “{query}”</Text>}
        renderItem={({ item }) => (
          <AppIcon
            app={item}
            editing={false}
            onLongPress={() => {}}
            onDelete={() => {}}
            onPress={(rect) => onOpenApp(item, rect)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 10 },
  grid: { paddingHorizontal: 16 },
  row: { justifyContent: 'space-between' },
  empty: { color: theme.colors.textDim, textAlign: 'center', marginTop: 40 },
});
