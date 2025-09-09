import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Image } from 'react-native';
import { AuthContext } from './AuthContext';
import { router } from 'expo-router';

export default function RegisterScreen({ navigation }) {
  const { register } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('child'); // default child

  const handleRegister = async () => {
    try {
      await register(name, email, password, role);
    } catch (err) {
      Alert.alert('Registration Failed', err.response?.data?.message || err.message);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={{uri: 'https://api.dicebear.com/9.x/doodle/png?seed=KidsApp'}} style={styles.avatar} />
      <Text style={styles.title}>Create Account</Text>

      <TextInput
        style={styles.input}
        placeholder="Full Name"
        placeholderTextColor={'#000'}
        value={name}
        onChangeText={setName}
      />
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

      {/* Optional: role picker */}
      {/* <Text style={{marginTop:10}}>Role: {role}</Text> */}

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/auth/LoginScreen")}>
        <Text style={styles.switchText}>Already have an account? Sign In</Text>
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
