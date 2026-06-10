import { StyleSheet, Text } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useEffect } from 'react';
import { colors, fonts } from '../constants/tokens';
import { PressableScale } from './PressableScale';

type Props = {
  label: string;
  active: boolean;
  onPress: () => void;
};

export function VibeChip({ label, active, onPress }: Props) {
  const scale = useSharedValue(active ? 1.04 : 1);

  useEffect(() => {
    scale.value = withSpring(active ? 1.04 : 1, { damping: 14, stiffness: 280 });
  }, [active, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <PressableScale onPress={onPress} scaleTo={0.94} style={styles.press}>
      <Animated.View
        style={[
          styles.chip,
          active ? styles.chipActive : styles.chipDefault,
          animatedStyle,
        ]}
      >
        <Text style={[styles.text, active ? styles.textActive : styles.textDefault]}>
          {label}
        </Text>
      </Animated.View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  press: {
    flexShrink: 0,
  },
  chip: {
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1.5,
  },
  chipActive: {
    backgroundColor: 'rgba(255, 60, 172, 0.15)',
    borderColor: colors.pink,
  },
  chipDefault: {
    backgroundColor: colors.bgElevated,
    borderColor: colors.border,
  },
  text: {
    fontSize: 12,
  },
  textActive: {
    fontFamily: fonts.familyBold,
    color: colors.pink,
  },
  textDefault: {
    fontFamily: fonts.familyMedium,
    color: colors.textSecondary,
  },
});
