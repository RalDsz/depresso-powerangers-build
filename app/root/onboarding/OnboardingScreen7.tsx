//Seventh Onboarding Screen - Depression Screening Questions 5-6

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

const OnboardingScreen7: React.FC = () => {
  // ✅ Single select for depression screening questions
  const [poorAppetite, setPoorAppetite] = useState<string>("");
  const [feelingBad, setFeelingBad] = useState<string>("");

  const handleNext = () => {
    if (poorAppetite === "") {
      Alert.alert("Missing Info", "Please select an answer for the first question");
      return;
    }
    if (feelingBad === "") {
      Alert.alert("Missing Info", "Please select an answer for the second question");
      return;
    }
    // Get current data and merge with new answers
    const currentData = getOnboardingData();
    setOnboardingData({
      ...currentData, // Preserve existing data including user field
      poorAppetite,
      feelingBad,
    });

    router.push("/root/onboarding/OnboardingScreen8");
    console.log("OnboardingScreen7 data saved:", { 
      ...currentData, 
      poorAppetite, 
      feelingBad 
    });
  };

  // ✅ Single select helpers
  const selectPoorAppetite = (value: string) => {
    setPoorAppetite(value);
  };

  const selectFeelingBad = (value: string) => {
    setFeelingBad(value);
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

        {/* Depression Screening Question 5 */}
        <Animated.View
          entering={FadeInUp.duration(600).delay(400)}
          style={styles.inputContainer}
        >
          <Text style={styles.label}>
            5. Poor appetite or overeating?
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
                  poorAppetite === option && styles.genderButtonActive,
                ]}
                onPress={() => selectPoorAppetite(option)}
              >
                <Text
                  style={[
                    styles.genderText,
                    poorAppetite === option && styles.genderTextActive,
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Depression Screening Question 6 */}
        <Animated.View
          entering={FadeInUp.duration(600).delay(500)}
          style={styles.inputContainer}
        >
          <Text style={styles.label}>
            6. Feeling bad about yourself — or that you are a failure or have let yourself or your family down?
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
                  feelingBad === option && styles.genderButtonActive,
                ]}
                onPress={() => selectFeelingBad(option)}
              >
                <Text
                  style={[
                    styles.genderText,
                    feelingBad === option && styles.genderTextActive,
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

export default OnboardingScreen7;
