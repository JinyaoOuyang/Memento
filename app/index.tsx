import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FadeSlideIn } from '../components/FadeSlideIn';
import { GradientButton } from '../components/GradientButton';
import { PressableScale } from '../components/PressableScale';
import { colors, fonts } from '../constants/tokens';

export default function SplashScreen() {
  const router = useRouter();
  const logoScale = useSharedValue(1);

  useEffect(() => {
    logoScale.value = withRepeat(
      withSequence(
        withTiming(1.06, { duration: 1400 }),
        withTiming(1, { duration: 1400 }),
      ),
      -1,
    );
  }, [logoScale]);

  const logoStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }],
  }));

  return (
    <SafeAreaView style={styles.screen}>
      <FadeSlideIn delay={0}>
        <Animated.View style={[styles.logoBadge, logoStyle]}>
          <LinearGradient
            colors={[colors.pink, colors.purple]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logoGradient}
          >
            <Text style={styles.logoEmoji}>📸</Text>
          </LinearGradient>
        </Animated.View>
      </FadeSlideIn>

      <View style={styles.spacer40} />

      <FadeSlideIn delay={120}>
        <Text style={styles.headline}>
          Your memories,{'\n'}written beautifully.
        </Text>
      </FadeSlideIn>

      <FadeSlideIn delay={220}>
        <Text style={styles.subtext}>
          Turn your photos into cinematic{'\n'}stories in seconds ✨
        </Text>
      </FadeSlideIn>

      <View style={styles.spacer60} />

      <FadeSlideIn delay={320}>
        <GradientButton
          label="Make My Memento ✨"
          colors={[colors.pink, colors.purple]}
          shimmer
          onPress={() => router.push('/upload')}
        />
      </FadeSlideIn>

      <FadeSlideIn delay={400}>
        <PressableScale haptic={false} onPress={() => {}}>
          <Text style={styles.signIn}>Already have an account? Sign in →</Text>
        </PressableScale>
      </FadeSlideIn>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
    paddingTop: 40,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  logoBadge: {
    width: 72,
    height: 72,
    borderRadius: 20,
    overflow: 'hidden',
  },
  logoGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoEmoji: {
    fontSize: 32,
    color: colors.textPrimary,
  },
  spacer40: { height: 40 },
  spacer60: { height: 60 },
  headline: {
    fontFamily: fonts.familyBold,
    fontSize: 44,
    lineHeight: 48,
    color: colors.textPrimary,
    width: 350,
  },
  subtext: {
    marginTop: 24,
    fontFamily: fonts.family,
    fontSize: 16,
    lineHeight: 24,
    color: colors.textSecondary,
    width: 350,
  },
  signIn: {
    marginTop: 24,
    fontFamily: fonts.family,
    fontSize: 13,
    color: colors.textMuted,
    textAlign: 'center',
    width: 350,
  },
});
