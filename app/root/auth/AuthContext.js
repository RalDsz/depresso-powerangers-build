import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { router } from 'expo-router';

export const AuthContext = createContext(); // 

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const backend = 'https://sukoonbackend-production.up.railway.app/api'; // 

  useEffect(() => {
    const loadUser = async () => {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        try {
          const res = await axios.get(`${backend}/auth/me`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setUser(res.data.user);

          
          // router.replace('screens/HomeScreen');
        } catch (err) {
          await AsyncStorage.removeItem('token');
        }
      }
      setLoading(false);
    };
    loadUser();
  }, []);

  const login = async (email, password) => {
    const res = await axios.post(`${backend}/auth/login`, { email, password });
    await AsyncStorage.setItem('token', res.data.token);
    setUser(res.data.user);

    // nav after login
    router.replace('home/HomeScreen');
  };

  const register = async (name, email, password, role) => {
    const res = await axios.post(`${backend}/auth/register`, { name, email, password, role });
    await AsyncStorage.setItem('token', res.data.token);
    setUser(res.data.user);

    // navigate to onboarding after register
    router.push('/root/onboarding/OnboardingScreen_1');
  };

  const logout = async () => {
    await AsyncStorage.removeItem('token');
    setUser(null);

    // ✅ Redirect to login after logout
    router.replace('/auth/LoginScreen');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthProvider };
export default AuthProvider;
