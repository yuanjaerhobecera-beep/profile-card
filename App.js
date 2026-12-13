// Laboratory 6: React Native (Expo) Layout and Display Components
// Profile card screen: View, Text, Image (local + online), StyleSheet,
// Flexbox (header / body / footer), ScrollView, SafeAreaView, StatusBar.

import { View, Text, Image, ScrollView, StyleSheet, StatusBar } from 'react-native';
// Step 7: SafeAreaView from react-native-safe-area-context (the built-in one is deprecated)
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

// Data for the hobbies list (Step 6)
const hobbies = [
  'Coding mobile apps',
  'Playing basketball',
  'Watching movies',
  'Reading tech blogs',
  'Playing video games',
  'Photography',
  'Cooking',
  'Traveling around Cavite',
];

export default function App() {
  return (
    <SafeAreaProvider>
      {/* Step 7: keep everything inside the safe area */}
      <SafeAreaView style={styles.safeArea}>
        {/* Step 7: status bar style */}
        <StatusBar barStyle="light-content" backgroundColor="#1e3a8a" />

        {/* ===== HEADER (Step 5) ===== */}
        <View style={styles.header}>
          {/* Step 2: local image, made into a circle with borderRadius */}
          <Image source={require('./assets/profile.png')} style={styles.profileImage} />
          <View style={styles.headerText}>
            {/* Step 1: change these to your own details */}
            <Text style={styles.name}>Your Name</Text>
            <Text style={styles.course}>BS Information Technology</Text>
          </View>
        </View>

        {/* ===== BODY (Steps 5 and 6): scrollable ===== */}
        <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
          <Text style={styles.sectionTitle}>About Me</Text>
          <Text style={styles.bio}>
            Hi! I am a college student who enjoys building apps and learning new
            technologies. I started programming in my first year, and since then I
            have worked on small web projects, school systems, and now mobile apps
            using React Native and Expo.
          </Text>
          <Text style={styles.bio}>
            I like turning ideas into working software that people can actually use.
            Outside of class, I spend time with friends, play sports, and look for new
            things to learn online. My goal is to become a full-stack developer and
            build apps that help my community.
          </Text>

          <Text style={styles.sectionTitle}>Hobbies</Text>
          {hobbies.map((hobby) => (
            <View key={hobby} style={styles.hobbyItem}>
              <Text style={styles.hobbyText}>{hobby}</Text>
            </View>
          ))}

          <Text style={styles.sectionTitle}>Online Image</Text>
          {/* Step 3: online image needs an explicit width and height */}
          <Image
            source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
            style={styles.onlineImage}
          />
        </ScrollView>

        {/* ===== FOOTER (Step 5) ===== */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Laboratory 6 - React Native Profile Card</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

// Step 4: all styles in StyleSheet.create()
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1e3a8a',
  },

  // Header: row layout, picture on the left, text on the right
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#1e3a8a',
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40, // half of width/height = circle
    borderWidth: 3,
    borderColor: '#ffffff',
  },
  headerText: {
    marginLeft: 16,
    flex: 1,
  },
  name: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  course: {
    color: '#bfdbfe',
    fontSize: 15,
    marginTop: 4,
  },

  // Body: flex: 1 fills the space between header and footer
  body: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  bodyContent: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginTop: 10,
    marginBottom: 8,
  },
  bio: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 22,
    marginBottom: 10,
  },
  hobbyItem: {
    backgroundColor: '#ffffff',
    padding: 12,
    marginBottom: 8,
    borderRadius: 8,
  },
  hobbyText: {
    fontSize: 15,
    color: '#111827',
  },
  onlineImage: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginVertical: 10,
  },

  // Footer: stays at the bottom, text centered
  footer: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 14,
    backgroundColor: '#1e3a8a',
  },
  footerText: {
    color: '#ffffff',
    fontSize: 13,
  },
});
