import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { categoryStyle, radius, spacing } from '../theme';

// Small pill label showing a content's category, colored per category.
export default function CategoryTag({ category, style, onSolid = false }) {
  const c = categoryStyle(category);
  if (onSolid) {
    // Variant for use over a colored/gradient hero: translucent white.
    return (
      <View style={[styles.tag, styles.onSolid, style]}>
        <Text style={styles.textOnSolid}>{category}</Text>
      </View>
    );
  }
  return (
    <View style={[styles.tag, { backgroundColor: c.soft }, style]}>
      <Text style={[styles.text, { color: c.color }]}>{category}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    alignSelf: 'flex-start',
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
  },
  onSolid: {
    backgroundColor: 'rgba(255,255,255,0.22)',
  },
  text: {
    fontSize: 12,
    fontWeight: '700',
  },
  textOnSolid: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
