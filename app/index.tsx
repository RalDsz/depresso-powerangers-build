import React, { useContext } from 'react';
import { Redirect } from 'expo-router';
import { AuthContext } from '../app/root/auth/AuthContext';

export default function AppNavigator() {
  const { user } = useContext(AuthContext);
  if (user) return <Redirect href="/home/HomeScreen" />;
  return <Redirect href="/auth/LoginScreen" />;
}
