import { View, type ViewProps } from 'react-native';

import { ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type ThemedViewProps = ViewProps & {
  /** Renk token'ı. Default 'bg'. */
  surface?: ThemeColor;
  /** Legacy: aynı API'ye sahip eski 'type' prop'u. */
  type?: ThemeColor;
};

export function ThemedView({ style, surface, type, ...rest }: ThemedViewProps) {
  const theme = useTheme();
  const key = surface ?? type ?? 'bg';
  return <View style={[{ backgroundColor: theme[key] ?? theme.bg }, style]} {...rest} />;
}
