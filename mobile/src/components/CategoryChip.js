import React from 'react';
import { Text, StyleSheet, Pressable } from 'react-native';
import { colors, radius, spacing } from '../theme';

// Selectable pill chip. Selected = orange fill + white text.
export default function CategoryChip({ label, selected, onPress, style }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        selected ? styles.chipSelected : styles.chipDefault,
        pressed ? styles.pressed : null,
        style,
      ]}
    >
      <Text style={[styles.text, selected ? styles.textSelected : styles.textDefault]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 2,
    marginRight: spacing.sm,
    borderWidth: 1.5,
  },
  chipDefault: {
    backgroundColor: colors.bg,
    borderColor: colors.border,
  },
  chipSelected: {
    backgroundColor: colors.brand,
    borderColor: colors.brand,
  },
  pressed: {
    opacity: 0.85,
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
  },
  textDefault: {
    color: colors.text2,
  },
  textSelected: {
    color: colors.onBrand,
  },
});
