import React from "react";
import { router } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import Animated, {
  FadeInDown,
  FadeInLeft,
  FadeInRight,
  FadeInUp,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { OnboardingScreenOneStyles as styles } from "../styles/onboarding.styles";

const sukoon = require("@/assets/images/sukoon.jpg");



const CARD_DATA = [
  {
    icon: "🔆",
    title: "Predict your vibes",
    desc: "Idk man, something something",
  },
  {
    icon: "🔒",
    title: "Your Story, Remains Yours",
    desc: "Your data is end-to-end encrypted so no one can see your personal info :)",
  },
  {
    icon: "🧠",
    title: "Organise your thoughts",
    desc: "Idk man, something something",
  },
];

const OnboardingPage: React.FC<{ navigation?: any }> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safe}>
      <Animated.View
        style={styles.container}
        entering={FadeInUp.duration(1200)}
      >
        
        <Animated.View
          entering={FadeInLeft.delay(300)}
          style={styles.lemonIconWrapper}
        >
          <Image
            source={sukoon}
            style={styles.lemonImage}
            resizeMode="contain"
          />
        </Animated.View>

      
        <Animated.Text style={styles.title} entering={FadeInDown.delay(450)}>
          Make your autism therapy progress 1000x
        </Animated.Text>

        
        {CARD_DATA.map((card, idx) => (
          <Animated.View
            key={idx}
            entering={FadeInLeft.delay(600 + idx * 150)}
            style={styles.card}
          >
            <View style={styles.cardIcon}>
              <Text style={{ fontSize: 20 }}>{card.icon}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{card.title}</Text>
              <Text style={styles.cardDesc}>{card.desc}</Text>
            </View>
          </Animated.View>
        ))}

        <Animated.View
          entering={FadeInUp.delay(1050)}
          style={styles.nextBtnWrap}
        >
          <TouchableOpacity
            style={styles.nextBtn}
            onPress={() => {
              router.push("/root/onboarding/OnboardingScreen2");
            }}
          >
            <Text style={styles.nextBtnText}>Next</Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    </SafeAreaView>
  );
};

export default OnboardingPage;
