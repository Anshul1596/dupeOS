import React from 'react';
import { StyleSheet, View } from 'react-native';
import GlassCard from './GlassCard';
import AppIcon, { IconRect } from './AppIcon';
import { dockApps, AppItem } from '../data/apps';
import { theme } from '../theme/theme';

export default function Dock({
  editing,
  onAppPress,
}: {
  editing: boolean;
  onAppPress?: (app: AppItem, rect?: IconRect) => void;
}) {
  return (
    <GlassCard radius={theme.radius.dock} intensity={50} style={styles.dock}>
      <View style={styles.row}>
        {dockApps.map((app) => (
          <View key={app.id} style={styles.iconSlot}>
            <AppIcon
              app={app}
              editing={editing}
              onLongPress={() => {}}
              onDelete={() => {}}
              hideLabel
              onPress={(rect) => onAppPress?.(app, rect)}
            />
          </View>
        ))}
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  dock: {
    marginHorizontal: 16,
    marginBottom: 24,
    paddingTop: 14,
    paddingBottom: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  iconSlot: {
    marginBottom: -10,
  },
});
