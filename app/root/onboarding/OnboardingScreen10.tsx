// Tenth Onboarding Screen - Anxiety Screening Questions 1-2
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

const OnboardingScreen10: React.FC = () => {
  // ✅ Single select for anxiety screening questions
  const [feelingNervous, setFeelingNervous] = useState<string>("");
  const [notAbleToStopWorrying, setNotAbleToStopWorrying] = useState<string>("");

  const handleNext = () => {
    if (feelingNervous === "") {
      Alert.alert("Missing Info", "Please select an answer for the first question");
      return;
    }
    if (notAbleToStopWorrying === "") {
      Alert.alert("Missing Info", "Please select an answer for the second question");
      return;
    }
    // Get current data and merge with new answers
    const currentData = getOnboardingData();
    setOnboardingData({
      ...currentData, // Preserve existing data including user field
      feelingNervous,
      notAbleToStopWorrying,
    });

    router.push("/root/onboarding/OnboardingScreen11");
    console.log("OnboardingScreen10 data saved:", { 
      ...currentData, 
      feelingNervous, 
      notAbleToStopWorrying 
    });
  };

  // ✅ Single select helpers
  const selectFeelingNervous = (value: string) => {
    setFeelingNervous(value);
  };

  const selectNotAbleToStopWorrying = (value: string) => {
    setNotAbleToStopWorrying(value);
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

        {/* Anxiety Screening Question 1 */}
        <Animated.View
          entering={FadeInUp.duration(600).delay(400)}
          style={styles.inputContainer}
        >
          <Text style={styles.label}>
            1. Feeling nervous, anxious, or on edge?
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
                  feelingNervous === option && styles.genderButtonActive,
                ]}
                onPress={() => selectFeelingNervous(option)}
              >
                <Text
                  style={[
                    styles.genderText,
                    feelingNervous === option && styles.genderTextActive,
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Anxiety Screening Question 2 */}
        <Animated.View
          entering={FadeInUp.duration(600).delay(500)}
          style={styles.inputContainer}
        >
          <Text style={styles.label}>
            2. Not being able to stop or control worrying?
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
                  notAbleToStopWorrying === option && styles.genderButtonActive,
                ]}
                onPress={() => selectNotAbleToStopWorrying(option)}
              >
                <Text
                  style={[
                    styles.genderText,
                    notAbleToStopWorrying === option && styles.genderTextActive,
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

export default OnboardingScreen10;