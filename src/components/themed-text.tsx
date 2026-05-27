import { StyleSheet, Text, type TextProps } from 'react-native';

import { ThemeColor, Typography, TypoVariant } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type ThemedTextProps = TextProps & {
  variant?: TypoVariant;
  /** Renk token'ı (ink/ink2/ink3/primary/...). Default 'ink'. */
  color?: ThemeColor;
  /** Legacy scaffold prop — type, korunuyor ki eski tutorial bileşenleri çalışmaya devam etsin. */
  type?: 'default' | 'title' | 'small' | 'smallBold' | 'subtitle' | 'link' | 'linkPrimary' | 'code';
  themeColor?: ThemeColor;
};

const legacyMap: Record<NonNullable<ThemedTextProps['type']>, TypoVariant> = {
  default: 'bodyL',
  title: 'displayXL',
  subtitle: 'displayL',
  small: 'body',
  smallBold: 'body',
  link: 'body',
  linkPrimary: 'body',
  code: 'caption',
};

export function ThemedText({ style, variant, type, color, themeColor, ...rest }: ThemedTextProps) {
  const theme = useTheme();
  const resolved = variant ?? (type ? legacyMap[type] : 'bodyL');
  const colorKey = color ?? themeColor ?? 'ink';

  return (
    <Text
      style={[
        Typography[resolved],
        { color: theme[colorKey] ?? theme.ink },
        type === 'linkPrimary' && { color: theme.primary },
        style,
      ]}
      {...rest}
    />
  );
}

// styles kept minimal — variants come from Typography tokens.
export const _styles = StyleSheet.create({});
