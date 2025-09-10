// Twelfth Onboarding Screen - Anxiety Screening Questions 5-6
// Animated.View == Lemon Logo

import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
import { OnboardingScreenTwoStyles as styles } from "../styles/onboarding.styles";
import { setOnboardingData, getOnboardingData } from "../../../utils/onboarding/OnboardingStore";

const OnboardingScreen12: React.FC = () => {
  // ✅ Single select for anxiety screening questions
  const [beingRestless, setBeingRestless] = useState<string>("");
  const [easilyAnnoyed, setEasilyAnnoyed] = useState<string>("");

  const handleNext = () => {
    if (beingRestless === "") {
      Alert.alert("Missing Info", "Please select an answer for the first question");
      return;
    }
    if (easilyAnnoyed === "") {
      Alert.alert("Missing Info", "Please select an answer for the second question");
      return;
    }
    // Get current data and merge with new answers
    const currentData = getOnboardingData();
    setOnboardingData({
      ...currentData, // Preserve existing data including user field
      beingRestless,
      easilyAnnoyed,
    });

    router.push("/root/onboarding/OnboardingScreen13");
    console.log("OnboardingScreen12 data saved:", { 
      ...currentData, 
      beingRestless, 
      easilyAnnoyed 
    });
  };

  // ✅ Single select helpers
  const selectBeingRestless = (value: string) => {
    setBeingRestless(value);
  };

  const selectEasilyAnnoyed = (value: string) => {
    setEasilyAnnoyed(value);
  };

  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1, paddingBottom: 30 }}
      showsVerticalScrollIndicator={false} // 👈 hides scrollbar
    >
      <View style={styles.container}>
        <Animated.View entering={FadeInUp.duration(600).delay(100)}>
          <Image
            source={require("@/assets/images/sukoon.jpg")}
            style={styles.logo}
          />
        </Animated.View>

        {/* Anxiety Screening Question 5 */}
        <Animated.View
          entering={FadeInUp.duration(600).delay(400)}
          style={styles.inputContainer}
        >
          <Text style={styles.label}>
            5. Being so restless that it is hard to sit still?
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
                  beingRestless === option && styles.genderButtonActive,
                ]}
                onPress={() => selectBeingRestless(option)}
              >
                <Text
                  style={[
                    styles.genderText,
                    beingRestless === option && styles.genderTextActive,
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Anxiety Screening Question 6 */}
        <Animated.View
          entering={FadeInUp.duration(600).delay(500)}
          style={styles.inputContainer}
        >
          <Text style={styles.label}>
            6. Becoming easily annoyed or irritable?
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
                  easilyAnnoyed === option && styles.genderButtonActive,
                ]}
                onPress={() => selectEasilyAnnoyed(option)}
              >
                <Text
                  style={[
                    styles.genderText,
                    easilyAnnoyed === option && styles.genderTextActive,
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

export default OnboardingScreen12;

