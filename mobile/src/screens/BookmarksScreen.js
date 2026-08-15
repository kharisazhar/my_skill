import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { colors, spacing } from '../theme';
import { useAuth } from '../context/AuthContext';
import { listBookmarks, toggleBookmark } from '../api/bookmarks';
import ContentCard from '../components/ContentCard';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';

export default function BookmarksScreen() {
  const navigation = useNavigation();
  const { user, updateUser } = useAuth();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async ({ silent } = {}) => {
    if (!silent) setLoading(true);
    setError('');
    try {
      const data = await listBookmarks();
      setItems((data && data.items) || []);
    } catch (e) {
      setError(e.message || 'Gagal memuat bookmark.');
      setItems([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Reload each time the tab is focused (bookmarks may have changed elsewhere).
  useFocusEffect(
    useCallback(() => {
      load({ silent: false });
    }, [load])
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    load({ silent: true });
  }, [load]);

  const onToggleBookmark = useCallback(
    async (contentId) => {
      // Removing from bookmarks — drop it from the list immediately.
      const removed = items.find((i) => i._id === contentId);
      setItems((prev) => prev.filter((i) => i._id !== contentId));
      updateUser((prev) => ({
        ...prev,
        bookmarks: (prev.bookmarks || []).filter((id) => id !== contentId),
      }));
      try {
        const data = await toggleBookmark(contentId);
        if (data && Array.isArray(data.bookmarks)) {
          updateUser((prev) => ({ ...prev, bookmarks: data.bookmarks }));
        }
        // If it turned out to still be bookmarked (toggled back on), reload.
        if (data && data.bookmarked) {
          load({ silent: true });
        }
      } catch (e) {
        // Revert on failure.
        if (removed) setItems((prev) => [removed, ...prev]);
        updateUser((prev) => ({
          ...prev,
          bookmarks: Array.from(new Set([...(prev.bookmarks || []), contentId])),
        }));
      }
    },
    [items, updateUser, load]
  );

  if (loading && items.length === 0) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <Text style={styles.title}>Bookmark</Text>
        <Loader label="Memuat bookmark..." />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={items}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <ContentCard
            content={item}
            bookmarked
            onToggleBookmark={() => onToggleBookmark(item._id)}
            onPress={() =>
              navigation.navigate('BerandaTab', {
                screen: 'Detail',
                params: { idOrSlug: item.slug || item._id, title: item.title },
              })
            }
          />
        )}
        ListHeaderComponent={
          <View>
            <Text style={styles.title}>Bookmark</Text>
            <Text style={styles.subtitle}>Konten yang kamu simpan untuk dipelajari nanti.</Text>
            {error ? <Text style={styles.error}>{error}</Text> : null}
          </View>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshing={refreshing}
        onRefresh={onRefresh}
        ListEmptyComponent={
          !loading ? (
            <EmptyState
              icon="🔖"
              title="Belum ada bookmark"
              message="Simpan konten favoritmu dengan menekan ikon bookmark, dan temukan di sini."
            />
          ) : null
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  listContent: {
    paddingHorizontal: spacing.xxl,
    paddingBottom: spacing.xxxl,
    flexGrow: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.text,
    marginTop: spacing.sm,
  },
  subtitle: {
    marginTop: spacing.xs,
    fontSize: 15,
    color: colors.text2,
    marginBottom: spacing.xl,
  },
  error: {
    color: '#E5484D',
    fontSize: 14,
    marginBottom: spacing.md,
  },
});
