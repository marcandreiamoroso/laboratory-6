import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const hobbies = [
  "Coding mobile apps",
  "Playing mobile games",
  "Listening to music",
  "Watching movies and series",
  "Reading tech articles",
  "Traveling and photography",
];

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1e3a8a" />

      {/* HEADER */}
      <View style={styles.header}>
        {/* Local image (Step 2) */}
        <Image
          source={require("./assets/profile.png")}
          style={styles.profileImage}
        />
        <Text style={styles.name}>Amoroso Marc</Text>
        <Text style={styles.course}>BS Information Technology</Text>
      </View>

      {/* BODY (scrollable, Step 6) */}
      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
      >
        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.bio}>
          I am a college student who enjoys building apps and learning new
          technologies. I am currently studying React Native and Expo to create
          mobile applications that run on both Android and iOS. I like solving
          problems, working with teammates, and turning ideas into working
          software. In my free time, I explore new tools, watch tutorials, and
          practice by building small personal projects. My goal is to become a
          skilled software developer who creates useful applications for
          everyday people.
        </Text>

        {/* Online image (Step 3) */}
        <Image
          source={{ uri: "https://picsum.photos/400/200" }}
          style={styles.banner}
        />

        <Text style={styles.sectionTitle}>Hobbies</Text>
        {hobbies.map((hobby, index) => (
          <View key={index} style={styles.hobbyItem}>
            <Text style={styles.hobbyText}>• {hobby}</Text>
          </View>
        ))}
      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Laboratory 6 • React Native Layout
        </Text>
      </View>
    </SafeAreaView>
  );
}

// StyleSheet (Step 4) + Flexbox (Step 5)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f4f6",
  },

  // Header
  header: {
    backgroundColor: "#1e3a8a",
    paddingVertical: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60, // half of width/height = circle
    borderWidth: 3,
    borderColor: "#ffffff",
    marginBottom: 12,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ffffff",
  },
  course: {
    fontSize: 16,
    color: "#dbeafe",
    marginTop: 4,
  },

  // Body
  body: {
    flex: 1,
  },
  bodyContent: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1e3a8a",
    marginTop: 8,
    marginBottom: 8,
  },
  bio: {
    fontSize: 16,
    lineHeight: 24,
    color: "#374151",
    marginBottom: 16,
  },
  banner: {
    width: 300, // online images need explicit width and height
    height: 150,
    borderRadius: 12,
    alignSelf: "center",
    marginVertical: 16,
  },
  hobbyItem: {
    backgroundColor: "#ffffff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  hobbyText: {
    fontSize: 16,
    color: "#111827",
  },

  // Footer
  footer: {
    backgroundColor: "#1e3a8a",
    padding: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  footerText: {
    color: "#ffffff",
    fontSize: 14,
  },
});
