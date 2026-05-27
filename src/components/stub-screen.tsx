import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Props = {
  overline: string;
  title: string;
  accent?: string;
  body?: string;
};

/** Geçici placeholder — sonraki PR'larda gerçek içerikle değişecek. */
export function StubScreen({ overline, title, accent, body }: Props) {
  const theme = useTheme();
  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView edges={['top']} style={styles.safe}>
        <View style={styles.content}>
          <ThemedText variant="overline" color="ink3">
            {overline}
          </ThemedText>
          <View style={{ height: Spacing.sm }} />
          <View style={styles.row}>
            <ThemedText variant="displayXL" color="ink">
              {title}
            </ThemedText>
            {accent && (
              <ThemedText style={[Typography.italicAccent, { color: theme.primary }]}>
                {' '}
                {accent}
              </ThemedText>
            )}
          </View>
          {body && (
            <ThemedText variant="bodyL" color="ink2" style={{ marginTop: Spacing.lg }}>
              {body}
            </ThemedText>
          )}
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  safe: { flex: 1 },
  content: {
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.xxxl,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'baseline',
  },
});
