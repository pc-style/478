import { Spacing, Typography } from '@/constants/theme';
import { useColors } from '@/contexts/theme-context';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

export default function ModalScreen() {
  const colors = useColors();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Animated.Text style={[styles.title, Typography.title1, { color: colors.text }]}>
          The 4-7-8 Technique
        </Animated.Text>

        <View style={styles.step}>
          <Animated.Text style={[styles.stepNumber, Typography.title2, { color: colors.primary }]}>
            4
          </Animated.Text>
          <Animated.Text style={[styles.stepText, Typography.body, { color: colors.textSecondary }]}>
            Breathe in quietly through your nose for 4 seconds
          </Animated.Text>
        </View>

        <View style={styles.step}>
          <Animated.Text style={[styles.stepNumber, Typography.title2, { color: colors.primary }]}>
            7
          </Animated.Text>
          <Animated.Text style={[styles.stepText, Typography.body, { color: colors.textSecondary }]}>
            Hold your breath for 7 seconds
          </Animated.Text>
        </View>

        <View style={styles.step}>
          <Animated.Text style={[styles.stepNumber, Typography.title2, { color: colors.primary }]}>
            8
          </Animated.Text>
          <Animated.Text style={[styles.stepText, Typography.body, { color: colors.textSecondary }]}>
            Exhale completely through your mouth for 8 seconds
          </Animated.Text>
        </View>

        <Animated.Text style={[styles.note, Typography.footnote, { color: colors.textMuted }]}>
          Practice this cycle at least twice daily. With time, it becomes more effective at
          inducing relaxation and improving sleep quality.
        </Animated.Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: Spacing.lg,
  },
  title: {
    marginBottom: Spacing.xl,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.lg,
    gap: Spacing.md,
  },
  stepNumber: {
    width: 40,
  },
  stepText: {
    flex: 1,
    lineHeight: 24,
  },
  note: {
    marginTop: Spacing.lg,
    lineHeight: 20,
  },
});
