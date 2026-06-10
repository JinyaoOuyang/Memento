import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BlinkingCursor } from '../components/BlinkingCursor';
import { GradientButton } from '../components/GradientButton';
import { PressableScale } from '../components/PressableScale';
import { STORY_PREVIEW, VIBES } from '../constants/content';
import { colors, fonts } from '../constants/tokens';

export default function PreviewScreen() {
  const router = useRouter();
  const [typed, setTyped] = useState('');
  const scrubber = useSharedValue(0.3);

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(STORY_PREVIEW.slice(0, i));
      if (i >= STORY_PREVIEW.length) clearInterval(id);
    }, 45);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    scrubber.value = withRepeat(
      withTiming(0.75, { duration: 8000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
  }, [scrubber]);

  const fillStyle = useAnimatedStyle(() => ({
    width: `${scrubber.value * 100}%`,
  }));

  return (
    <View style={styles.screen}>
      <SafeAreaView style={styles.topBar}>
        <Text style={styles.brand}>memento</Text>
        <View style={styles.topRight}>
          <Text style={styles.animatedLabel}>✦ animated</Text>
          <PressableScale onPress={() => router.back()} scaleTo={0.9}>
            <Text style={styles.close}>✕</Text>
          </PressableScale>
        </View>
      </SafeAreaView>

      <View style={styles.photoArea}>
        <View style={styles.grid}>
          {[0, 1, 2, 3].map((i) => (
            <View key={i} style={styles.gridCell} />
          ))}
        </View>
        <LinearGradient
          colors={['#000000', 'transparent', 'transparent', '#000000']}
          locations={[0, 0.25, 0.75, 1]}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.vibeTag}>
          <Text style={styles.vibeText}>{VIBES[0].tag}</Text>
        </View>
        <View style={styles.storyBlock}>
          <Text style={styles.storyText}>{typed}</Text>
          {typed.length > 0 && <BlinkingCursor />}
        </View>
      </View>

      <View style={styles.bottomBar}>
        <View style={styles.scrubberTrack}>
          <Animated.View style={[styles.scrubberFillWrap, fillStyle]}>
            <View style={styles.scrubberFill} />
          </Animated.View>
        </View>
        <View style={styles.timeRow}>
          <Text style={styles.timeCurrent}>0:04</Text>
          <Text style={styles.timeTotal}>0:12</Text>
        </View>
        <View style={styles.controls}>
          <PressableScale scaleTo={0.88} onPress={() => {}}>
            <Text style={styles.controlIcon}>⏮</Text>
          </PressableScale>
          <PressableScale scaleTo={0.88} onPress={() => {}}>
            <Text style={styles.controlIconLarge}>⏸</Text>
          </PressableScale>
          <PressableScale scaleTo={0.88} onPress={() => {}}>
            <Text style={styles.controlIcon}>⏭</Text>
          </PressableScale>
        </View>
        <GradientButton
          label="Share ↗"
          colors={[colors.pink, colors.purple]}
          onPress={() => {}}
          style={styles.shareBtn}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#000000' },
  topBar: {
    height: 80,
    paddingHorizontal: 20,
    paddingVertical: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#000000',
  },
  brand: { fontFamily: fonts.familyBold, fontSize: 14, color: colors.textPrimary },
  topRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  animatedLabel: { fontFamily: fonts.family, fontSize: 12, color: colors.pink },
  close: { fontFamily: fonts.family, fontSize: 18, color: colors.textMuted },
  photoArea: { height: 480, backgroundColor: colors.bgElevated },
  grid: { flex: 1, flexDirection: 'row', flexWrap: 'wrap' },
  gridCell: {
    width: '50%',
    height: '50%',
    backgroundColor: colors.bgElevated,
    borderWidth: 0.5,
    borderColor: '#000000',
  },
  vibeTag: {
    position: 'absolute',
    top: 24,
    left: 20,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 60, 172, 0.2)',
    borderWidth: 1,
    borderColor: colors.pink,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  vibeText: {
    fontFamily: fonts.familyBold,
    fontSize: 11,
    color: colors.pink,
  },
  storyBlock: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 44,
    flexDirection: 'row',
    alignItems: 'flex-end',
    flexWrap: 'wrap',
    gap: 0,
  },
  storyText: {
    fontFamily: fonts.familyBold,
    fontSize: 28,
    lineHeight: 32,
    color: colors.textPrimary,
  },
  bottomBar: {
    flex: 1,
    backgroundColor: '#000000',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
    gap: 14,
  },
  scrubberTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.scrubberTrack,
    overflow: 'hidden',
  },
  scrubberFillWrap: { height: 4 },
  scrubberFill: {
    flex: 1,
    backgroundColor: colors.pink,
    borderRadius: 2,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeCurrent: {
    fontFamily: fonts.family,
    fontSize: 12,
    color: colors.textSecondary,
  },
  timeTotal: {
    fontFamily: fonts.family,
    fontSize: 12,
    color: colors.textMuted,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  controlIcon: {
    fontFamily: fonts.family,
    fontSize: 24,
    color: colors.textPrimary,
  },
  controlIconLarge: {
    fontFamily: fonts.family,
    fontSize: 28,
    color: colors.textPrimary,
  },
  shareBtn: { marginTop: 4 },
});
