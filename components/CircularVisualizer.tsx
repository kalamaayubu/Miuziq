import { View, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/theme/colors';
import { useEffect } from 'react';

interface CircularVisualizerProps {
  size?: number;
  isPlaying?: boolean;
}

export function CircularVisualizer({ size = 250, isPlaying = false }: CircularVisualizerProps) {
  const rotation = useSharedValue(0);
  const pulse = useSharedValue(0);

  useEffect(() => {
    if (isPlaying) {
      rotation.value = withRepeat(
        withTiming(360, {
          duration: 10000,
        }),
        -1,
        false
      );
      pulse.value = withRepeat(
        withTiming(1, {
          duration: 1500,
        }),
        -1,
        true
      );
    } else {
      rotation.value = withTiming(0, { duration: 300 });
      pulse.value = withTiming(0, { duration: 300 });
    }
  }, [isPlaying]);

  const animatedRingStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
    opacity: interpolate(pulse.value, [0, 1], [0.3, 0.8]),
  }));

  const animatedInnerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + pulse.value * 0.1 }],
    opacity: interpolate(pulse.value, [0, 1], [0.5, 1]),
  }));

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {/* Outer ring */}
      <Animated.View
        style={[
          styles.ring,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth: 3,
            borderColor: colors.accent,
          },
          animatedRingStyle,
        ]}
      />
      {/* Middle ring */}
      <Animated.View
        style={[
          styles.ring,
          {
            width: size * 0.8,
            height: size * 0.8,
            borderRadius: (size * 0.8) / 2,
            borderWidth: 2,
            borderColor: colors.accent,
            opacity: 0.6,
          },
          animatedRingStyle,
        ]}
      />
      {/* Inner circle with icon */}
      <Animated.View
        style={[
          styles.innerCircle,
          {
            width: size * 0.6,
            height: size * 0.6,
            borderRadius: (size * 0.6) / 2,
          },
          animatedInnerStyle,
        ]}>
        <Ionicons name="musical-notes" size={size * 0.2} color={colors.accent} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  ring: {
    position: 'absolute',
    borderStyle: 'solid',
  },
  innerCircle: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
});

