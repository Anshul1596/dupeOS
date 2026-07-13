import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme/theme';

export default function PhoneStatusBar() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000 * 15);
    return () => clearInterval(t);
  }, []);

  const hh = time.getHours() % 12 || 12;
  const mm = time.getMinutes().toString().padStart(2, '0');

  return (
    <View style={styles.row}>
      <Text style={styles.time}>{`${hh}:${mm}`}</Text>
      <View style={styles.icons}>
        <Ionicons name="cellular" size={16} color="#fff" style={styles.icon} />
        <Ionicons name="wifi" size={16} color="#fff" style={styles.icon} />
        <Ionicons name="battery-full" size={20} color="#fff" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 14,
    paddingBottom: 6,
  },
  time: {
    color: theme.colors.text,
    fontWeight: '600',
    fontSize: 15,
  },
  icons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 6,
  },
});
