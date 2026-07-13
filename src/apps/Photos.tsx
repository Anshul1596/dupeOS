import React from 'react';
import { StyleSheet, Text, FlatList } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { usePhone } from '../state/PhoneContext';
import { theme } from '../theme/theme';

export default function Photos() {
  const { photos } = usePhone();

  return (
    <FlatList
      data={photos}
      keyExtractor={(p) => p.id}
      numColumns={3}
      contentContainerStyle={{ paddingTop: 16 }}
      columnWrapperStyle={{ justifyContent: 'space-between' }}
      ListEmptyComponent={<Text style={styles.empty}>No photos yet — try the Camera app</Text>}
      renderItem={({ item }) => (
        <LinearGradient colors={item.colors} style={styles.thumb}>
          <Text style={styles.thumbTime}>{item.time}</Text>
        </LinearGradient>
      )}
    />
  );
}

const styles = StyleSheet.create({
  thumb: {
    width: '31%',
    aspectRatio: 1,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    padding: 6,
  },
  thumbTime: { color: 'rgba(255,255,255,0.8)', fontSize: 9 },
  empty: { color: theme.colors.textDim, textAlign: 'center', marginTop: 40 },
});
