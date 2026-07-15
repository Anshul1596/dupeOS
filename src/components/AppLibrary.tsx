import React from 'react';
import { StyleSheet, View, FlatList, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppIcon, { IconRect } from './AppIcon';
import { AppItem } from '../data/apps';
import { theme } from '../theme/theme';

export default function AppLibrary({
  apps,
  onOpenApp,
}: {
  apps: AppItem[];
  onOpenApp: (app: AppItem, rect?: IconRect) => void;
}) {
  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={16} color={theme.colors.textDim} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search"
          placeholderTextColor="rgba(255,255,255,0.4)"
          editable={false}
        />
      </View>
      <FlatList
        data={apps}
        keyExtractor={(item) => item.id}
        numColumns={4}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.grid}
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
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 12,
    marginHorizontal: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 16,
  },
  searchInput: { color: '#fff', marginLeft: 8 },
  grid: { paddingHorizontal: 16 },
  row: { justifyContent: 'space-between' },
});
