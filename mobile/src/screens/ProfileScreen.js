import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius, shadow } from '../theme';
import { useAuth } from '../context/AuthContext';
import Avatar from '../components/Avatar';
import Button from '../components/Button';
import { API_URL } from '../config';

function formatDate(value) {
  if (!value) return '-';
  try {
    const d = new Date(value);
    return d.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
  } catch (e) {
    return '-';
  }
}

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);

  const bookmarkCount = (user && user.bookmarks && user.bookmarks.length) || 0;

  const confirmLogout = () => {
    Alert.alert('Keluar', 'Apakah kamu yakin ingin keluar dari akun?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Keluar',
        style: 'destructive',
        onPress: async () => {
          setLoggingOut(true);
          try {
            await logout();
          } finally {
            setLoggingOut(false);
          }
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Profil</Text>

        <View style={styles.card}>
          <Avatar name={user && user.name} size={64} />
          <View style={styles.identity}>
            <Text style={styles.name}>{(user && user.name) || 'Pengguna'}</Text>
            <Text style={styles.email}>{(user && user.email) || '-'}</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{bookmarkCount}</Text>
            <Text style={styles.statLabel}>Bookmark</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{formatDate(user && user.createdAt)}</Text>
            <Text style={styles.statLabel}>Bergabung</Text>
          </View>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoLabel}>Server API</Text>
          <Text style={styles.infoValue}>{API_URL}</Text>
        </View>

        <Button
          title="Keluar"
          variant="danger"
          onPress={confirmLogout}
          loading={loggingOut}
          style={styles.logout}
        />

        <Text style={styles.version}>My Skill Mobile v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  content: {
    paddingHorizontal: spacing.xxl,
    paddingBottom: spacing.huge,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.text,
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    ...shadow.soft,
  },
  identity: {
    marginLeft: spacing.lg,
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
  },
  email: {
    marginTop: 2,
    fontSize: 14,
    color: colors.text2,
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: spacing.lg,
  },
  stat: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.lg,
    marginRight: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.brand,
  },
  statLabel: {
    marginTop: 2,
    fontSize: 13,
    color: colors.text2,
    fontWeight: '600',
  },
  infoBox: {
    marginTop: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  infoLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text2,
  },
  infoValue: {
    marginTop: 4,
    fontSize: 14,
    color: colors.text,
    fontWeight: '600',
  },
  logout: {
    marginTop: spacing.xxxl,
  },
  version: {
    marginTop: spacing.xl,
    textAlign: 'center',
    color: colors.text3,
    fontSize: 13,
  },
});
