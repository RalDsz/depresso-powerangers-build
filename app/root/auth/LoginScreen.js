import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Image } from 'react-native';
import { AuthContext } from './AuthContext';
import { router } from 'expo-router';

export default function LoginScreen({ navigation }) {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      await login(email, password);
    } catch (err) {
      Alert.alert('Login Failed', err.response?.data?.message || err.message);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={{uri: 'https://api.dicebear.com/9.x/doodle/png?seed=KidsApp'}} style={styles.avatar} />
      <Text style={styles.title}>Welcome Back!</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor={'#000'}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor={'#000'}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Sign In</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/auth/RegisterScreen")}>
        <Text style={styles.switchText}>Not registered yet? Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', padding:20, backgroundColor:'#FDF6EC' },
  avatar: { width:100, height:100, marginBottom:20 },
  title: { fontSize:28, fontWeight:'bold', marginBottom:20, color:'#FF6F61' },
  input: { width:'100%', padding:15, marginVertical:8, borderRadius:12, backgroundColor:'#FFF', fontSize:16 },
  button: { width:'100%', padding:15, borderRadius:12, backgroundColor:'#FF6F61', alignItems:'center', marginTop:10 },
  buttonText: { color:'#FFF', fontWeight:'bold', fontSize:18 },
  switchText: { color:'#FF6F61', marginTop:15, fontWeight:'bold' }
});


