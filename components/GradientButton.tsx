import { LinearGradient } from 'expo-linear-gradient';
import { ReactNode } from 'react';
import { StyleSheet, Text, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useEffect } from 'react';
import { colors, fonts } from '../constants/tokens';
import { PressableScale } from './PressableScale';

type Props = {
  label: string;
  onPress?: () => void;
  colors: readonly [string, string, ...string[]];
  textColor?: string;
  style?: ViewStyle;
  shimmer?: boolean;
};

export function GradientButton({
  label,
  onPress,
  colors: gradientColors,
  textColor = colors.textPrimary,
  style,
  shimmer = false,
}: Props) {
  const shimmerX = useSharedValue(-1);

  useEffect(() => {
    if (!shimmer) return;
    shimmerX.value = withRepeat(
      withSequence(withTiming(1.2, { duration: 2200 }), withTiming(-1, { duration: 0 })),
      -1,
    );
  }, [shimmer, shimmerX]);

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shimmerX.value * 180 }],
    opacity: shimmer ? 0.35 : 0,
  }));

  return (
    <PressableScale onPress={onPress} style={[styles.wrap, style]}>
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={styles.gradient}
      >
        {shimmer && (
          <Animated.View style={[styles.shimmer, shimmerStyle]}>
            <LinearGradient
              colors={['transparent', 'rgba(255,255,255,0.45)', 'transparent']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={StyleSheet.absoluteFill}
            />
          </Animated.View>
        )}
        <Text style={[styles.label, { color: textColor }]}>{label}</Text>
      </LinearGradient>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
  },
  gradient: {
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: 120,
  },
  label: {
    fontFamily: fonts.familyBold,
    fontSize: 17,
  },
});
