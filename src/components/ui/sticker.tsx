import { useEffect } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import { AccessibilityInfo } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type StickerProps = {
  label: string;
  /** Sallanma derecesi maks (default 3°). */
  wiggle?: number;
};

/**
 * Saffron pill rozet — match score / vurgu. Hafif wiggle (3° max, 3.6s loop).
 * Reduce-motion ON ise sabit dur.
 */
export function Sticker({ label, wiggle = 3 }: StickerProps) {
  const theme = useTheme();
  const rotation = useSharedValue(-wiggle);

  useEffect(() => {
    let cancelled = false;
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (cancelled || reduce) return;
      rotation.value = withRepeat(
        withSequence(
          withTiming(wiggle, { duration: 1800, easing: Easing.inOut(Easing.quad) }),
          withTiming(-wiggle, { duration: 1800, easing: Easing.inOut(Easing.quad) }),
        ),
        -1,
        false,
      );
    });
    return () => {
      cancelled = true;
      cancelAnimation(rotation);
    };
  }, [wiggle, rotation]);

  const animated = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <Animated.View style={[styles.base, { backgroundColor: theme.pop }, animated]}>
      <ThemedText style={[Typography.caption, { color: '#15171C', fontWeight: '700' as const }]}>
        {label}
      </ThemedText>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: Spacing.xs,
    borderRadius: Radii.pill,
  },
});
