import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '../theme';

export default function Loader({ label, style }) {
  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator size="large" color={colors.brand} />
      {label ? <Text style={styles.label}>{label}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    backgroundColor: colors.bg,
  },
  label: {
    marginTop: spacing.md,
    color: colors.text2,
    fontSize: 14,
  },
});
