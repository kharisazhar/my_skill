import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing } from '../theme';
import { useAuth } from '../context/AuthContext';
import { listContents, getCategories } from '../api/contents';
import { toggleBookmark } from '../api/bookmarks';
import SearchBar from '../components/SearchBar';
import CategoryChip from '../components/CategoryChip';
import ContentCard from '../components/ContentCard';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';

export default function HomeScreen({ navigation }) {
  const { user, updateUser } = useAuth();

  const [categories, setCategories] = useState(['Semua']);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [q, setQ] = useState('');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const bookmarkedIds = new Set((user && user.bookmarks) || []);

  const loadCategories = useCallback(async () => {
    try {
      const data = await getCategories();
      if (data && Array.isArray(data.categories) && data.categories.length) {
        setCategories(data.categories);
      }
    } catch (e) {
      // Non-fatal — keep default ['Semua'].
    }
  }, []);

  const loadContents = useCallback(
    async ({ silent } = {}) => {
      if (!silent) setLoading(true);
      setError('');
      try {
        const data = await listContents({ q, category: selectedCategory });
        setItems((data && data.items) || []);
      } catch (e) {
        setError(e.message || 'Gagal memuat konten.');
        setItems([]);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [q, selectedCategory]
  );

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  // Debounce search + react to category changes.
  useEffect(() => {
    const t = setTimeout(() => {
      loadContents({ silent: false });
    }, 350);
    return () => clearTimeout(t);
  }, [loadContents]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadContents({ silent: true });
  }, [loadContents]);

  const onToggleBookmark = useCallback(
    async (contentId) => {
      // Optimistic update of the cached user.bookmarks.
      const wasBookmarked = bookmarkedIds.has(contentId);
      updateUser((prev) => {
        const list = new Set(prev.bookmarks || []);
        if (wasBookmarked) list.delete(contentId);
        else list.add(contentId);
        return { ...prev, bookmarks: Array.from(list) };
      });
      try {
        const data = await toggleBookmark(contentId);
        if (data && Array.isArray(data.bookmarks)) {
          updateUser((prev) => ({ ...prev, bookmarks: data.bookmarks }));
        }
      } catch (e) {
        // Revert on failure.
        updateUser((prev) => {
          const list = new Set(prev.bookmarks || []);
          if (wasBookmarked) list.add(contentId);
          else list.delete(contentId);
          return { ...prev, bookmarks: Array.from(list) };
        });
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [updateUser, user]
  );

  const renderHeader = () => (
    <View>
      <Text style={styles.greeting}>Halo, {(user && user.name) || 'Teman'} 👋</Text>
      <Text style={styles.subGreeting}>Mau belajar keterampilan apa hari ini?</Text>

      <SearchBar value={q} onChangeText={setQ} style={styles.search} />

      <FlatList
        data={categories}
        keyExtractor={(item) => item}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chips}
        contentContainerStyle={styles.chipsContent}
        renderItem={({ item }) => (
          <CategoryChip
            label={item}
            selected={selectedCategory === item}
            onPress={() => setSelectedCategory(item)}
          />
        )}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );

  if (loading && items.length === 0) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        {renderHeader()}
        <Loader label="Memuat konten..." />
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
            bookmarked={bookmarkedIds.has(item._id)}
            onToggleBookmark={() => onToggleBookmark(item._id)}
            onPress={() =>
              navigation.navigate('Detail', { idOrSlug: item.slug || item._id, title: item.title })
            }
          />
        )}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshing={refreshing}
        onRefresh={onRefresh}
        ListEmptyComponent={
          !loading ? (
            <EmptyState
              icon="🔍"
              title="Tidak ada konten"
              message="Coba ubah kata kunci pencarian atau pilih kategori lain."
            />
          ) : null
        }
        ListFooterComponent={
          loading && items.length > 0 ? (
            <ActivityIndicator color={colors.brand} style={{ marginVertical: spacing.lg }} />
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
  },
  greeting: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.text,
    marginTop: spacing.sm,
  },
  subGreeting: {
    marginTop: spacing.xs,
    fontSize: 15,
    color: colors.text2,
  },
  search: {
    marginTop: spacing.xl,
  },
  chips: {
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
    marginHorizontal: -spacing.xxl,
  },
  chipsContent: {
    paddingHorizontal: spacing.xxl,
  },
  error: {
    color: '#E5484D',
    fontSize: 14,
    marginBottom: spacing.md,
  },
});
