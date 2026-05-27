import { Image } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { Sticker } from '@/components/ui/sticker';
import { Motion, Radii, Shadow, Spacing, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type Experience = {
  id: string;
  title: string;
  category: string;
  area: string;
  when: string;
  price: string;
  matchScore?: number; // 0-100
  imageUri: string;
};

type Props = {
  data: Experience;
  width?: number;
  onPress?: () => void;
};

export function ExperienceCard({ data, width = 240, onPress }: Props) {
  const theme = useTheme();
  const scale = useSharedValue(1);

  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Animated.View style={[animated, { width }]}>
      <Pressable
        onPressIn={() => (scale.value = withTiming(0.985, { duration: Motion.fast }))}
        onPressOut={() => (scale.value = withTiming(1, { duration: Motion.base }))}
        onPress={onPress}>
        <View style={[styles.card, { backgroundColor: theme.surface }, Shadow.card]}>
          <View style={styles.imageWrap}>
            <Image
              source={{ uri: data.imageUri }}
              style={styles.image}
              contentFit="cover"
              transition={300}
            />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.55)']}
              style={styles.gradient}
              pointerEvents="none"
            />
            {data.matchScore != null && (
              <View style={styles.stickerSlot}>
                <Sticker label={`%${data.matchScore} sana göre ⚡`} />
              </View>
            )}
            <View style={styles.areaSlot}>
              <View style={[styles.areaPill, { backgroundColor: 'rgba(255,255,255,0.95)' }]}>
                <ThemedText style={[Typography.caption, { color: '#15171C', fontWeight: '700' as const }]}>
                  {data.area}
                </ThemedText>
              </View>
            </View>
          </View>

          <View style={styles.body}>
            <ThemedText variant="overline" color="ink3">
              {data.category}
            </ThemedText>
            <ThemedText variant="displayM" color="ink" numberOfLines={2} style={{ marginTop: 4 }}>
              {data.title}
            </ThemedText>
            <View style={styles.meta}>
              <ThemedText variant="bodyS" color="ink2">
                {data.when}
              </ThemedText>
              <View style={[styles.dot, { backgroundColor: theme.ink3 }]} />
              <ThemedText variant="bodyS" color="ink">
                {data.price}
              </ThemedText>
            </View>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radii.lg,
    overflow: 'hidden',
  },
  imageWrap: {
    position: 'relative',
    aspectRatio: 4 / 5,
    backgroundColor: '#E9EAED',
  },
  image: { width: '100%', height: '100%' },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '50%',
  },
  stickerSlot: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
  },
  areaSlot: {
    position: 'absolute',
    left: Spacing.md,
    bottom: Spacing.md,
  },
  areaPill: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  body: {
    padding: Spacing.lg,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  dot: { width: 3, height: 3, borderRadius: 999 },
});
