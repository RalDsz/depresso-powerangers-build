// Eleventh Onboarding Screen - Anxiety Screening Questions 3-4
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

const OnboardingScreen11: React.FC = () => {
  // ✅ Single select for anxiety screening questions
  const [worryingTooMuch, setWorryingTooMuch] = useState<string>("");
  const [troubleRelaxing, setTroubleRelaxing] = useState<string>("");

  const handleNext = () => {
    if (worryingTooMuch === "") {
      Alert.alert("Missing Info", "Please select an answer for the first question");
      return;
    }
    if (troubleRelaxing === "") {
      Alert.alert("Missing Info", "Please select an answer for the second question");
      return;
    }
    // Get current data and merge with new answers
    const currentData = getOnboardingData();
    setOnboardingData({
      ...currentData, // Preserve existing data including user field
      worryingTooMuch,
      troubleRelaxing,
    });

    router.push("/root/onboarding/OnboardingScreen12");
    console.log("OnboardingScreen11 data saved:", { 
      ...currentData, 
      worryingTooMuch, 
      troubleRelaxing 
    });
  };

  // ✅ Single select helpers
  const selectWorryingTooMuch = (value: string) => {
    setWorryingTooMuch(value);
  };

  const selectTroubleRelaxing = (value: string) => {
    setTroubleRelaxing(value);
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

        {/* Anxiety Screening Question 3 */}
        <Animated.View
          entering={FadeInUp.duration(600).delay(400)}
          style={styles.inputContainer}
        >
          <Text style={styles.label}>
            3. Worrying too much about different things?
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
                  worryingTooMuch === option && styles.genderButtonActive,
                ]}
                onPress={() => selectWorryingTooMuch(option)}
              >
                <Text
                  style={[
                    styles.genderText,
                    worryingTooMuch === option && styles.genderTextActive,
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Anxiety Screening Question 4 */}
        <Animated.View
          entering={FadeInUp.duration(600).delay(500)}
          style={styles.inputContainer}
        >
          <Text style={styles.label}>
            4. Trouble relaxing?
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
                  troubleRelaxing === option && styles.genderButtonActive,
                ]}
                onPress={() => selectTroubleRelaxing(option)}
              >
                <Text
                  style={[
                    styles.genderText,
                    troubleRelaxing === option && styles.genderTextActive,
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

export default OnboardingScreen11;

