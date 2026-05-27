import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Button } from '@/components/ui/button';
import { Pill } from '@/components/ui/pill';
import { Motion, Spacing, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const INTERESTS = [
  'Seramik',
  'Pilates',
  'Doğa yürüyüşü',
  'Yemek',
  'Şarap',
  'Konser',
  'Stand-up',
  'Tiyatro',
  'Resim',
  'Sörf',
  'Yoga',
  'Fotoğraf',
  'Bisiklet',
  'Sinema',
  'Müze',
  'Kahve',
  'Dans',
  'Kayak',
] as const;

const MIN = 3;

export default function Onboarding() {
  const theme = useTheme();
  const router = useRouter();
  const [picked, setPicked] = useState<Set<string>>(new Set());

  const toggle = (key: string) => {
    setPicked((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const remaining = Math.max(0, MIN - picked.size);
  const canGo = picked.size >= MIN;

  const helperLine = useMemo(() => {
    if (canGo) return `${picked.size} seçildi — hazırız.`;
    return `En az ${MIN} seç — ${remaining} kaldı.`;
  }, [canGo, picked.size, remaining]);

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView edges={['top', 'bottom']} style={styles.safe}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}>
          <Animated.View entering={FadeInDown.duration(Motion.slow)}>
            <ThemedText variant="overline" color="ink3">
              salam ege 👋
            </ThemedText>
            <View style={{ height: Spacing.sm }} />
            <View style={styles.headlineRow}>
              <ThemedText variant="displayXL" color="ink">
                Neler ilgini{' '}
              </ThemedText>
              <ThemedText style={[Typography.italicAccent, { color: theme.primary }]}>
                çeker
              </ThemedText>
              <ThemedText variant="displayXL" color="ink">
                ?
              </ThemedText>
            </View>
            <View style={{ height: Spacing.sm }} />
            <ThemedText variant="bodyL" color="ink2">
              En az 3 seç, feed&apos;ini buna göre kuralım.
            </ThemedText>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.delay(80).duration(Motion.slow)}
            style={styles.pillWrap}>
            {INTERESTS.map((label, i) => (
              <Animated.View
                key={label}
                entering={FadeInDown.delay(120 + i * 30).duration(Motion.slow)}>
                <Pill label={label} selected={picked.has(label)} onPress={() => toggle(label)} />
              </Animated.View>
            ))}
          </Animated.View>
        </ScrollView>

        <View style={[styles.footer, { backgroundColor: theme.bg, borderTopColor: theme.line }]}>
          <ThemedText variant="bodyS" color="ink2" style={{ marginBottom: Spacing.md }}>
            {helperLine}
          </ThemedText>
          <Button
            label="Hadi başlayalım"
            block
            disabled={!canGo}
            onPress={() => router.replace('/')}
          />
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  safe: { flex: 1 },
  scroll: {
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.xxxl,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.xxl,
  },
  headlineRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'baseline',
  },
  pillWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  footer: {
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
});
