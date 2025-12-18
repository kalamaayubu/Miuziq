import React, { useCallback, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';
import { ProgressBar } from './ProgressBar';
import type { Song } from '@/data/mockSongs';

interface SongCardProps {
  song: Song;
  isExpanded: boolean;
  onExpand: (songId: string) => void;
  onPress: (songId: string) => void;
  progress?: number; // 0 to 1
}

const COLLAPSED_HEIGHT = 70;
const EXPANDED_HEIGHT = 150;

export function SongCard({ song, isExpanded, onExpand, onPress, progress = 0 }: SongCardProps) {
  const height = useSharedValue(COLLAPSED_HEIGHT);
  const opacity = useSharedValue(0);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePlayPress = useCallback(
    (e: any) => {
      e.stopPropagation();
      onExpand(song.id);
    },
    [song.id, onExpand]
  );

  const handleCardPress = useCallback(() => {
    if (!isExpanded) {
      onPress(song.id);
    }
  }, [isExpanded, song.id, onPress]);

  // Animate height and opacity when expanded state changes
  useEffect(() => {
    if (isExpanded) {
      height.value = withTiming(EXPANDED_HEIGHT, {
        duration: 280,
      });
      opacity.value = withTiming(1, {
        duration: 250,
      });
    } else {
      height.value = withTiming(COLLAPSED_HEIGHT, {
        duration: 280,
      });
      opacity.value = withTiming(0, {
        duration: 200,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isExpanded]);

  const animatedContainerStyle = useAnimatedStyle(() => ({
    height: height.value,
    overflow: 'hidden',
  }));

  const animatedProgressStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={handleCardPress}
      style={styles.touchable}>
      <Animated.View style={[styles.container, animatedContainerStyle]}>
        <View style={styles.mainContent}>
          <View style={styles.leftContent}>
            <Text style={styles.songName} numberOfLines={1}>
              {song.name}
            </Text>
            <Text style={styles.duration}>{formatDuration(song.duration)}</Text>
          </View>
          <TouchableOpacity
            onPress={handlePlayPress}
            style={styles.playButton}
            activeOpacity={0.8}>
            <Ionicons
              name={isExpanded ? 'pause' : 'play'}
              size={24}
              color={colors.accent}
            />
          </TouchableOpacity>
        </View>

        <Animated.View style={[styles.progressSection, animatedProgressStyle]}>
          <ProgressBar progress={progress} />
          <View style={styles.progressInfo}>
            <Text style={styles.progressText}>
              {formatDuration(Math.floor(progress * song.duration))} /{' '}
              {formatDuration(song.duration)}
            </Text>
          </View>
        </Animated.View>
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  touchable: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.xs,
  },
  container: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  mainContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 50,
  },
  leftContent: {
    flex: 1,
    marginRight: spacing.md,
  },
  songName: {
    ...typography.bodyBold,
    color: colors.white,
    marginBottom: spacing.xs,
  },
  duration: {
    ...typography.caption,
    color: colors.white,
    opacity: 0.6,
  },
  playButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressSection: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  progressInfo: {
    marginTop: spacing.sm,
    alignItems: 'center',
  },
  progressText: {
    ...typography.small,
    color: colors.white,
    opacity: 0.7,
  },
});

