import { FilterChips } from "@/components/FilterChips";
import { SongCard } from "@/components/SongCard";
import { TopBar } from "@/components/TopBar";
import type { Song } from "@/data/mockSongs";
import { genres, mockSongs } from "@/data/mockSongs";
import { colors } from "@/theme/colors";
import { createGradient } from "@/theme/gradients";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { FlatList, StyleSheet } from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [expandedSongId, setExpandedSongId] = useState<string | null>(null);
  const [songProgress, setSongProgress] = useState<Record<string, number>>({});

  const filteredSongs =
    selectedFilter === "All"
      ? mockSongs
      : mockSongs.filter((song) => song.genre === selectedFilter);

  const handleExpand = (songId: string) => {
    if (expandedSongId === songId) {
      setExpandedSongId(null);
    } else {
      setExpandedSongId(songId);
      // Simulate progress for demo
      if (!songProgress[songId]) {
        setSongProgress((prev) => ({ ...prev, [songId]: 0.3 }));
      }
    }
  };

  const handleSongPress = (songId: string) => {
    router.push(`/(stack)/song?id=${songId}`);
  };

  const handleSearchPress = () => {
    router.push("/(stack)/search");
  };

  const renderSongCard = ({ item }: { item: Song }) => (
    <SongCard
      song={item}
      isExpanded={expandedSongId === item.id}
      onExpand={handleExpand}
      onPress={handleSongPress}
      progress={songProgress[item.id] || 0}
    />
  );

  return (
    <LinearGradient {...createGradient()} style={styles.container}>
      <TopBar
        title="Miuzik"
        showSearch
        showMore
        onSearchPress={handleSearchPress}
        onMorePress={() => {}}
      />
      <FilterChips
        filters={genres}
        selectedFilter={selectedFilter}
        onFilterChange={setSelectedFilter}
      />
      <FlatList
        data={filteredSongs}
        renderItem={renderSongCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  listContent: {
    paddingBottom: 100,
  },
});
