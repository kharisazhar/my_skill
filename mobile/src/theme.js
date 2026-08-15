// Design tokens for "My Skill" — vibrant & energetic.
// Mirrors the web/Figma design language.

export const colors = {
  brand: '#FF6A2B',
  brandDark: '#E1541A',
  brandSoft: '#FFE9DE',
  teal: '#12B3A6',
  purple: '#6C5CE7',
  pink: '#FF5DA2',

  bg: '#FFFFFF',
  surface: '#F5F6FA',
  muted: '#EEF0F6',

  text: '#16172B',
  text2: '#6A6F82',
  text3: '#9AA0B4',
  onBrand: '#FFFFFF',

  border: '#EAECF3',
  borderStrong: '#D9DCE8',
};

// Per-category accent + soft background (used by chips and tags).
export const categoryColors = {
  Otomotif: { color: '#2F80ED', soft: '#E1EDFD' },
  Rumah: { color: '#27AE60', soft: '#E0F5E9' },
  Kerajinan: { color: '#8B5CF6', soft: '#EDE7FD' },
};

export function categoryStyle(category) {
  return categoryColors[category] || { color: colors.brand, soft: colors.brandSoft };
}

// Real gradient stops per thumbnailGradient (used with expo-linear-gradient).
export const gradients = {
  orange: ['#FF6B2C', '#FF5DA2'],
  purple: ['#2A2170', '#6C5CE7'],
  teal: ['#0FB5A6', '#2F80ED'],
  blue: ['#2F80ED', '#6C5CE7'],
  green: ['#27AE60', '#12B3A6'],
};

export function gradientFor(key) {
  return gradients[key] || gradients.orange;
}

export const radius = {
  sm: 10,
  md: 14,
  lg: 20,
  pill: 999,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
};

export const font = {
  // System default is fine. If Plus Jakarta Sans is loaded later, swap these.
  regular: undefined,
  medium: undefined,
  bold: undefined,
};

export const shadow = {
  card: {
    shadowColor: '#16172B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 3,
  },
  soft: {
    shadowColor: '#16172B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
};

export default { colors, categoryColors, categoryStyle, gradients, gradientFor, radius, spacing, font, shadow };
