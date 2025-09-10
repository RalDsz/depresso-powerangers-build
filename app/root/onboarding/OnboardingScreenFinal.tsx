// PlayfulLoadingScreen.tsx
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Dimensions, Alert } from "react-native";
import { router } from "expo-router";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  withSequence,
  withRepeat,
} from "react-native-reanimated";
import { submitOnboarding } from "../../../utils/onboarding/OnboardingSubmit";

const { width, height } = Dimensions.get("window");

const messages = [
  "Curating your experience... ✨",
  "Connecting your mind with AI 🤖",
  "Personalising your therapy 🌈",
  "Verifying your status 🔒",
  "Almost there! 🎉",
];

const emojis = ["🌟", "🎈", "💫", "✨", "🌈", "🎉"];

// -----------------
// Floating Emoji Component
// -----------------
const EmojiFloater = ({ emoji, index }: { emoji: string; index: number }) => {
  const floatY = useSharedValue(height); // start at bottom

  useEffect(() => {
    floatY.value = withRepeat(
      withSequence(
        withTiming(height * 0.2, {
          duration: 4000 + index * 500,
          easing: Easing.ease,
        }),
        withTiming(height, { duration: 0 })
      ),
      -1,
      false
    );
  }, []);

  const floatStyle = useAnimatedStyle(() => ({
    position: "absolute",
    left: (width / emojis.length) * index + 30,
    top: floatY.value,
  }));

  return <Animated.Text style={[styles.emoji, floatStyle]}>{emoji}</Animated.Text>;
};

// -----------------
// Main Screen
// -----------------
const PlayfulLoadingScreen: React.FC = () => {
  const progress = useSharedValue(0);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    // Animate progress
    progress.value = withTiming(1, {
      duration: 10000,
      easing: Easing.linear,
    });

    // Switch messages
    const interval = setInterval(() => {
      setMessageIndex((prev) =>
        prev < messages.length - 1 ? prev + 1 : prev
      );
    }, 2000);

    // Submit + Navigate after 10s
    const timeout = setTimeout(async () => {
      try {
        await submitOnboarding();
        router.push("/home/HomeScreen");
      } catch (err) {
        console.error("Onboarding submit failed:", err);
        Alert.alert("Error", "Could not finish onboarding. Please try again.");
      }
    }, 10000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  const bounce = useSharedValue(1);
  useEffect(() => {
    bounce.value = withRepeat(
      withSequence(
        withTiming(1.1, { duration: 300 }),
        withTiming(1, { duration: 300 })
      ),
      -1,
      true
    );
  }, []);

  const bounceStyle = useAnimatedStyle(() => ({
    transform: [{ scale: bounce.value }],
  }));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Loading...</Text>

      {/* Progress Bar */}
      <View style={styles.progressBar}>
        <Animated.View style={[styles.progressFill, progressStyle]} />
      </View>

      {/* Animated Message */}
      <Animated.View style={bounceStyle}>
        <Text style={styles.message}>{messages[messageIndex]}</Text>
      </Animated.View>

      {/* Floating Emojis */}
      {emojis.map((emoji, index) => (
        <EmojiFloater key={index} emoji={emoji} index={index} />
      ))}
    </View>
  );
};

export default PlayfulLoadingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#7d26d8",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#FFD93D",
    marginBottom: 40,
  },
  progressBar: {
    width: "90%",
    height: 25,
    backgroundColor: "#fff",
    borderRadius: 14,
    borderWidth: 3,
    borderColor: "#000",
    overflow: "hidden",
    marginBottom: 30,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#FFD93D",
    borderRightWidth: 3,
    borderColor: "#000",
  },
  message: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
    textAlign: "center",
    paddingHorizontal: 20,
  },
  emoji: {
    fontSize: 30,
  },
});
