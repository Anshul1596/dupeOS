import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, FlatList, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { usePhone } from '../state/PhoneContext';
import LiquidHeart from '../components/controls/LiquidHeart';
import { SkeletonBlock, SkeletonHandoff } from '../components/controls/Skeleton';
import { theme } from '../theme/theme';

/**
 * Photos: skeleton handoff while the library "loads" (05), then each
 * photo carries a liquid heart favourite (10).
 */
export default function Photos() {
  const { photos, favouritePhotos, toggleFavouritePhoto } = usePhone();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <SkeletonHandoff
      loading={loading}
      skeleton={
        <View style={styles.skeletonGrid}>
          {Array.from({ length: 9 }).map((_, i) => (
            <SkeletonBlock key={i} radius={14} style={styles.skeletonThumb} />
          ))}
        </View>
      }
    >
      <FlatList
        data={photos}
        keyExtractor={(p) => p.id}
        numColumns={3}
        contentContainerStyle={{ paddingTop: 16 }}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        ListEmptyComponent={<Text style={styles.empty}>No photos yet — try the Camera app</Text>}
        renderItem={({ item }) => (
          <LinearGradient colors={item.colors} style={styles.thumb}>
            <View style={styles.heartWrap}>
              <LiquidHeart
                size={22}
                active={favouritePhotos.includes(item.id)}
                onChange={() => toggleFavouritePhoto(item.id)}
              />
            </View>
            <Text style={styles.thumbTime}>{item.time}</Text>
          </LinearGradient>
        )}
      />
    </SkeletonHandoff>
  );
}

const styles = StyleSheet.create({
  thumb: {
    width: '31%',
    aspectRatio: 1,
    borderRadius: 14,
    borderCurve: 'continuous',
    marginBottom: 10,
    padding: 6,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    borderTopColor: 'rgba(255,255,255,0.55)',
  },
  heartWrap: { alignSelf: 'flex-end' },
  thumbTime: { color: 'rgba(255,255,255,0.85)', fontSize: 9, alignSelf: 'flex-end' },
  empty: { color: theme.colors.textDim, textAlign: 'center', marginTop: 40 },
  skeletonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingTop: 16,
  },
  skeletonThumb: { width: '31%', aspectRatio: 1, marginBottom: 10 },
});
