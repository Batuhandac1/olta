import { Pressable, PressableProps, StyleSheet, View, ViewProps } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { Motion, Radii, Shadow, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type CardProps = ViewProps &
  Pick<PressableProps, 'onPress'> & {
    interactive?: boolean;
  };

export function Card({ children, style, onPress, interactive, ...rest }: CardProps) {
  const theme = useTheme();
  const scale = useSharedValue(1);

  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const inner = (
    <View
      style={[
        styles.base,
        { backgroundColor: theme.surface },
        Shadow.card,
        style as object,
      ]}
      {...rest}>
      {children}
    </View>
  );

  if (!onPress && !interactive) return inner;

  return (
    <Animated.View style={animated}>
      <Pressable
        onPressIn={() => (scale.value = withTiming(0.985, { duration: Motion.fast }))}
        onPressOut={() => (scale.value = withTiming(1, { duration: Motion.base }))}
        onPress={onPress}>
        {inner}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    overflow: 'hidden',
  },
});
