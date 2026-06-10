import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ProcessingRings } from '../components/ProcessingRings';
import { colors, fonts } from '../constants/tokens';

const STEPS = [
  { icon: '📷', label: 'Analyzing', color: colors.pink },
  { icon: '✍️', label: 'Writing', color: colors.textSecondary },
  { icon: '🎴', label: 'Building card', color: colors.textMuted },
] as const;

export default function ProcessingScreen() {
  const router = useRouter();
  const progress = useSharedValue(0);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    progress.value = withTiming(0.63, { duration: 3200, easing: Easing.out(Easing.cubic) });

    const t1 = setTimeout(() => setActiveStep(1), 1100);
    const t2 = setTimeout(() => setActiveStep(2), 2200);
    const t3 = setTimeout(() => router.replace('/result'), 3600);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [progress, router]);

  const fillStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  return (
    <View style={styles.screen}>
      <LinearGradient
        colors={['rgba(138,43,226,0.4)', 'rgba(255,60,172,0.1)', colors.bgPrimary]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
      />
      <SafeAreaView style={styles.content}>
        <View style={styles.spacer} />
        <ProcessingRings />

        <Text style={styles.headline}>
          AI is crafting{'\n'}your story...
        </Text>
        <Text style={styles.subtext}>
          Analyzing mood · finding the narrative{'\n'}· picking the perfect words
        </Text>

        <View style={styles.track}>
          <Animated.View style={[styles.fillWrap, fillStyle]}>
            <LinearGradient
              colors={[colors.pink, colors.cyan]}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={styles.fill}
            />
          </Animated.View>
        </View>

        <View style={styles.stepsRow}>
          {STEPS.map((step, i) => (
            <Text
              key={step.label}
              style={[
                styles.step,
                {
                  color:
                    i === activeStep
                      ? colors.pink
                      : i < activeStep
                        ? colors.textSecondary
                        : colors.textMuted,
                },
              ]}
            >
              {step.icon} {step.label}
            </Text>
          ))}
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bgPrimary },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
    gap: 28,
  },
  spacer: { height: 140 },
  headline: {
    fontFamily: fonts.familyBold,
    fontSize: 32,
    lineHeight: 37,
    color: colors.textPrimary,
    textAlign: 'center',
    width: 350,
  },
  subtext: {
    fontFamily: fonts.family,
    fontSize: 15,
    lineHeight: 22,
    color: colors.textSecondary,
    textAlign: 'center',
    width: 350,
  },
  track: {
    width: 350,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.border,
    overflow: 'hidden',
  },
  fillWrap: { height: 6 },
  fill: { flex: 1, borderRadius: 3 },
  stepsRow: {
    width: 350,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  step: { fontFamily: fonts.family, fontSize: 11 },
});
