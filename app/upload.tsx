import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GradientButton } from '../components/GradientButton';
import { PressableScale } from '../components/PressableScale';
import { VibeChip } from '../components/VibeChip';
import { VIBES } from '../constants/content';
import { colors, fonts } from '../constants/tokens';

function PhotoSlot({
  large,
  label,
  accent,
  onPress,
}: {
  large?: boolean;
  label?: string;
  accent?: boolean;
  onPress?: () => void;
}) {
  const scale = useSharedValue(1);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <PressableScale
      scaleTo={0.97}
      onPress={() => {
        scale.value = withSpring(1.02, { damping: 8 }, () => {
          scale.value = withSpring(1);
        });
        onPress?.();
      }}
      style={large ? styles.slotMainWrap : styles.slotSideWrap}
    >
      <Animated.View
        style={[
          large ? styles.slotMain : styles.slotSide,
          accent ? styles.slotAccent : styles.slotMuted,
          style,
        ]}
      >
        <Text style={[styles.plus, accent ? styles.plusAccent : styles.plusMuted]}>
          +
        </Text>
        {label && (
          <Text style={[styles.slotLabel, accent && styles.slotLabelAccent]}>{label}</Text>
        )}
      </Animated.View>
    </PressableScale>
  );
}

export default function UploadScreen() {
  const router = useRouter();
  const [photoCount, setPhotoCount] = useState(0);
  const [vibe, setVibe] = useState<string>(VIBES[0].id);

  const addPhoto = () => setPhotoCount((c) => Math.min(5, c + 1));

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.navBar}>
          <PressableScale onPress={() => router.back()} scaleTo={0.9}>
            <View style={styles.navLeft}>
              <Text style={styles.back}>←</Text>
              <Text style={styles.brand}>memento</Text>
            </View>
          </PressableScale>
          <View style={styles.avatar} />
        </View>

        <Text style={styles.title}>Add your photos</Text>
        <Text style={styles.subtitle}>Choose 1–5 photos · up to 10 MB each</Text>

        <View style={styles.photoGrid}>
          <PhotoSlot large accent label="Add photo" onPress={addPhoto} />
          <View style={styles.sideColumn}>
            <PhotoSlot onPress={addPhoto} />
            <PhotoSlot onPress={addPhoto} />
          </View>
        </View>

        <Text style={styles.counter}>{photoCount} / 5 photos selected</Text>

        <Text style={styles.vibeLabel}>Choose your vibe</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll}>
          <View style={styles.chipsRow}>
            {VIBES.map((v) => (
              <VibeChip
                key={v.id}
                label={v.label}
                active={vibe === v.id}
                onPress={() => setVibe(v.id)}
              />
            ))}
          </View>
        </ScrollView>

        <Text style={styles.freeLabel}>Your first memento is free ✦</Text>

        <GradientButton
          label="Write My Story →"
          colors={[colors.yellow, colors.pink]}
          textColor={colors.bgPrimary}
          onPress={() =>
            router.push({ pathname: '/processing', params: { vibe } })
          }
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bgPrimary },
  content: { paddingTop: 12, paddingHorizontal: 20, paddingBottom: 40, gap: 20 },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 44,
  },
  navLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  back: { fontFamily: fonts.family, fontSize: 20, color: colors.textPrimary },
  brand: { fontFamily: fonts.familyBold, fontSize: 17, color: colors.textPrimary },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.bgElevated,
  },
  title: {
    fontFamily: fonts.familyBold,
    fontSize: 32,
    color: colors.textPrimary,
  },
  subtitle: {
    fontFamily: fonts.family,
    fontSize: 14,
    color: colors.textMuted,
    marginTop: -12,
  },
  photoGrid: { flexDirection: 'row', gap: 10, height: 300 },
  slotMainWrap: { width: 170 },
  slotSideWrap: { flex: 1 },
  sideColumn: { width: 170, gap: 10 },
  slotMain: {
    height: 300,
    borderRadius: 16,
    backgroundColor: colors.bgElevated,
    borderWidth: 2,
    borderColor: 'rgba(255, 60, 172, 0.5)',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  slotSide: {
    height: 145,
    borderRadius: 12,
    backgroundColor: colors.bgElevated,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotAccent: {},
  slotMuted: {},
  plus: { fontFamily: fonts.familyLight, fontSize: 40 },
  plusAccent: { color: colors.pink, fontSize: 40 },
  plusMuted: { color: colors.textMuted, fontSize: 28 },
  slotLabel: { fontFamily: fonts.familyMedium, fontSize: 13, color: colors.pink },
  slotLabelAccent: {},
  counter: { fontFamily: fonts.family, fontSize: 12, color: colors.textMuted },
  vibeLabel: { fontFamily: fonts.familyBold, fontSize: 16, color: colors.textPrimary },
  chipsScroll: { marginHorizontal: -20, paddingHorizontal: 20 },
  chipsRow: { flexDirection: 'row', gap: 8, paddingRight: 20 },
  freeLabel: {
    fontFamily: fonts.family,
    fontSize: 12,
    color: colors.textMuted,
    textAlign: 'center',
  },
});
