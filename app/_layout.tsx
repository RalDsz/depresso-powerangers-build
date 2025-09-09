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
        <Stack.Screen name="home/HomeScreen" />
      ) : (
        <>
          <Stack.Screen name="auth/LoginScreen" />
          <Stack.Screen name="auth/RegisterScreen" />
        </>
      )}
    </Stack>
  );
}
