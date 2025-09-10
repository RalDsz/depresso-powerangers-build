import { Dimensions, StyleSheet } from "react-native";
const { width, height } = Dimensions.get("window");

// Responsive breakpoints
const isSmallScreen = width < 375;
const isMediumScreen = width >= 375 && width < 414;
const isLargeScreen = width >= 414;

// UX4G Design System Colors
const COLORS = {
  primary: "#613AF5",      // UX4G Primary Purple
  background: "#FDF6EC",   // UX4G Background Cream
  surface: "#FFF",         // White surface
  text: "#212121",         // Dark text
  textSecondary: "#666",   // Secondary text
  border: "#dee2e6",       // UX4G Border color
  accent: "#FFD93D",       // Warm yellow accent
  success: "#28a745",      // Success green
  error: "#dc3545",        // Error red
  warning: "#ffc107",      // Warning yellow
};

export const WelcomePageStyles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#7d26d8",
    width: width,
    height: height,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: isSmallScreen ? 16 : 24,
    width: width,
    minHeight: height,
  },
  lemonWrap: {
    marginBottom: 30,
  },
  bigTitle: {
    fontSize: isSmallScreen ? 24 : 28,
    color: "#fff",
    fontWeight: "700",
    textAlign: "center",
    lineHeight: isSmallScreen ? 32 : 36,
  },
  lemonTitle: {
    fontFamily: "Outfit_700Bold",
    fontSize: isSmallScreen ? 32 : 38,
    color: "#ffe552",
    fontWeight: "800",
    marginBottom: 10,
    textAlign: "center",
    lineHeight: isSmallScreen ? 40 : 46,
  },
  desc: {
    color: "#fff",
    fontSize: isSmallScreen ? 15 : 17,
    textAlign: "center",
    marginTop: 6,
    marginBottom: 44,
    fontWeight: "400",
    width: "100%",
    maxWidth: width * 0.9,
    alignSelf: "center",
    lineHeight: isSmallScreen ? 22 : 24,
  },
  startBtnWrap: {
    alignItems: "center",
    marginTop: 30,
  },
  startBtn: {
    height: 48,
    backgroundColor: "#fff",
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 38,
    elevation: 2,
    shadowColor: "#222",
    shadowOpacity: 0.1,
  },
  lemonImage: {
    width: isSmallScreen ? 160 : 200,
    height: isSmallScreen ? 160 : 200,
    marginBottom: 0,
    alignContent: "center",
    justifyContent: "center",
    alignItems: "center", 
    alignSelf: "center",
    maxWidth: width * 0.6,
    maxHeight: height * 0.3,
  },
  startBtnText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#7d26d8",
  },
});

export const OnboardingScreenOneStyles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#7d26d8",
    width: width,
    height: height,
  },
  container: {
    flex: 1,
    paddingHorizontal: isSmallScreen ? 16 : 24,
    justifyContent: "center",
    width: width,
    minHeight: height,
  },
  lemonIconWrapper: {
    position: "absolute",
    left: 10,
    top: 24,
    paddingBottom: 16,
  },
  lemonImage: {
    width: 48,
    height: 48,
  },
  title: {
    fontSize: isSmallScreen ? 20 : 22,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 36,
    marginTop: 60,
    width: width * 0.9,
    lineHeight: isSmallScreen ? 28 : 30,
    textAlign: "left",
  },
  card: {
    backgroundColor: "#ffe552",
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "#00000",
    flexDirection: "row",
    alignItems: "flex-start",
    paddingHorizontal: 18,
    paddingVertical: 12,
    marginBottom: 17,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.09,
    shadowRadius: 5,
    elevation: 3,
  },
  cardIcon: {
    marginRight: 14,
    marginTop: 1,
  },
  cardTitle: {
    fontWeight: "bold",
    fontSize: 15,
    color: "#272126",
  },
  cardDesc: {
    fontSize: 12,
    color: "#272126",
    marginTop: 1,
  },
  nextBtnWrap: {
    marginTop: 44,
    alignItems: "center",
    justifyContent: "flex-end",
    flex: 1,
  },
  nextBtn: {
    height: 48,
    backgroundColor: "#fff",
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 38,
    elevation: 2,
    shadowColor: "#222",
    shadowOpacity: 0.12,
  },
  nextBtnText: {
    fontSize: 16,
    fontWeight: "bold",
  },
});

export const OnboardingScreenTwoStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background, // UX4G Background
    paddingHorizontal: isSmallScreen ? 12 : 16, // UX4G spacing
    paddingTop: 16,
    width: width,
    minHeight: height,
  },
  logo: {
    width: 48,
    height: 48,
    resizeMode: "contain",
    marginBottom: 24,
    alignSelf: "center",
  },
  inputContainer: {
    marginBottom: 24, // UX4G spacing
  },
  label: {
    color: COLORS.text,
    fontSize: isSmallScreen ? 16 : 18,
    fontWeight: "600",
    marginBottom: 16, // UX4G spacing
    fontFamily: "Inter", // Inter font
    lineHeight: isSmallScreen ? 22 : 24,
    letterSpacing: -0.3,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6, // UX4G border-radius
    paddingHorizontal: isSmallScreen ? 12 : 16,
    paddingVertical: isSmallScreen ? 10 : 12,
    fontSize: isSmallScreen ? 15 : 16,
    color: COLORS.text,
    fontFamily: "Inter",
    elevation: 2,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    minHeight: isSmallScreen ? 44 : 48,
  },

  // 🔹 rows for options
  genderRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: isSmallScreen ? 8 : 12, // UX4G spacing
    marginTop: 12,
    justifyContent: "space-between",
  },
  lvlRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: isSmallScreen ? 8 : 12, // UX4G spacing
    marginTop: 12,
    justifyContent: "space-between",
  },

  // 🔹 improved button
  genderButton: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6, // UX4G border-radius
    paddingHorizontal: isSmallScreen ? 12 : 16,
    paddingVertical: isSmallScreen ? 10 : 12,
    elevation: 2,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    minWidth: isSmallScreen ? 90 : 100,
    alignItems: "center",
    justifyContent: "center",
    flex: isSmallScreen ? 1 : 0,
    marginHorizontal: isSmallScreen ? 2 : 0,
  },
  genderButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
    transform: [{ scale: 1.02 }],
  },

  // 🔹 text
  genderText: {
    fontSize: isSmallScreen ? 14 : 16,
    fontWeight: "500",
    color: COLORS.text,
    fontFamily: "Inter",
    lineHeight: isSmallScreen ? 20 : 22,
    letterSpacing: -0.2,
    textAlign: "center",
  },
  genderTextActive: {
    fontWeight: "600",
    color: COLORS.surface,
  },

  // 🔹 next button
  nextWrapper: {
    marginTop: 32, // UX4G spacing
  },
  nextButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 6, // UX4G border-radius
    paddingVertical: isSmallScreen ? 14 : 16,
    paddingHorizontal: isSmallScreen ? 20 : 24,
    alignItems: "center",
    elevation: 2,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    minHeight: isSmallScreen ? 48 : 52,
    width: "100%",
  },
  nextText: {
    fontSize: isSmallScreen ? 15 : 16,
    fontWeight: "600",
    color: COLORS.surface,
    fontFamily: "Inter",
    lineHeight: isSmallScreen ? 20 : 22,
    letterSpacing: -0.2,
  },

  // 🔹 extras
  showMoreButton: {
    marginTop: 12,
  },
  showMoreText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: "600",
    fontFamily: "Inter",
    textDecorationLine: "underline",
  },
  otherInput: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6, // UX4G border-radius
    padding: 12,
    fontSize: 16,
    backgroundColor: COLORS.surface,
    color: COLORS.text,
    fontFamily: "Inter",
  },
});


export const OnboardingScreenThreeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background, // UX4G Background
    paddingHorizontal: isSmallScreen ? 12 : 16, // UX4G spacing
    paddingTop: 16,
    width: width,
    minHeight: height,
  },
  logo: {
    width: 48,
    height: 48,
    resizeMode: "contain",
    marginBottom: 24,
    alignSelf: "center",
  },
  inputContainer: {
    marginBottom: 24, // UX4G spacing
  },
  label: {
    color: COLORS.text,
    fontSize: isSmallScreen ? 16 : 18,
    fontWeight: "600",
    marginBottom: 16, // UX4G spacing
    fontFamily: "Inter", // Inter font
    lineHeight: isSmallScreen ? 22 : 24,
    letterSpacing: -0.3,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6, // UX4G border-radius
    paddingHorizontal: isSmallScreen ? 12 : 16,
    paddingVertical: isSmallScreen ? 10 : 12,
    fontSize: isSmallScreen ? 15 : 16,
    color: COLORS.text,
    fontFamily: "Inter",
    elevation: 2,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    minHeight: isSmallScreen ? 44 : 48,
  },
  genderRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12, // UX4G spacing
    marginTop: 12,
  },
  lvlRow: {
    flexDirection: "column",
    gap: isSmallScreen ? 8 : 12, // UX4G spacing
    marginTop: 12,
  },
  genderButton: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6, // UX4G border-radius
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 2,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  genderButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  genderText: {
    fontSize: isSmallScreen ? 14 : 16,
    fontWeight: "500",
    color: COLORS.text,
    fontFamily: "Inter",
    lineHeight: isSmallScreen ? 20 : 22,
    letterSpacing: -0.2,
    textAlign: "center",
  },
  genderTextActive: {
    fontWeight: "600",
    color: COLORS.surface,
  },
  nextWrapper: {
    marginTop: 32, // UX4G spacing
  },
  nextButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 6, // UX4G border-radius
    paddingVertical: isSmallScreen ? 14 : 16,
    paddingHorizontal: isSmallScreen ? 20 : 24,
    alignItems: "center",
    elevation: 2,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    minHeight: isSmallScreen ? 48 : 52,
    width: "100%",
  },
  nextText: {
    fontSize: isSmallScreen ? 15 : 16,
    fontWeight: "600",
    color: COLORS.surface,
    fontFamily: "Inter",
    lineHeight: isSmallScreen ? 20 : 22,
    letterSpacing: -0.2,
  },
  conditionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: isSmallScreen ? 8 : 12, // UX4G spacing
    marginTop: 12,
    justifyContent: "space-between",
  },
  conditionButton: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6, // UX4G border-radius
    paddingHorizontal: isSmallScreen ? 12 : 16,
    paddingVertical: isSmallScreen ? 10 : 12,
    elevation: 2,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    minWidth: isSmallScreen ? "48%" : "45%",
    alignItems: "center",
    flex: isSmallScreen ? 1 : 0,
    marginHorizontal: isSmallScreen ? 1 : 0,
  },
  conditionButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  conditionButtonDisabled: {
    backgroundColor: "#f8f9fa",
    borderColor: "#dee2e6",
  },
  noneButton: {
    backgroundColor: COLORS.error,
    borderColor: COLORS.error,
    minWidth: "100%",
    marginTop: 12,
  },
  conditionText: {
    fontSize: isSmallScreen ? 13 : 14,
    fontWeight: "500",
    color: COLORS.text,
    fontFamily: "Inter",
    textAlign: "center",
    lineHeight: isSmallScreen ? 18 : 20,
  },
  conditionTextActive: {
    fontWeight: "600",
    color: COLORS.surface,
  },
  conditionTextDisabled: {
    color: COLORS.textSecondary,
  },
  noneText: {
    color: COLORS.surface,
    fontWeight: "600",
  },
});

export const OnboardingScreenFourStyles = StyleSheet.create({
  text: {
    fontFamily: "Inter",
    color: COLORS.text,
    fontSize: isSmallScreen ? 20 : 24,
    fontWeight: "600",
    marginBottom: 16,
    lineHeight: isSmallScreen ? 28 : 32,
    letterSpacing: -0.5,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background, // UX4G Background
    paddingHorizontal: isSmallScreen ? 12 : 16, // UX4G spacing
    paddingTop: 16,
    width: width,
    minHeight: height,
  },
  logo: {
    width: 48,
    height: 48,
    resizeMode: "contain",
    marginBottom: 24,
    alignSelf: "center",
  },
  paratext: {
    fontFamily: "Inter",
    color: COLORS.textSecondary,
    fontSize: 16,
    marginBottom: 16,
    marginVertical: 24,
    lineHeight: 24,
    letterSpacing: 0,
  },
  nextBtnWrap: {
    marginTop: 32,
    alignItems: "center",
    justifyContent: "flex-end",
    flex: 1,
  },
  nextBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 6, // UX4G border-radius
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: "center",
    elevation: 2,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  nextBtnText: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.surface,
    fontFamily: "Inter",
    lineHeight: 22,
    letterSpacing: -0.2,
  },
  nextWrapper: {
    marginTop: 32, // UX4G spacing
    marginBottom: 20,
    paddingHorizontal: 0,
  },
  nextButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 6, // UX4G border-radius
    paddingVertical: isSmallScreen ? 14 : 16,
    paddingHorizontal: isSmallScreen ? 20 : 24,
    alignItems: "center",
    elevation: 2,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    minHeight: isSmallScreen ? 48 : 52,
    width: "100%",
  },
  nextText: {
    fontSize: isSmallScreen ? 15 : 16,
    fontWeight: "600",
    color: COLORS.surface,
    fontFamily: "Inter",
    lineHeight: isSmallScreen ? 20 : 22,
    letterSpacing: -0.2,
  },
});

// Unified styles for all screening screens (5-13)
export const OnboardingScreenFiveStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background, // UX4G Background
    paddingHorizontal: isSmallScreen ? 12 : 16, // UX4G spacing
    paddingTop: 16,
    width: width,
    minHeight: height,
  },
  logo: {
    width: 48,
    height: 48,
    resizeMode: "contain",
    marginBottom: 24,
    alignSelf: "center",
  },
  inputContainer: {
    marginBottom: 24, // UX4G spacing
  },
  label: {
    color: COLORS.text,
    fontSize: isSmallScreen ? 16 : 18,
    fontWeight: "600",
    marginBottom: 16, // UX4G spacing
    fontFamily: "Inter", // Inter font
    lineHeight: isSmallScreen ? 22 : 24,
    letterSpacing: -0.3,
  },
  lvlRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12, // UX4G spacing
    marginTop: 12,
  },
  genderButton: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6, // UX4G border-radius
    paddingHorizontal: isSmallScreen ? 12 : 16,
    paddingVertical: isSmallScreen ? 10 : 12,
    elevation: 2,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    minWidth: isSmallScreen ? 90 : 100,
    alignItems: "center",
    justifyContent: "center",
    flex: isSmallScreen ? 1 : 0,
    marginHorizontal: isSmallScreen ? 2 : 0,
  },
  genderButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
    transform: [{ scale: 1.02 }],
  },
  genderText: {
    fontSize: isSmallScreen ? 14 : 16,
    fontWeight: "500",
    color: COLORS.text,
    fontFamily: "Inter",
    lineHeight: isSmallScreen ? 20 : 22,
    letterSpacing: -0.2,
    textAlign: "center",
  },
  genderTextActive: {
    fontWeight: "600",
    color: COLORS.surface,
  },
  nextWrapper: {
    marginTop: 32, // UX4G spacing
  },
  nextButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 6, // UX4G border-radius
    paddingVertical: isSmallScreen ? 14 : 16,
    paddingHorizontal: isSmallScreen ? 20 : 24,
    alignItems: "center",
    elevation: 2,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    minHeight: isSmallScreen ? 48 : 52,
    width: "100%",
  },
  nextText: {
    fontSize: isSmallScreen ? 15 : 16,
    fontWeight: "600",
    color: COLORS.surface,
    fontFamily: "Inter",
    lineHeight: isSmallScreen ? 20 : 22,
    letterSpacing: -0.2,
  },
});

// Special styles for OnboardingScreen9 (self-harm question)
export const OnboardingScreenNineStyles = StyleSheet.create({
  ...OnboardingScreenFiveStyles,
  label: {
    ...OnboardingScreenFiveStyles.label,
    color: COLORS.error, // Red color for sensitive question
    fontWeight: "700",
  },
  genderButtonActive: {
    backgroundColor: COLORS.error,
    borderColor: COLORS.error,
    transform: [{ scale: 1.02 }],
  },
  genderTextActive: {
    fontWeight: "600",
    color: COLORS.surface,
  },
});

// Apply the same styles to other screening screens
export const OnboardingScreenSixStyles = OnboardingScreenFiveStyles;
export const OnboardingScreenSevenStyles = OnboardingScreenFiveStyles;
export const OnboardingScreenEightStyles = OnboardingScreenFiveStyles;
export const OnboardingScreenTenStyles = OnboardingScreenFiveStyles;
export const OnboardingScreenElevenStyles = OnboardingScreenFiveStyles;
export const OnboardingScreenTwelveStyles = OnboardingScreenFiveStyles;
export const OnboardingScreenThirteenStyles = OnboardingScreenFiveStyles;

export default {
  WelcomePageStyles,
  OnboardingScreenOneStyles,
  OnboardingScreenTwoStyles,
  OnboardingScreenThreeStyles,
  OnboardingScreenFourStyles,
  OnboardingScreenFiveStyles,
  OnboardingScreenSixStyles,
  OnboardingScreenSevenStyles,
  OnboardingScreenEightStyles,
  OnboardingScreenNineStyles,
  OnboardingScreenTenStyles,
  OnboardingScreenElevenStyles,
  OnboardingScreenTwelveStyles,
  OnboardingScreenThirteenStyles,
};
