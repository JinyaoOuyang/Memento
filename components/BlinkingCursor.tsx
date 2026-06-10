import { StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useEffect } from 'react';
import { colors } from '../constants/tokens';

type Props = {
  height?: number;
};

export function BlinkingCursor({ height = 27 }: Props) {
  const opacity = useSharedValue(1);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(withTiming(0, { duration: 500 }), withTiming(1, { duration: 500 })),
      -1,
    );
  }, [opacity]);

  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return <Animated.View style={[styles.cursor, { height }, style]} />;
}

const styles = StyleSheet.create({
  cursor: {
    width: 3,
    borderRadius: 2,
    backgroundColor: colors.pink,
  },
});
