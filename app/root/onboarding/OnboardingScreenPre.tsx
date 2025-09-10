//Third Onboarding Screen - GUARDIAN
//Animated.View == Lemon Logo
// css robbed fromm Prevv onyl remaned

import React, { useState } from "react";
import { OnboardingScreenThreeStyles as styles } from "../styles/onboarding.styles";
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
import { setOnboardingData } from "../../../utils/onboarding/OnboardingStore";

const OnboardingScreen_3: React.FC = () => {
  const [guardianName, setGuardianName] = useState("");
  const [emergencyNumber, setEmergencyNumber] = useState("");
  const [guardianRelation, setGuardianRelation] = useState<
    | "Parent"
    | "Sibling"
    | "Relative"
    | "Family Friend"
    | null
  >(null);

  const handleNext = () => {
    if (!guardianName.trim()) {
      Alert.alert(
        "Missing Info",
        "Please enter your Guardians Name"
      );
      return;
    }
    if (!emergencyNumber.trim()) {
      Alert.alert(
        "Missing Info",
        "Please enter an emergency contact number"
      );
      return;
    }
    if (!guardianRelation) {
      Alert.alert(
        "Missing Info",
        "Please select your relationship with the guardian"
      );
      return;
    }

    
    setOnboardingData({
      guardianName,
      emergencyNumber,
      guardianRelation,
    });

    router.push("/root/onboarding/OnboardingScreen4");
    console.log({ guardianName, emergencyNumber, guardianRelation });
  };

  return (
    <View style={styles.container}>
      <Animated.View entering={FadeInUp.duration(600).delay(200)}>
        <Image
          source={require("@/assets/images/sukoon.jpg")}
          style={styles.logo}
        />
      </Animated.View>

      <Animated.View
        entering={FadeInUp.duration(600).delay(200)}
        style={styles.inputContainer}
      >
        <Text style={styles.label}>
          Please enter your guardians name
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Arav Arun"
          placeholderTextColor="#3C3C434C"
          value={guardianName}
          onChangeText={setGuardianName}
        />
      </Animated.View>

      <Animated.View
        entering={FadeInUp.duration(600).delay(400)}
        style={styles.inputContainer}
      >
        <Text style={styles.label}>
          Please enter an emergency contact number
        </Text>
        <TextInput
          style={styles.input}
          placeholder="+91-9876543210"
          placeholderTextColor="#3C3C434C"
          value={emergencyNumber}
          onChangeText={setEmergencyNumber}
          keyboardType="phone-pad"
        />
      </Animated.View>

      <Animated.View
        entering={FadeInUp.duration(600).delay(500)}
        style={styles.inputContainer}
      >
        <Text style={styles.label}>
          What is your relationship with the guardian?
        </Text>
        <View style={styles.lvlRow}>
          {[
            "Parent",
            "Sibling",
            "Relative",
            "Family Friend",
          ].map((g) => (
            <TouchableOpacity
              key={g}
              style={[
                styles.genderButton,
                guardianRelation === g && styles.genderButtonActive,
              ]}
              onPress={() =>
                setGuardianRelation(
                  g as
                    | "Parent"
                    | "Sibling"
                    | "Relative"
                    | "Family Friend"
                )
              }
            >
              <Text
                style={[
                  styles.genderText,
                  guardianRelation === g && styles.genderTextActive,
                ]}
              >
                {g}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>

      <Animated.View
        entering={FadeInUp.duration(600).delay(600)}
        style={styles.nextWrapper}
      >
        <TouchableOpacity
          style={styles.nextButton}
          onPress={() => {
            handleNext();
          }}
        >
          <Text style={styles.nextText}>Next</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

export default OnboardingScreen_3;
