import { SONGS } from "../constants";
import { useNavigation } from "@react-navigation/native";

import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function ArtisteScreen() {
  const navigation = useNavigation<any>();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      {/* Artist Header */}
      <View style={styles.header}>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=500&auto=format&fit=crop",
          }}
          style={styles.artistImage}
        />
        <View style={styles.artistInfo}>
          <Text style={styles.artistName}>Asake</Text>
          <Text style={styles.artistStats}>1.2M Monthly Listeners</Text>
          <TouchableOpacity style={styles.playButton} activeOpacity={0.8}>
            <Text style={styles.playButtonText}>PLAY FEATURED</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Songs List */}
      <View style={styles.songsSection}>
        <Text style={styles.sectionTitle}>Popular Tracks</Text>
        {SONGS.map((song, index) => (
          <TouchableOpacity
            key={song.id}
            style={styles.songRow}
            activeOpacity={0.7}
            onPress={() => navigation.navigate("SongScreen", { song: song.title })}
          >
            <Text style={styles.songIndex}>{index + 1}</Text>
            <Image source={{ uri: song.cover }} style={styles.songCover} />
            <View style={styles.songDetails}>
              <Text style={styles.songTitle}>{song.title}</Text>
              <Text style={styles.songArtist}>{song.artist}</Text>
            </View>
            <Text style={styles.songDuration}>{song.duration}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F0F0F",
  },
  contentContainer: {
    paddingBottom: 40,
  },
  header: {
    alignItems: "center",
    paddingTop: 60,
    paddingBottom: 30,
    backgroundColor: "#1A1A1A",
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  artistImage: {
    width: 160,
    height: 160,
    borderRadius: 80,
    marginBottom: 20,
    borderWidth: 4,
    borderColor: "#E1306C",
  },
  artistInfo: {
    alignItems: "center",
  },
  artistName: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  artistStats: {
    fontSize: 15,
    color: "#AAAAAA",
    marginBottom: 20,
    fontWeight: "500",
  },
  playButton: {
    backgroundColor: "#E1306C",
    paddingHorizontal: 40,
    paddingVertical: 14,
    borderRadius: 30,
  },
  playButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
    letterSpacing: 1.5,
  },
  songsSection: {
    padding: 24,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 24,
  },
  songRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    backgroundColor: "#1E1E1E",
    padding: 12,
    borderRadius: 16,
  },
  songIndex: {
    color: "#888888",
    fontSize: 16,
    width: 32,
    fontWeight: "bold",
    textAlign: "center",
  },
  songCover: {
    width: 56,
    height: 56,
    borderRadius: 10,
    marginRight: 16,
  },
  songDetails: {
    flex: 1,
  },
  songTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
  },
  songArtist: {
    color: "#AAAAAA",
    fontSize: 13,
  },
  songDuration: {
    color: "#888888",
    fontSize: 14,
    fontWeight: "500",
  },
});
