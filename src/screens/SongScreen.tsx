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

// We could import SONGS from index.tsx, but duplicating the list securely here avoids circular dependency issues
// if not structured with a shared data folder.
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types";

type Props = NativeStackScreenProps<RootStackParamList, "SongScreen">;

export default function SongScreen({
  route,
}: Props) {
  const navigation = useNavigation();
  const params = route.params;
  const song = SONGS[0];

  return (
    <View style={styles.container}> 
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Text style={styles.backButtonText}>{"< Back"}</Text>
        </TouchableOpacity>
        <Text style={styles.nowPlaying}>NOW PLAYING</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={styles.contentContainer}>
        {/* Cover Art */}
        <View style={styles.coverContainer}>
          <Image source={{ uri: song.cover }} style={styles.coverImage} />
        </View>

        {/* Song Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.songTitle}>{params?.title ?? song.title}</Text>
          <Text style={styles.songArtist}>{params?.artist ?? song.artist}</Text>
        </View>

        {/* Progress Bar Area */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={styles.progressFill} />
            <View style={styles.progressHandle} />
          </View>
          <View style={styles.timeContainer}>
            <Text style={styles.timeText}>1:24</Text>
            <Text style={styles.timeText}>{song.duration}</Text>
          </View>
        </View>

        {/* Playback Controls */}
        <View style={styles.controlsContainer}>
          <TouchableOpacity style={styles.controlButton} activeOpacity={0.7}>
            <Text style={styles.controlIcon}>{"|<<"}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.playButton} activeOpacity={0.8}>
            <Text style={styles.playIcon}>||</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.controlButton} activeOpacity={0.7}>
            <Text style={styles.controlIcon}>{">>|"}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F0F0F",
  },
  contentContainer: {
    padding: 24,
    alignItems: "center",
    paddingBottom: 60,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: "#0F0F0F",
  },
  backButton: {
    padding: 8,
    width: 60,
  },
  backButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  nowPlaying: {
    color: "#AAAAAA",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 2,
    textAlign: "center",
  },
  coverContainer: {
    width: "100%",
    aspectRatio: 1,
    marginTop: 20,
    marginBottom: 40,
    shadowColor: "#E1306C",
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.25,
    shadowRadius: 30,
    elevation: 15,
  },
  coverImage: {
    width: "100%",
    height: "100%",
    borderRadius: 24,
  },
  infoContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  songTitle: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  songArtist: {
    color: "#E1306C",
    fontSize: 18,
    fontWeight: "600",
  },
  progressContainer: {
    width: "100%",
    marginBottom: 50,
  },
  progressBar: {
    height: 6,
    backgroundColor: "#333333",
    borderRadius: 3,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  progressFill: {
    height: "100%",
    width: "40%",
    backgroundColor: "#E1306C",
    borderRadius: 3,
  },
  progressHandle: {
    width: 14,
    height: 14,
    backgroundColor: "#FFFFFF",
    borderRadius: 7,
    marginLeft: -7,
  },
  timeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  timeText: {
    color: "#888888",
    fontSize: 13,
    fontWeight: "500",
  },
  controlsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  controlButton: {
    padding: 20,
  },
  controlIcon: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  playButton: {
    backgroundColor: "#E1306C",
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 35,
    shadowColor: "#E1306C",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 10,
  },
  playIcon: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "900",
    letterSpacing: 4,
  },
});
