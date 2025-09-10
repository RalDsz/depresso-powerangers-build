// Thirteenth Onboarding Screen - Anxiety Screening Question 7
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

const OnboardingScreen13: React.FC = () => {
  // ✅ Single select for anxiety screening question
  const [feelingAfraid, setFeelingAfraid] = useState<string>("");

  const handleNext = () => {
    if (feelingAfraid === "") {
      Alert.alert("Missing Info", "Please select an answer for the question");
      return;
    }
    // Get current data and merge with new answers
    const currentData = getOnboardingData();
    setOnboardingData({
      ...currentData, // Preserve existing data including user field
      feelingAfraid,
    });

    router.push("/root/onboarding/OnboardingScreenFinal");
    console.log("OnboardingScreen13 data saved:", { 
      ...currentData, 
      feelingAfraid 
    });
  };

  // ✅ Single select helper
  const selectFeelingAfraid = (value: string) => {
    setFeelingAfraid(value);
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

        {/* Anxiety Screening Question 7 */}
        <Animated.View
          entering={FadeInUp.duration(600).delay(400)}
          style={styles.inputContainer}
        >
          <Text style={styles.label}>
            7. Feeling afraid, as if something awful might happen?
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
                  feelingAfraid === option && styles.genderButtonActive,
                ]}
                onPress={() => selectFeelingAfraid(option)}
              >
                <Text
                  style={[
                    styles.genderText,
                    feelingAfraid === option && styles.genderTextActive,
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
          entering={FadeInUp.duration(600).delay(500)}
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

export default OnboardingScreen13;

