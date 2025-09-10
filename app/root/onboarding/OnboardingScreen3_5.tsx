// Onboarding Screen 3.5 - Existing Conditions
import React, { useState } from "react";
import { OnboardingScreenThreeStyles as styles } from "../styles/onboarding.styles";
import { router } from "expo-router";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Alert,
  ScrollView,
} from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
import { setOnboardingData, getOnboardingData } from "../../../utils/onboarding/OnboardingStore";

const OnboardingScreen_3_5: React.FC = () => {
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);

  const conditions = [
    "Depression",
    "Anxiety",
    "Hyperventilation",
    "Panic Attacks",
    "Social Anxiety",
    "Generalized Anxiety Disorder",
    "Bipolar Disorder",
    "ADHD",
    "Autism Spectrum Disorder",
    "OCD",
    "PTSD",
    "Eating Disorders",
    "Substance Abuse",
    "None of the above"
  ];

  const handleConditionToggle = (condition: string) => {
    if (condition === "None of the above") {
      setSelectedConditions(["None of the above"]);
    } else {
      setSelectedConditions(prev => {
        const filtered = prev.filter(c => c !== "None of the above");
        if (filtered.includes(condition)) {
          return filtered.filter(c => c !== condition);
        } else {
          return [...filtered, condition];
        }
      });
    }
  };

  const handleNext = () => {
    if (selectedConditions.length === 0) {
      Alert.alert(
        "Missing Info",
        "Please select at least one option or 'None of the above'"
      );
      return;
    }

    // Save to onboarding store
    setOnboardingData({
      existingConditions: selectedConditions,
    });

    router.push("/root/onboarding/OnboardingScreen4");
    console.log({ existingConditions: selectedConditions });
  };

  return (
    <ScrollView 
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Animated.View entering={FadeInUp.duration(600).delay(200)}>
        <Image
          source={require("@/assets/images/sukoon.jpg")}
          style={styles.logo}
        />
      </Animated.View>

      <Animated.View
        entering={FadeInUp.duration(600).delay(300)}
        style={styles.inputContainer}
      >
        <Text style={styles.label}>
          Do you have any existing mental health conditions?
        </Text>
        <Text style={[styles.label, { fontSize: 14, color: "#666", marginTop: 8 }]}>
          Select all that apply. This helps us provide better support.
        </Text>
      </Animated.View>

      <Animated.View
        entering={FadeInUp.duration(600).delay(400)}
        style={styles.inputContainer}
      >
        <View style={styles.conditionsGrid}>
          {conditions.map((condition, index) => (
            <TouchableOpacity
              key={condition}
              style={[
                styles.conditionButton,
                selectedConditions.includes(condition) && styles.conditionButtonActive,
                condition === "None of the above" && styles.noneButton,
                selectedConditions.includes("None of the above") && condition !== "None of the above" && styles.conditionButtonDisabled
              ]}
              onPress={() => handleConditionToggle(condition)}
              disabled={selectedConditions.includes("None of the above") && condition !== "None of the above"}
            >
              <Text
                style={[
                  styles.conditionText,
                  selectedConditions.includes(condition) && styles.conditionTextActive,
                  condition === "None of the above" && styles.noneText,
                  selectedConditions.includes("None of the above") && condition !== "None of the above" && styles.conditionTextDisabled
                ]}
              >
                {condition}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>

      <Animated.View
        entering={FadeInUp.duration(600).delay(500)}
        style={styles.nextWrapper}
      >
        <TouchableOpacity
          style={styles.nextButton}
          onPress={handleNext}
        >
          <Text style={styles.nextText}>Next</Text>
        </TouchableOpacity>
      </Animated.View>
    </ScrollView>
  );
};

export default OnboardingScreen_3_5;
