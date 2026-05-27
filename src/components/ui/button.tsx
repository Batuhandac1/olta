import * as Haptics from 'expo-haptics';
import { ReactNode } from 'react';
import { Platform, Pressable, PressableProps, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { Motion, Radii, Shadow, Spacing, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Tone = 'primary' | 'secondary' | 'ghost';

export type ButtonProps = Omit<PressableProps, 'children'> & {
  label: string;
  tone?: Tone;
  /** Genişliği üst kapsayıcıya yay. */
  block?: boolean;
  leading?: ReactNode;
  trailing?: ReactNode;
};

export function Button({
  label,
  tone = 'primary',
  block,
  leading,
  trailing,
  onPressIn,
  onPressOut,
  onPress,
  disabled,
  style,
  ...rest
}: ButtonProps) {
  const theme = useTheme();
  const scale = useSharedValue(1);

  const bg =
    tone === 'primary' ? theme.primary : tone === 'secondary' ? theme.surface : 'transparent';
  const fg =
    tone === 'primary'
      ? theme.onPrimary
      : tone === 'secondary'
        ? theme.ink
        : theme.ink2;
  const border = tone === 'secondary' ? theme.line : 'transparent';

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View
      style={[
        animatedStyle,
        block && { alignSelf: 'stretch' },
        tone === 'primary' && Shadow.buttonPrimary,
      ]}>
      <Pressable
        onPressIn={(e) => {
          scale.value = withTiming(0.985, { duration: Motion.fast });
          onPressIn?.(e);
        }}
        onPressOut={(e) => {
          scale.value = withTiming(1, { duration: Motion.base });
          onPressOut?.(e);
        }}
        onPress={(e) => {
          if (Platform.OS !== 'web') {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
          }
          onPress?.(e);
        }}
        disabled={disabled}
        style={({ pressed }) => [
          styles.base,
          {
            backgroundColor: bg,
            borderColor: border,
            borderWidth: tone === 'secondary' ? StyleSheet.hairlineWidth : 0,
            opacity: disabled ? 0.5 : pressed && tone !== 'primary' ? 0.85 : 1,
          },
          style as object,
        ]}
        {...rest}>
        {leading}
        <ThemedText style={[Typography.bodyL, { color: fg, fontWeight: '600' as const }]}>
          {label}
        </ThemedText>
        {trailing}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.xxl,
    paddingVertical: Spacing.lg,
    borderRadius: Radii.pill,
    minHeight: 52,
  },
});
