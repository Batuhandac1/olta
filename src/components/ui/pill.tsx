import { Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Variant = 'default' | 'selected' | 'ghost';

export type PillProps = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  variant?: Variant;
};

export function Pill({ label, selected, onPress, variant = 'default' }: PillProps) {
  const theme = useTheme();
  const isSelected = selected || variant === 'selected';

  const bg = isSelected ? theme.primary : variant === 'ghost' ? 'transparent' : theme.surface;
  const fg = isSelected ? theme.onPrimary : theme.ink;
  const border = isSelected ? 'transparent' : theme.line;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: bg, borderColor: border, opacity: pressed ? 0.85 : 1 },
      ]}>
      <ThemedText style={[Typography.body, { color: fg, fontWeight: '600' as const }]}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 2,
    borderRadius: Radii.pill,
    borderWidth: StyleSheet.hairlineWidth,
  },
});
