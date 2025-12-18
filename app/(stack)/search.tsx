import { SongCard } from "@/components/SongCard";
import { TopBar } from "@/components/TopBar";
import type { Song } from "@/data/mockSongs";
import { mockSongs } from "@/data/mockSongs";
import { colors } from "@/theme/colors";
import { createGradient } from "@/theme/gradients";
import { spacing } from "@/theme/spacing";
import { typography } from "@/theme/typography";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function SearchScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSongId, setExpandedSongId] = useState<string | null>(null);
  const [songProgress, setSongProgress] = useState<Record<string, number>>({});

  const filteredSongs = mockSongs.filter(
    (song) =>
      song.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleExpand = (songId: string) => {
    if (expandedSongId === songId) {
      setExpandedSongId(null);
    } else {
      setExpandedSongId(songId);
      if (!songProgress[songId]) {
        setSongProgress((prev) => ({ ...prev, [songId]: 0.3 }));
      }
    }
  };

  const handleSongPress = (songId: string) => {
    router.push(`/(stack)/song?id=${songId}`);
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
        showBack
        onBackPress={() => router.back()}
        leftContent={
          <View style={styles.searchContainer}>
            <Ionicons
              name="search"
              size={20}
              color={colors.white}
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Search songs, artists..."
              placeholderTextColor="rgba(255, 255, 255, 0.5)"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery("")}>
                <Ionicons name="close-circle" size={20} color={colors.white} />
              </TouchableOpacity>
            )}
          </View>
        }
        rightContent={null}
      />
      <View style={styles.content}>
        <Text style={styles.resultCount}>
          {filteredSongs.length}{" "}
          {filteredSongs.length === 1 ? "result" : "results"}
        </Text>
        <FlatList
          data={filteredSongs}
          renderItem={renderSongCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    flex: 1,
    marginLeft: spacing.sm,
  },
  searchIcon: {
    marginRight: spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...typography.body,
    color: colors.white,
    padding: 0,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xs,
  },
  resultCount: {
    ...typography.caption,
    color: colors.white,
    opacity: 0.6,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  listContent: {
    paddingBottom: 100,
  },
});
