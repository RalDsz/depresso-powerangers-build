import { Platform, Linking } from "react-native";

const therapistPhone = "9930206424"

export const sendSmsFallback = (therapistPhone, message) => {
  if (Platform.OS === "web") {
    console.log("📩 SMS fallback triggered!");
    console.log("To:", therapistPhone);
    console.log("Message:", message);
    return;
  }

  const smsUrl = `sms:${therapistPhone}?body=${encodeURIComponent(message)}`;
  Linking.openURL(smsUrl).catch((err) =>
    console.log("⚠️ Failed to open SMS app:", err)
  );
};

// Default export for routing
export default function SmsLink() {
  return null; // This is a utility component
}