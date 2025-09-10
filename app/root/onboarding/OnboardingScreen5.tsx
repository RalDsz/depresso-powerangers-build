// FifthOnboarding Screen - Depression Screening Question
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

const OnboardingScreen5: React.FC = () => {
  // ✅ Single select for depression screening questions
  const [interestPleasure, setInterestPleasure] = useState<string>("");
  const [feelingDown, setFeelingDown] = useState<string>("");

  const handleNext = () => {
    if (interestPleasure === "") {
      Alert.alert("Missing Info", "Please select an answer for the first question");
      return;
    }
    if (feelingDown === "") {
      Alert.alert("Missing Info", "Please select an answer for the second question");
      return;
    }
    // Get current data and merge with new answers to preserve existing data
    const currentData = getOnboardingData();
    setOnboardingData({
      ...currentData, // Preserve existing data including user field
      interestPleasure,
      feelingDown,
    });

    router.push("/root/onboarding/OnboardingScreen6");
    console.log("OnboardingScreen5 data saved:", { 
      ...currentData, 
      interestPleasure, 
      feelingDown 
    });
  };

  // ✅ Single select helpers
  const selectInterestPleasure = (value: string) => {
    setInterestPleasure(value);
  };

  const selectFeelingDown = (value: string) => {
    setFeelingDown(value);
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

        {/* Depression Screening Question 1 */}
        <Animated.View
          entering={FadeInUp.duration(600).delay(400)}
          style={styles.inputContainer}
        >
          <Text style={styles.label}>
            1. Little interest or pleasure in doing things?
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
                  interestPleasure === option && styles.genderButtonActive,
                ]}
                onPress={() => selectInterestPleasure(option)}
              >
                <Text
                  style={[
                    styles.genderText,
                    interestPleasure === option && styles.genderTextActive,
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Depression Screening Question 2 */}
        <Animated.View
          entering={FadeInUp.duration(600).delay(500)}
          style={styles.inputContainer}
        >
          <Text style={styles.label}>
            2. Feeling down, depressed, or hopeless?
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
                  feelingDown === option && styles.genderButtonActive,
                ]}
                onPress={() => selectFeelingDown(option)}
              >
                <Text
                  style={[
                    styles.genderText,
                    feelingDown === option && styles.genderTextActive,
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

export default OnboardingScreen5;
