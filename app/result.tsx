import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
} from 'react-native-reanimated';
import { useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GradientButton } from '../components/GradientButton';
import { PressableScale } from '../components/PressableScale';
import { PALETTE, STORY_ATTRIBUTION, STORY_TEXT, VIBES } from '../constants/content';
import { colors, fonts } from '../constants/tokens';

export default function ResultScreen() {
  const router = useRouter();
  const cardScale = useSharedValue(0.92);
  const cardOpacity = useSharedValue(0);

  useEffect(() => {
    cardOpacity.value = withDelay(100, withSpring(1, { damping: 14 }));
    cardScale.value = withDelay(100, withSpring(1, { damping: 12, stiffness: 140 }));
  }, [cardOpacity, cardScale]);

  const cardStyle = useAnimatedStyle(() => ({
    opacity: cardOpacity.value,
    transform: [{ scale: cardScale.value }],
  }));

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.navBar}>
        <PressableScale onPress={() => router.back()} scaleTo={0.9}>
          <Text style={styles.back}>←</Text>
        </PressableScale>
        <Text style={styles.navTitle}>Your Memento</Text>
        <Text style={styles.expand}>⤢</Text>
      </View>

      <Animated.View style={[styles.storyCard, cardStyle]}>
        <LinearGradient
          colors={['#120A1E', '#231232', '#0A1228']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.cardGradient}
        >
          <View style={styles.vibeTag}>
            <Text style={styles.vibeTagText}>{VIBES[0].tag}</Text>
          </View>
          <Text style={styles.cardDate}>Jun 8, 2025</Text>
          <Text style={styles.storyText}>{STORY_TEXT}</Text>
          <Text style={styles.attribution}>{STORY_ATTRIBUTION}</Text>
          <View style={styles.divider} />
          <View style={styles.paletteRow}>
            <Text style={styles.paletteLabel}>Palette from your photos</Text>
            <View style={styles.swatches}>
              {PALETTE.map((c) => (
                <View key={c} style={[styles.swatch, { backgroundColor: c }]} />
              ))}
            </View>
          </View>
          <Text style={styles.watermark}>makeyours → memento.app</Text>
        </LinearGradient>
      </Animated.View>

      <View style={styles.actionRow}>
        <View style={styles.halfBtn}>
          <GradientButton
            label="Share ↗"
            colors={[colors.pink, colors.purple]}
            onPress={() => {}}
          />
        </View>
        <PressableScale
          style={styles.animateBtn}
          onPress={() => router.push('/preview')}
        >
          <Text style={styles.animateText}>Animate 🎬</Text>
        </PressableScale>
      </View>

      <View style={styles.secondary}>
        <PressableScale haptic={false} onPress={() => {}}>
          <Text style={styles.secondaryPrimary}>↓ Save to Camera Roll</Text>
        </PressableScale>
        <PressableScale haptic={false} onPress={() => router.replace('/upload')}>
          <Text style={styles.secondaryMuted}>↺ Regenerate story</Text>
        </PressableScale>
      </View>

      <View style={styles.flex} />
      <View style={styles.homeIndicator} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 44,
    marginBottom: 16,
  },
  back: { fontFamily: fonts.family, fontSize: 20, color: colors.textPrimary },
  navTitle: { fontFamily: fonts.familyBold, fontSize: 17, color: colors.textPrimary },
  expand: { fontFamily: fonts.family, fontSize: 18, color: colors.textSecondary },
  storyCard: {
    height: 360,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: colors.pink,
    marginBottom: 16,
  },
  cardGradient: {
    flex: 1,
    padding: 24,
    gap: 14,
  },
  vibeTag: {
    alignSelf: 'flex-start',
    borderRadius: 20,
    backgroundColor: 'rgba(255, 60, 172, 0.2)',
    borderWidth: 1,
    borderColor: colors.pink,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  vibeTagText: {
    fontFamily: fonts.familyBold,
    fontSize: 11,
    color: colors.pink,
  },
  cardDate: {
    fontFamily: fonts.family,
    fontSize: 11,
    color: colors.textMuted,
    textAlign: 'right',
  },
  storyText: {
    fontFamily: fonts.family,
    fontSize: 18,
    lineHeight: 28,
    color: colors.textPrimary,
  },
  attribution: {
    fontFamily: fonts.family,
    fontSize: 14,
    color: colors.textSecondary,
  },
  divider: { height: 1, backgroundColor: colors.border },
  paletteRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  paletteLabel: {
    fontFamily: fonts.family,
    fontSize: 11,
    color: colors.textMuted,
    marginRight: 4,
  },
  swatches: { flexDirection: 'row', gap: 6 },
  swatch: { width: 20, height: 20, borderRadius: 10 },
  watermark: {
    fontFamily: fonts.family,
    fontSize: 11,
    color: 'rgba(255, 60, 172, 0.4)',
  },
  actionRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  halfBtn: { flex: 1 },
  animateBtn: {
    flex: 1,
    height: 60,
    borderRadius: 14,
    backgroundColor: colors.bgElevated,
    borderWidth: 1.5,
    borderColor: colors.yellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  animateText: {
    fontFamily: fonts.familyBold,
    fontSize: 16,
    color: colors.yellow,
  },
  secondary: { alignItems: 'center', gap: 12 },
  secondaryPrimary: {
    fontFamily: fonts.family,
    fontSize: 13,
    color: colors.textSecondary,
  },
  secondaryMuted: {
    fontFamily: fonts.family,
    fontSize: 13,
    color: colors.textMuted,
  },
  flex: { flex: 1 },
  homeIndicator: {
    alignSelf: 'center',
    width: 134,
    height: 5,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginBottom: 8,
  },
});
