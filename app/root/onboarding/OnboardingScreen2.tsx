// Second Onboarding Screen - Collecting Child's Details
import React, { useState } from "react";
import { OnboardingScreenTwoStyles as styles } from "../styles/onboarding.styles";
import { router } from "expo-router";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";

import { setOnboardingData, getOnboardingData } from "../../../utils/onboarding/OnboardingStore";

const OnboardingScreen_2: React.FC = () => {
  const [studentId, setStudentId] = useState("");
  const [grade, setGrade] = useState("");
  const [gender, setGender] = useState<"Male" | "Female" | "Other" | null>(null);

  const handleNext = () => {
    if (!studentId.trim()) {
      Alert.alert("Missing Info", "Please enter your student id");
      return;
    }
    if (!grade.trim()) {
      Alert.alert("Missing Info", "Please enter your discipline");
      return;
    }
    if (!gender) {
      Alert.alert("Missing Info", "Please select your gender");
      return;
    }

    // ✅ Save to onboarding store
    setOnboardingData({
      studentId,
      grade,
      gender,
    });

    console.log("Store so far:", getOnboardingData());

    // Navigate to next screen
    router.push("/root/onboarding/OnboardingScreen3");
  };

  return (
    <View style={styles.container}>
      <Animated.View entering={FadeInUp.duration(600).delay(100)}>
        <Image
          source={require("@/assets/images/sukoon.jpg")}
          style={styles.logo}
        />
      </Animated.View>

      <Animated.View
        entering={FadeInUp.duration(600).delay(200)}
        style={styles.inputContainer}
      >
        <Text style={styles.label}>Enter your University student id (Helps Admins Id You)</Text>
        <TextInput
          style={styles.input}
          placeholder="SVVID13469"
          placeholderTextColor="#3C3C434C"
          value={studentId}
          onChangeText={(text) => setStudentId(text)}
        />
      </Animated.View>

      <Animated.View
        entering={FadeInUp.duration(600).delay(300)}
        style={styles.inputContainer}
      >
        <Text style={styles.label}>Enter your discipline (Year of study + Branch)</Text>
          <TextInput
            style={styles.input}
            placeholder="B.Tech First Year Computer Engg"
            placeholderTextColor="#3C3C434C"
            value={grade}
            onChangeText={setGrade}
          />
      </Animated.View>

      <Animated.View
        entering={FadeInUp.duration(600).delay(400)}
        style={styles.inputContainer}
      >
        <Text style={styles.label}>Select gender</Text>
        <View style={styles.genderRow}>
          {["Male", "Female", "Other"].map((g) => (
            <TouchableOpacity
              key={g}
              style={[
                styles.genderButton,
                gender === g && styles.genderButtonActive,
              ]}
              onPress={() => setGender(g as "Male" | "Female" | "Other")}
            >
              <Text
                style={[
                  styles.genderText,
                  gender === g && styles.genderTextActive,
                ]}
              >
                {g}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>

      <Animated.View
        entering={FadeInUp.duration(600).delay(500)}
        style={styles.nextWrapper}
      >
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextText}>Next</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

export default OnboardingScreen_2;

