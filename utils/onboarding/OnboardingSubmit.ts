// stores/onboardingSubmit.ts
import { getOnboardingData, resetOnboardingData } from "./OnboardingStore";
import { Alert } from "react-native";

/**
 * Submits the collected onboarding data to the backend
 */
export const submitOnboarding = async () => {
  const data = getOnboardingData();

  //  Debug log before sending
  console.log("Submitting onboarding data:", data);

  try {
    const response = await fetch("http://localhost:5000/api/userdata", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    // 👀 Debug log after receiving response
    console.log("Server response:", result);

    if (response.ok) {
      Alert.alert("Success", "Your onboarding data has been saved!");
      resetOnboardingData(); // optional: clear the store after submit
    } else {
      Alert.alert("Error", "Failed to save onboarding data.");
    }
  } catch (err) {
    console.error("Submit error:", err);
    Alert.alert("Error", "Network error.");
  }
};
