// Ninth Onboarding Screen - Depression Screening Question 9 (Self-Harm)

import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
import { OnboardingScreenTwoStyles as styles } from "../styles/onboarding.styles";
import { setOnboardingData, getOnboardingData } from "../../../utils/onboarding/OnboardingStore";

const OnboardingScreen9: React.FC = () => {
  // ✅ Single select for depression screening question
  const [thoughtsSelfHarm, setThoughtsSelfHarm] = useState<string>("");

  const handleNext = () => {
    if (thoughtsSelfHarm === "") {
      Alert.alert("Missing Info", "Please select an answer for the question");
      return;
    }
    
    // Handle sensitive response with appropriate alert
    if (thoughtsSelfHarm !== "Not at all") {
      Alert.alert(
        "Important Notice",
        "If you are experiencing thoughts of self-harm, please reach out to a mental health professional or contact a crisis helpline immediately. Your safety and well-being are important.",
        [
          {
            text: "I understand",
            onPress: () => {
              // Get current data and merge with new answers
              const currentData = getOnboardingData();
              setOnboardingData({
                ...currentData, // Preserve existing data including user field
                thoughtsSelfHarm,
              });
              router.push("/root/onboarding/OnboardingScreen10");
            }
          }
        ]
      );
      return;
    }
    
    // Get current data and merge with new answers
    const currentData = getOnboardingData();
    setOnboardingData({
      ...currentData, // Preserve existing data including user field
      thoughtsSelfHarm,
    });

    router.push("/root/onboarding/OnboardingScreen10");
    console.log("OnboardingScreen9 data saved:", { 
      ...currentData, 
      thoughtsSelfHarm 
    });
  };

  // ✅ Single select helper
  const selectThoughtsSelfHarm = (value: string) => {
    setThoughtsSelfHarm(value);
  };

  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1, paddingBottom: 30 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <Animated.View entering={FadeInUp.duration(600).delay(100)}>
          <Image
            source={require("@/assets/images/sukoon.jpg")}
            style={styles.logo}
          />
        </Animated.View>

        {/* Depression Screening Question 9 - Self-Harm */}
        <Animated.View
          entering={FadeInUp.duration(600).delay(400)}
          style={styles.inputContainer}
        >
          <Text style={[styles.label, { color: '#d32f2f', fontWeight: 'bold' }]}>
            ⚠️ 9. Thoughts that you would be better off dead or of hurting yourself in some way?
          </Text>
          <Text style={[styles.genderText, { marginBottom: 15, fontStyle: 'italic', color: '#666' }]}>
            Please answer honestly. If you are experiencing these thoughts, please seek help immediately.
          </Text>
          <View style={styles.lvlRow}>
            {[
              "Not at all",
              "Several days",
              "More than half the day",
              "Nearly every day"
            ].map((option) => (
              <TouchableOpacity
                key={option}
                style={[
                  styles.genderButton,
                  thoughtsSelfHarm === option && styles.genderButtonActive,
                  thoughtsSelfHarm === option && option !== "Not at all" && { borderColor: '#d32f2f', borderWidth: 2 }
                ]}
                onPress={() => selectThoughtsSelfHarm(option)}
              >
                <Text
                  style={[
                    styles.genderText,
                    thoughtsSelfHarm === option && styles.genderTextActive,
                    thoughtsSelfHarm === option && option !== "Not at all" && { color: '#d32f2f' }
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Next Button */}
        <Animated.View
          entering={FadeInUp.duration(600).delay(600)}
          style={styles.nextWrapper}
        >
          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Text style={styles.nextText}>Next</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </ScrollView>
  );
};

export default OnboardingScreen9;
