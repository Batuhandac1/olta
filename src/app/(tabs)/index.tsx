import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ExperienceCard, type Experience } from '@/components/experience-card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Motion, Spacing, Typography } from '@/constants/theme';
import { featured, forYou, nearby } from '@/data/experiences';
import { useTheme } from '@/hooks/use-theme';

export default function Home() {
  const theme = useTheme();

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView edges={['top']} style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}>
          {/* Header */}
          <Animated.View entering={FadeInDown.duration(Motion.slow)} style={styles.header}>
            <ThemedText variant="overline" color="ink3">
              salam ege 👋
            </ThemedText>
            <View style={{ height: Spacing.sm }} />
            <View style={styles.headlineRow}>
              <ThemedText variant="displayXL" color="ink">
                bu cuma{' '}
              </ThemedText>
              <ThemedText style={[Typography.italicAccent, { color: theme.primary }]}>
                neredeyiz
              </ThemedText>
              <ThemedText variant="displayXL" color="ink">
                ?
              </ThemedText>
            </View>
          </Animated.View>

          <Section title="Bu hafta öne çıkanlar" data={featured} delay={80} />
          <Section title="Sana göre" data={forYou} delay={160} />
          <Section title="Yakınında" data={nearby} delay={240} />

          <View style={{ height: Spacing.jumbo }} />
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

function Section({ title, data, delay }: { title: string; data: Experience[]; delay: number }) {
  return (
    <Animated.View
      entering={FadeInDown.delay(delay).duration(Motion.slow)}
      style={styles.section}>
      <View style={styles.sectionHead}>
        <ThemedText variant="displayM" color="ink">
          {title}
        </ThemedText>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}>
        {data.map((item) => (
          <ExperienceCard key={item.id} data={item} />
        ))}
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: {
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.xxl,
  },
  header: {
    paddingHorizontal: Spacing.xxl,
  },
  headlineRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'baseline',
  },
  section: {
    gap: Spacing.md,
  },
  sectionHead: {
    paddingHorizontal: Spacing.xxl,
  },
  row: {
    paddingHorizontal: Spacing.xxl,
    gap: Spacing.lg,
  },
});
