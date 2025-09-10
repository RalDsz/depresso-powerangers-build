//Eighth Onboarding Screen - Depression Screening Questions 7-8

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


const OnboardingScreen8: React.FC = () => {
  // ✅ Single select for depression screening questions
  const [troubleConcentrating, setTroubleConcentrating] = useState<string>("");
  const [movingSpeaking, setMovingSpeaking] = useState<string>("");

  const handleNext = () => {
    if (troubleConcentrating === "") {
      Alert.alert("Missing Info", "Please select an answer for the first question");
      return;
    }
    if (movingSpeaking === "") {
      Alert.alert("Missing Info", "Please select an answer for the second question");
      return;
    }
    // Get current data and merge with new answers
    const currentData = getOnboardingData();
    setOnboardingData({
      ...currentData, // Preserve existing data including user field
      troubleConcentrating,
      movingSpeaking,
    });

    router.push("/root/onboarding/OnboardingScreen9");
    console.log("OnboardingScreen8 data saved:", { 
      ...currentData, 
      troubleConcentrating, 
      movingSpeaking 
    });
  };

  // ✅ Single select helpers
  const selectTroubleConcentrating = (value: string) => {
    setTroubleConcentrating(value);
  };

  const selectMovingSpeaking = (value: string) => {
    setMovingSpeaking(value);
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

        {/* Depression Screening Question 7 */}
        <Animated.View
          entering={FadeInUp.duration(600).delay(400)}
          style={styles.inputContainer}
        >
          <Text style={styles.label}>
            7. Trouble concentrating on things, such as reading the newspaper or watching television?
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
                  troubleConcentrating === option && styles.genderButtonActive,
                ]}
                onPress={() => selectTroubleConcentrating(option)}
              >
                <Text
                  style={[
                    styles.genderText,
                    troubleConcentrating === option && styles.genderTextActive,
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Depression Screening Question 8 */}
        <Animated.View
          entering={FadeInUp.duration(600).delay(500)}
          style={styles.inputContainer}
        >
          <Text style={styles.label}>
            8. Moving or speaking so slowly that other people could have noticed? Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual?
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
                  movingSpeaking === option && styles.genderButtonActive,
                ]}
                onPress={() => selectMovingSpeaking(option)}
              >
                <Text
                  style={[
                    styles.genderText,
                    movingSpeaking === option && styles.genderTextActive,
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

export default OnboardingScreen8;
