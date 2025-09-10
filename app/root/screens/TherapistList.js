import React, { useState, useEffect, useContext } from 'react';
import { ScrollView, StyleSheet, Alert, View, SafeAreaView } from 'react-native';
import { Card, Text, Chip, Button } from 'react-native-paper';
import HamburgerMenu from '../components/HamburgerMenu';
import { AuthContext } from '../auth/AuthContext';
import axios from 'axios';

export default function TherapistList({ onSelect }) {
  const { logout } = useContext(AuthContext);
  const [therapists, setTherapists] = useState([]);
  const backend = 'https://sukoonbackend-production.up.railway.app/api'; // replace with your backend IP

  useEffect(() => {
    fetchTherapists();
  }, []);

  const fetchTherapists = async () => {
    try {
      const res = await axios.get(`${backend}/therapist`);
      setTherapists(res.data);
    } catch (err) {
      console.log(err);
      Alert.alert('Error', 'Failed to fetch therapists');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <HamburgerMenu onLogout={logout} />
        <Text style={styles.headerText}>Therapists With Us</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        {therapists.map((t) => (
          <Card key={t._id} style={styles.card}>
            <Card.Title
              title={t.name}
              subtitle={t.speciality}
              titleStyle={styles.name}
              subtitleStyle={styles.speciality}
              // left={(props) => (
              //   // <Avatar.Image
              //   //   {...props}
              //   //   // size={60}
              //   //   source={{
              //   //     uri: t.profilePicture || 'https://i.pravatar.cc/150?img=12',
              //   //   }}
              //   // />
              // )}
            />
            <Card.Content style={styles.cardContent}>
              <Text style={styles.slotHeader}>Available Slots:</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.slotsContainer}>
                {t.availableSlots.map((slot, idx) => (
                  <Chip key={idx} style={styles.slotChip}>{slot}</Chip>
                ))}
              </ScrollView>
            </Card.Content>
            <Card.Actions style={styles.actions}>
              <Button
                mode="contained"
                onPress={() => onSelect(t)}
                style={styles.bookButton}
                contentStyle={{ paddingVertical: 6 }}
              >
                Book Appointment
              </Button>
            </Card.Actions>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFF' },
  header: { 
    backgroundColor: '#FF4C4C', 
    paddingVertical: 20, 
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center', 
    marginBottom: 10,
    elevation: 4,
  },
  headerText: { 
    color: '#FFF', 
    fontSize: 26, 
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
    marginRight: 40, // Account for hamburger menu width
  },
  scroll: { paddingHorizontal: 15, paddingBottom: 50 },
  card: { 
    marginBottom: 15, 
    borderRadius: 16, 
    backgroundColor: '#FFF', 
    elevation: 6, 
    paddingBottom: 10 
  },
  name: { fontSize: 20, fontWeight: 'bold' },
  speciality: { fontSize: 14, color: '#555' },
  cardContent: { marginTop: 5 },
  slotHeader: { fontWeight: 'bold', marginBottom: 8, color: '#FF4C4C' },
  slotsContainer: { flexDirection: 'row', gap: 8 },
  slotChip: { marginRight: 8, backgroundColor: '#FFE4E1', color: '#FF4C4C' },
  actions: { justifyContent: 'flex-end', paddingHorizontal: 15, marginTop: 5 },
  bookButton: { backgroundColor: '#FF4C4C', borderRadius: 10 },
});
