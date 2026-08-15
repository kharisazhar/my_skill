import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radius, spacing, shadow, gradientFor } from '../theme';
import CategoryTag from './CategoryTag';

/**
 * ContentCard — rounded card with gradient thumb, category tag, title, meta,
 * and a bookmark icon. Mirrors the web/Figma card.
 *
 * props:
 *  - content: Content
 *  - onPress: () => void
 *  - bookmarked: boolean
 *  - onToggleBookmark: () => void
 */
export default function ContentCard({ content, onPress, bookmarked = false, onToggleBookmark }) {
  const {
    title,
    category,
    type,
    author,
    excerpt,
    thumbnailGradient,
    readMinutes,
    durationLabel,
  } = content || {};

  const isVideo = type === 'video';
  const meta = isVideo
    ? durationLabel || 'Video'
    : readMinutes
    ? `${readMinutes} menit baca`
    : 'Artikel';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed ? styles.pressed : null]}
    >
      {/* Gradient thumbnail */}
      <View style={styles.thumbWrap}>
        <LinearGradient
          colors={gradientFor(thumbnailGradient)}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.thumb}
        >
          {isVideo ? (
            <View style={styles.playCircle}>
              <Text style={styles.playGlyph}>▶</Text>
            </View>
          ) : (
            <Text style={styles.articleGlyph}>🛠</Text>
          )}

          {isVideo && durationLabel ? (
            <View style={styles.durationPill}>
              <Text style={styles.durationText}>{durationLabel}</Text>
            </View>
          ) : null}
        </LinearGradient>
      </View>

      {/* Body */}
      <View style={styles.body}>
        <View style={styles.topRow}>
          <CategoryTag category={category} />
          <Pressable
            onPress={onToggleBookmark}
            hitSlop={12}
            style={styles.bookmarkBtn}
            disabled={!onToggleBookmark}
          >
            <Text style={[styles.bookmarkGlyph, bookmarked ? styles.bookmarkActive : null]}>
              {bookmarked ? '🔖' : '🏷'}
            </Text>
          </Pressable>
        </View>

        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>

        {excerpt ? (
          <Text style={styles.excerpt} numberOfLines={2}>
            {excerpt}
          </Text>
        ) : null}

        <View style={styles.metaRow}>
          <Text style={styles.metaText} numberOfLines={1}>
            {author ? `${author} · ` : ''}
            {meta}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.bg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.lg,
    overflow: 'hidden',
    ...shadow.soft,
  },
  pressed: {
    opacity: 0.92,
  },
  thumbWrap: {
    height: 150,
  },
  thumb: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playCircle: {
    width: 56,
    height: 56,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255,255,255,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playGlyph: {
    color: '#FFFFFF',
    fontSize: 22,
    marginLeft: 3,
  },
  articleGlyph: {
    fontSize: 40,
  },
  durationPill: {
    position: 'absolute',
    right: spacing.md,
    bottom: spacing.md,
    backgroundColor: 'rgba(0,0,0,0.55)',
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
  },
  durationText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  body: {
    padding: spacing.lg,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  bookmarkBtn: {
    padding: 2,
  },
  bookmarkGlyph: {
    fontSize: 20,
    opacity: 0.5,
  },
  bookmarkActive: {
    opacity: 1,
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.text,
    lineHeight: 22,
  },
  excerpt: {
    marginTop: spacing.xs,
    fontSize: 14,
    color: colors.text2,
    lineHeight: 20,
  },
  metaRow: {
    marginTop: spacing.md,
  },
  metaText: {
    fontSize: 13,
    color: colors.text3,
    fontWeight: '600',
  },
});
