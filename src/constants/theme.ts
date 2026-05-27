import { Platform } from 'react-native';

/**
 * olta design tokens — sabit. Hardcoded hex yasak; her şey buradan.
 * "Olgun + Keşif/Eğlenceli" — açık gri zemin, modern grotesk + sınırlı italic serif,
 * mercan ana renk + saffron pop. WCAG AA min, primary üzeri beyaz AAA.
 */

export const Colors = {
  light: {
    bg: '#F2F3F5',
    surface: '#FFFFFF',
    surface2: '#E9EAEDFF',
    ink: '#15171C',
    ink2: 'rgba(21,23,28,0.65)',
    ink3: 'rgba(21,23,28,0.45)',
    line: 'rgba(21,23,28,0.10)',
    primary: '#FF4A24',
    primaryDeep: '#DE3A16',
    onPrimary: '#FFFFFF',
    pop: '#F2A93B',
    success: '#2E7D4F',
    warn: '#C97A1A',
    danger: '#D93748',

    // backward-compat aliases (used by scaffold tutorial bits — kept so we don't break legacy refs)
    text: '#15171C',
    background: '#F2F3F5',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#E9EAED',
    textSecondary: 'rgba(21,23,28,0.65)',
  },
  dark: {
    bg: '#0E1014',
    surface: '#181B22',
    surface2: '#1F232C',
    ink: '#F5F6F8',
    ink2: 'rgba(245,246,248,0.65)',
    ink3: 'rgba(245,246,248,0.45)',
    line: 'rgba(255,255,255,0.08)',
    primary: '#FF5E3A',
    primaryDeep: '#DE3A16',
    onPrimary: '#FFFFFF',
    pop: '#F2A93B',
    success: '#4FCB85',
    warn: '#E8A653',
    danger: '#FF6470',

    text: '#F5F6F8',
    background: '#0E1014',
    backgroundElement: '#181B22',
    backgroundSelected: '#1F232C',
    textSecondary: 'rgba(245,246,248,0.65)',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

/**
 * Font ailesi — names match @expo-google-fonts/* exports.
 * Self-host edilmiş, splash sırasında yüklenir.
 */
export const FontFamily = {
  display: 'BricolageGrotesque_700Bold',
  displayHeavy: 'BricolageGrotesque_800ExtraBold',
  italicAccent: 'InstrumentSerif_400Regular_Italic',
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemi: 'Inter_600SemiBold',
  bodyBold: 'Inter_700Bold',
} as const;

// Legacy alias kept so scaffold components compile until rewritten.
export const Fonts = Platform.select({
  ios: { sans: 'system-ui', serif: 'ui-serif', rounded: 'ui-rounded', mono: 'ui-monospace' },
  default: { sans: 'normal', serif: 'serif', rounded: 'normal', mono: 'monospace' },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

/**
 * Tipografi skalası — spec'teki TR isimlerle.
 * lineHeight'lar generous (mobile reading comfort).
 */
export const Typography = {
  displayXL: { fontFamily: FontFamily.displayHeavy, fontSize: 32, lineHeight: 36, letterSpacing: -0.5 },
  displayL: { fontFamily: FontFamily.displayHeavy, fontSize: 26, lineHeight: 30, letterSpacing: -0.4 },
  displayM: { fontFamily: FontFamily.display, fontSize: 20, lineHeight: 24, letterSpacing: -0.2 },
  bodyL: { fontFamily: FontFamily.body, fontSize: 16, lineHeight: 24 },
  body: { fontFamily: FontFamily.body, fontSize: 14, lineHeight: 20 },
  bodyS: { fontFamily: FontFamily.body, fontSize: 13, lineHeight: 18 },
  caption: { fontFamily: FontFamily.bodyMedium, fontSize: 11, lineHeight: 14 },
  overline: {
    fontFamily: FontFamily.bodySemi,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 1,
    textTransform: 'uppercase' as const,
  },
  italicAccent: { fontFamily: FontFamily.italicAccent, fontSize: 32, lineHeight: 36 },
  italicAccentL: { fontFamily: FontFamily.italicAccent, fontSize: 26, lineHeight: 30 },
} as const;

export type TypoVariant = keyof typeof Typography;

/**
 * Spacing — 4/8/12/16/20/24/32/48
 */
export const Spacing = {
  // semantic
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  jumbo: 48,
  // legacy scaffold aliases (so scripts/reset-project etc. don't break)
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const Radii = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 24,
  pill: 999,
} as const;

export const Shadow = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 4,
  },
  buttonPrimary: {
    shadowColor: '#FF4A24',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 6,
  },
} as const;

export const Motion = {
  fast: 150,
  base: 220,
  slow: 320,
  // cubic-bezier(.2,.8,.2,1) — RN'de easing function olarak Reanimated tarafında kullanılır
  easing: [0.2, 0.8, 0.2, 1] as const,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
