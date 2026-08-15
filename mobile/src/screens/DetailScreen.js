import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { WebView } from 'react-native-webview';
import { colors, spacing, radius, gradientFor } from '../theme';
import { useAuth } from '../context/AuthContext';
import { getContent } from '../api/contents';
import { toggleBookmark } from '../api/bookmarks';
import CategoryTag from '../components/CategoryTag';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';

export default function DetailScreen({ route, navigation }) {
  const { idOrSlug } = route.params || {};
  const { user, updateUser } = useAuth();
  const { width } = useWindowDimensions();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getContent(idOrSlug);
      setItem((data && data.item) || null);
    } catch (e) {
      setError(e.message || 'Gagal memuat konten.');
    } finally {
      setLoading(false);
    }
  }, [idOrSlug]);

  useEffect(() => {
    load();
  }, [load]);

  const bookmarked = item ? new Set((user && user.bookmarks) || []).has(item._id) : false;

  const onToggleBookmark = useCallback(async () => {
    if (!item) return;
    const wasBookmarked = bookmarked;
    updateUser((prev) => {
      const list = new Set(prev.bookmarks || []);
      if (wasBookmarked) list.delete(item._id);
      else list.add(item._id);
      return { ...prev, bookmarks: Array.from(list) };
    });
    try {
      const data = await toggleBookmark(item._id);
      if (data && Array.isArray(data.bookmarks)) {
        updateUser((prev) => ({ ...prev, bookmarks: data.bookmarks }));
      }
    } catch (e) {
      updateUser((prev) => {
        const list = new Set(prev.bookmarks || []);
        if (wasBookmarked) list.add(item._id);
        else list.delete(item._id);
        return { ...prev, bookmarks: Array.from(list) };
      });
    }
  }, [item, bookmarked, updateUser]);

  if (loading) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <Header navigation={navigation} />
        <Loader label="Memuat..." />
      </SafeAreaView>
    );
  }

  if (error || !item) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <Header navigation={navigation} />
        <EmptyState
          icon="⚠️"
          title="Tidak dapat memuat"
          message={error || 'Konten tidak ditemukan.'}
          actionLabel="Coba lagi"
          onAction={load}
        />
      </SafeAreaView>
    );
  }

  const isVideo = item.type === 'video';
  const videoHeight = (width - spacing.xxl * 2) * (9 / 16);
  const meta = isVideo
    ? item.durationLabel || 'Video'
    : item.readMinutes
    ? `${item.readMinutes} menit baca`
    : 'Artikel';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header
        navigation={navigation}
        bookmarked={bookmarked}
        onToggleBookmark={onToggleBookmark}
      />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Gradient hero */}
        <LinearGradient
          colors={gradientFor(item.thumbnailGradient)}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <CategoryTag category={item.category} onSolid style={styles.heroTag} />
          <Text style={styles.heroGlyph}>{isVideo ? '▶' : '🛠'}</Text>
        </LinearGradient>

        <Text style={styles.title}>{item.title}</Text>

        <View style={styles.metaRow}>
          <Text style={styles.metaText}>
            {item.author ? `${item.author} · ` : ''}
            {meta}
          </Text>
        </View>

        {item.excerpt ? <Text style={styles.excerpt}>{item.excerpt}</Text> : null}

        {isVideo ? (
          item.youtubeId ? (
            <View style={[styles.videoWrap, { height: videoHeight }]}>
              <WebView
                style={styles.video}
                javaScriptEnabled
                domStorageEnabled
                allowsInlineMediaPlayback
                mediaPlaybackRequiresUserAction={false}
                source={{
                  uri: `https://www.youtube.com/embed/${item.youtubeId}?rel=0&playsinline=1`,
                }}
              />
            </View>
          ) : (
            <Text style={styles.body}>Video tidak tersedia.</Text>
          )
        ) : (
          <Text style={styles.body}>{item.body || 'Konten belum tersedia.'}</Text>
        )}

        {Array.isArray(item.tags) && item.tags.length ? (
          <View style={styles.tags}>
            {item.tags.map((tag) => (
              <View key={tag} style={styles.tagPill}>
                <Text style={styles.tagText}>#{tag}</Text>
              </View>
            ))}
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

function Header({ navigation, bookmarked, onToggleBookmark }) {
  return (
    <View style={styles.header}>
      <Pressable onPress={() => navigation.goBack()} hitSlop={10} style={styles.headerBtn}>
        <Text style={styles.headerBtnText}>←</Text>
      </Pressable>
      {onToggleBookmark ? (
        <Pressable onPress={onToggleBookmark} hitSlop={10} style={styles.headerBtn}>
          <Text style={[styles.bookmarkGlyph, bookmarked ? styles.bookmarkActive : null]}>
            {bookmarked ? '🔖' : '🏷'}
          </Text>
        </Pressable>
      ) : (
        <View style={styles.headerBtn} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
  },
  headerBtn: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerBtnText: {
    fontSize: 22,
    color: colors.text,
    fontWeight: '700',
  },
  bookmarkGlyph: {
    fontSize: 18,
    opacity: 0.5,
  },
  bookmarkActive: {
    opacity: 1,
  },
  content: {
    paddingHorizontal: spacing.xxl,
    paddingBottom: spacing.huge,
  },
  hero: {
    height: 190,
    borderRadius: radius.lg,
    padding: spacing.lg,
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  heroTag: {},
  heroGlyph: {
    fontSize: 44,
    color: '#FFFFFF',
    alignSelf: 'flex-end',
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    color: colors.text,
    lineHeight: 32,
  },
  metaRow: {
    marginTop: spacing.md,
  },
  metaText: {
    fontSize: 14,
    color: colors.text2,
    fontWeight: '600',
  },
  excerpt: {
    marginTop: spacing.lg,
    fontSize: 16,
    color: colors.text2,
    lineHeight: 24,
  },
  videoWrap: {
    marginTop: spacing.xl,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: '#000',
  },
  video: {
    flex: 1,
    backgroundColor: '#000',
  },
  body: {
    marginTop: spacing.xl,
    fontSize: 16,
    color: colors.text,
    lineHeight: 26,
  },
  tags: {
    marginTop: spacing.xxl,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tagPill: {
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tagText: {
    fontSize: 13,
    color: colors.text2,
    fontWeight: '600',
  },
});
