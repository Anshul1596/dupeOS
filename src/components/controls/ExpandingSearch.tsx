import React, { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { springs } from '../../motion/springs';
import { haptics } from '../../motion/haptics';
import { theme } from '../../theme/theme';

/**
 * Transition 08 — Search expand.
 *
 * iOS 26 style: search lives as a compact glass pill; tapping it
 * springs it open into a full-width field (the pill morphs, it does
 * not cross-fade), the keyboard rises, and Cancel glides in beside
 * it. Cancelling collapses it back into the pill.
 */
export default function ExpandingSearch({
  value,
  onChangeText,
  placeholder = 'Search',
}: {
  value: string;
  onChangeText: (v: string) => void;
  placeholder?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const progress = useSharedValue(0);
  const inputRef = useRef<TextInput>(null);

  const expand = () => {
    haptics.tick();
    setExpanded(true);
    progress.value = withSpring(1, springs.liquid);
    setTimeout(() => inputRef.current?.focus(), 180);
  };

  const collapse = () => {
    onChangeText('');
    inputRef.current?.blur();
    setExpanded(false);
    progress.value = withSpring(0, springs.liquid);
  };

  const barStyle = useAnimatedStyle(() => ({
    flex: interpolate(progress.value, [0, 1], [0.55, 1]),
    transform: [{ scale: interpolate(progress.value, [0, 1], [0.96, 1]) }],
  }));
  const cancelStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    width: interpolate(progress.value, [0, 1], [0, 58]),
    transform: [{ translateX: interpolate(progress.value, [0, 1], [16, 0]) }],
  }));

  return (
    <View style={styles.row}>
      <Animated.View style={[styles.bar, barStyle]}>
        <Ionicons name="search" size={16} color={theme.colors.textDim} />
        {expanded ? (
          <TextInput
            ref={inputRef}
            style={styles.input}
            placeholder={placeholder}
            placeholderTextColor="rgba(255,255,255,0.4)"
            value={value}
            onChangeText={onChangeText}
            returnKeyType="search"
            autoCorrect={false}
          />
        ) : (
          <Pressable style={styles.input} onPress={expand}>
            <Text style={styles.placeholder}>{value || placeholder}</Text>
          </Pressable>
        )}
        {expanded && value.length > 0 && (
          <Pressable onPress={() => onChangeText('')} hitSlop={8}>
            <Ionicons name="close-circle" size={17} color="rgba(255,255,255,0.5)" />
          </Pressable>
        )}
      </Animated.View>
      <Animated.View style={[styles.cancelWrap, cancelStyle]}>
        <Pressable onPress={collapse} hitSlop={8}>
          <Text style={styles.cancel}>Cancel</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    marginBottom: 16,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: 999,
    borderCurve: 'continuous',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    borderTopColor: 'rgba(255,255,255,0.55)',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  input: { color: '#fff', marginLeft: 8, flex: 1, fontSize: 15, padding: 0 },
  placeholder: { color: 'rgba(255,255,255,0.55)', fontSize: 15 },
  cancelWrap: { overflow: 'hidden', alignItems: 'flex-end' },
  cancel: { color: theme.colors.systemBlue, fontSize: 15, fontWeight: '600' },
});
