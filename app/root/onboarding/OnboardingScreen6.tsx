// Animated.View == Lemon Logo
//Sixth Onboarding Screen - if the child understands emotions or is hypersensitive to light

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
const OnboardingScreen6: React.FC = () => {
  // ✅ Multi-select for emotions
  const [emotions, setEmotions] = useState<string[]>([]);

  // ✅ Multi-select for instruction steps
  const [hypersensitive, setHypersensitive] = useState<string[]>([]);

  const handleNext = () => {
    if (emotions.length === 0) {
      Alert.alert(
        "Missing Info",
        "Please select at least one emotion"
      );
      return;
    }
    if (hypersensitive.length === 0) {
      Alert.alert(
        "Missing Info",
        "Please select at least one hypersensitivity"
      );
      return;
    }
    setOnboardingData({
      emotions,
      hypersensitive,
    });

    router.push("/root/onboarding/OnboardingScreen7");
    console.log({ emotions, hypersensitive });
  };

  // ✅ Toggle helper
  const toggleSelection = (
    current: string[],
    setter: (val: string[]) => void,
    value: string
  ) => {
    if (current.includes(value)) {
      setter(current.filter((item) => item !== value));
    } else {
      setter([...current, value]);
    }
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

        {/* Communication Aids */}
        <Animated.View
          entering={FadeInUp.duration(600).delay(400)}
          style={styles.inputContainer}
        >
          <Text style={styles.label}>
            Which Emotions can the child recognize?{"\n"}(Select all that apply)
          </Text>
          <View style={styles.lvlRow}>
            {["Happy", "Sad", "Angry", "None"].map((g) => (
              <TouchableOpacity
                key={g}
                style={[
                  styles.genderButton,
                  emotions.includes(g) && styles.genderButtonActive,
                ]}
                onPress={() => toggleSelection(emotions, setEmotions, g)}
              >
                <Text
                  style={[
                    styles.genderText,
                    emotions.includes(g) && styles.genderTextActive,
                  ]}
                >
                  {g}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Instruction Steps */}
        <Animated.View
          entering={FadeInUp.duration(600).delay(400)}
          style={styles.inputContainer}
        >
          <Text style={styles.label}>
            Is the child hyper sensitive or hypo sensitive to sound, touch, light, etc.?
          </Text>
          <View style={styles.lvlRow}>
            {[
              "Yes",
              "No",
            ].map((g) => (
              <TouchableOpacity
                key={g}
                style={[
                  styles.genderButton,
                  hypersensitive.includes(g) && styles.genderButtonActive,
                ]}
                onPress={() =>
                  toggleSelection(hypersensitive, setHypersensitive, g)
                }
              >
                <Text
                  style={[
                    styles.genderText,
                    hypersensitive.includes(g) && styles.genderTextActive,
                  ]}
                >
                  {g}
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

export default OnboardingScreen6;
