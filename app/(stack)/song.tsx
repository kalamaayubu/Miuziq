import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { TopBar } from '@/components/TopBar';
import { ProgressBar } from '@/components/ProgressBar';
import { CircularVisualizer } from '@/components/CircularVisualizer';
import { mockSongs } from '@/data/mockSongs';
import { createGradient } from '@/theme/gradients';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';

export default function SongScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0.35); // Mock progress

  const song = mockSongs.find((s) => s.id === id) || mockSongs[0];

  // Simulate progress when playing
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 1) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 0.01;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleBackward = () => {
    setProgress((prev) => Math.max(0, prev - 20 / song.duration));
  };

  const handleForward = () => {
    setProgress((prev) => Math.min(1, prev + 20 / song.duration));
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const currentTime = Math.floor(progress * song.duration);
  const totalTime = song.duration;

  return (
    <LinearGradient {...createGradient()} style={styles.container}>
      <TopBar
        showBack
        showSearch
        showMore
        onBackPress={() => router.back()}
        onSearchPress={() => router.push('/(stack)/search')}
        onMorePress={() => {}}
      />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.visualizerContainer}>
          <CircularVisualizer size={280} isPlaying={isPlaying} />
        </View>

        <View style={styles.songInfo}>
          <Text style={styles.songName}>{song.name}</Text>
          <Text style={styles.artistName}>{song.artist}</Text>
        </View>

        <View style={styles.progressContainer}>
          <ProgressBar progress={progress} height={6} />
          <View style={styles.timeContainer}>
            <Text style={styles.timeText}>{formatDuration(currentTime)}</Text>
            <Text style={styles.timeText}>{formatDuration(totalTime)}</Text>
          </View>
        </View>

        <View style={styles.controls}>
          <TouchableOpacity
            onPress={handleBackward}
            style={styles.controlButton}
            activeOpacity={0.7}>
            <Ionicons name="play-back" size={28} color={colors.white} />
            <Text style={styles.controlLabel}>20s</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handlePlayPause}
            style={styles.playPauseButton}
            activeOpacity={0.8}>
            <Ionicons
              name={isPlaying ? 'pause' : 'play'}
              size={40}
              color={colors.accent}
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleForward}
            style={styles.controlButton}
            activeOpacity={0.7}>
            <Ionicons name="play-forward" size={28} color={colors.white} />
            <Text style={styles.controlLabel}>20s</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  visualizerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.xl,
    minHeight: 300,
  },
  songInfo: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  songName: {
    ...typography.h1,
    color: colors.white,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  artistName: {
    ...typography.body,
    color: colors.white,
    opacity: 0.7,
    textAlign: 'center',
  },
  progressContainer: {
    marginBottom: spacing.xl,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  timeText: {
    ...typography.caption,
    color: colors.white,
    opacity: 0.6,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.xl,
    marginTop: spacing.lg,
  },
  controlButton: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  controlLabel: {
    ...typography.small,
    color: colors.white,
    opacity: 0.6,
  },
  playPauseButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.accent,
  },
});

