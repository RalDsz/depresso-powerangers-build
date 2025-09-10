import React, { useContext } from 'react';
import { Stack } from 'expo-router';
import { AuthProvider, AuthContext } from '../app/root/auth/AuthContext';

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootStack />
    </AuthProvider>
  );
}

function RootStack() {
  const { user, loading } = useContext(AuthContext); // ✅ must be inside AuthProvider

  if (loading) return null; // or a loading screen

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {user ? (
        <>
          <Stack.Screen name="home/HomeScreen" />
          <Stack.Screen name="root/screens/HomeScreen" />
          <Stack.Screen name="root/screens/ChatScreen" />
          <Stack.Screen name="root/screens/CreateAppointments" />
          <Stack.Screen name="root/screens/ProfileScreen" />
          <Stack.Screen name="root/screens/TherapistList" />
          <Stack.Screen name="root/screens/AppointmentScreen" />
          <Stack.Screen name="root/onboarding/OnboardingScreen_1" />
          <Stack.Screen name="root/onboarding/OnboardingScreen2" />
          <Stack.Screen name="root/onboarding/OnboardingScreen3" />
          <Stack.Screen name="root/onboarding/OnboardingScreen3_5" />
          <Stack.Screen name="root/onboarding/OnboardingScreen4" />
          <Stack.Screen name="root/onboarding/OnboardingScreen5" />
          <Stack.Screen name="root/onboarding/OnboardingScreen6" />
          <Stack.Screen name="root/onboarding/OnboardingScreen7" />
          <Stack.Screen name="root/onboarding/OnboardingScreen8" />
          <Stack.Screen name="root/onboarding/OnboardingScreen9" />
          <Stack.Screen name="root/onboarding/OnboardingScreen10" />
          <Stack.Screen name="root/onboarding/OnboardingScreen11" />
          <Stack.Screen name="root/onboarding/OnboardingScreen12" />
          <Stack.Screen name="root/onboarding/OnboardingScreen13" />
          <Stack.Screen name="root/onboarding/OnboardingScreenFinal" />
          <Stack.Screen name="root/onboarding/OnboardingScreenPre" />
          <Stack.Screen name="CreateAppointments" />
          <Stack.Screen name="therapists/index" />
          <Stack.Screen name="home/Chatscreen" />
          <Stack.Screen name="home/resources" />
        </>
      ) : (
        <>
          <Stack.Screen name="auth/LoginScreen" />
          <Stack.Screen name="auth/RegisterScreen" />
        </>
      )}
    </Stack>
  );
}
