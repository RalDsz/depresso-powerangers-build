import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
  TouchableOpacity,
  SafeAreaView,
  Modal,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Card, Avatar, Button, IconButton } from "react-native-paper";
import CalendarView from "../components/CalendarView";
import HamburgerMenu from "../components/HamburgerMenu";
import axios from "axios";
import { AuthContext } from "../auth/AuthContext";
import { router } from "expo-router";

export default function HomeScreen() {
  const { user, logout } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [selectedApp, setSelectedApp] = useState(null);

  const backend = "https://sukoonbackend-production.up.railway.app/api";

  useEffect(() => {
    fetchAppointments();
  }, [user]);

  const fetchAppointments = async () => {
    try {
      if (!user?._id) return;
      const res = await axios.get(`${backend}/appointments/child/${user._id}`);
      setAppointments(res.data);
    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Failed to fetch appointments");
    }
  };

  const openDetails = (app) => setSelectedApp(app);
  const closeDetails = () => setSelectedApp(null);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* HEADER */}
        <View style={styles.headerContainer}>
          <HamburgerMenu onLogout={logout} />
          <Text style={styles.headerText}>Hello, {user?.name}! 👋</Text>
        </View>

        {/* BUTTON ROW */}
        <View style={styles.buttonRow}>
          <Button
            icon="plus"
            mode="contained"
            onPress={() => router.push("/CreateAppointments")}
            style={[styles.createButton, { flex: 1, marginRight: 8 }]}
            labelStyle={styles.buttonText}
          >
            Create Appointment
          </Button>
          <Button
            icon="chat"
            mode="contained"
            onPress={() => router.push("/root/screens/ChatScreen")}
            style={[styles.createButton, { flex: 1, marginLeft: 8 }]}
            labelStyle={styles.buttonText}
          >
            Chat with Therapist
          </Button>
        </View>{/* BUTTON ROW */}
        <View style={styles.buttonRow}>
          <Button
            icon="plus"
            mode="contained"
            onPress={() => router.push("https://sih-sukoon-app-resources-page.vercel.app/")}
            style={[styles.createButton, { flex: 1, marginRight: 8 }]}
            labelStyle={styles.buttonText}
          >
            Resources
          </Button>
          <Button
            icon="chat"
            mode="contained"
            onPress={() => router.push("https://sukoon-directory.vercel.app")}
            style={[styles.createButton, { flex: 1, marginLeft: 8 }]}
            labelStyle={styles.buttonText}
          >
            Directory
          </Button>
        </View>

        {/* CALENDAR VIEW */}
        <View style={styles.calendarWrapper}>
          <CalendarView
            appointments={appointments}
            onDateSelect={(date) => {
              console.log("Selected date:", date);
            }}
          />
        </View>
        <Text style={styles.sectionHeader}>All Your Scheduled Appointments</Text>

        {/* APPOINTMENTS LIST */}
        <ScrollView contentContainerStyle={styles.scroll}>
          {appointments.length === 0 && (
            <Text style={styles.noApp}>No appointments yet</Text>
          )}
          {appointments.map((app) => (
            <TouchableOpacity key={app._id} onPress={() => openDetails(app)}>
              <Card style={styles.card}>
                <Card.Title
                  title={app.therapist?.name || "Unknown Therapist"}
                  subtitle={`${new Date(app.date).toLocaleDateString()} | ${
                    app.startTime
                  } - ${app.endTime}`}
                  titleStyle={styles.cardTitle}
                  subtitleStyle={styles.cardSubtitle}
                  left={(props) => (
                    <Avatar.Text
                      {...props}
                      label={(app.therapist?.name || "U")[0]}
                    />
                  )}
                />
                <Card.Content>
                  <Text style={styles.cardContent} numberOfLines={1}>Topic: {app.notes || "N/A"}</Text>
                  <Text style={styles.cardContent}>Mode: {app.mode}</Text>
                </Card.Content>
              </Card>
            </TouchableOpacity>
          ))}
        </ScrollView>


        {/* APPOINTMENT DETAILS MODAL */}
        <Modal visible={!!selectedApp} animationType="slide" transparent>
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={closeDetails}
          />
          {selectedApp && (
            <View style={styles.detailsCard}>
              <Text style={styles.detailsHeader}>Appointment Details</Text>
              <Text>Therapist: {selectedApp.therapist?.name}</Text>
              <Text>Speciality: {selectedApp.therapist?.speciality}</Text>
              <Text>Date: {new Date(selectedApp.date).toLocaleDateString()}</Text>
              <Text>
                Time: {selectedApp.startTime} - {selectedApp.endTime}
              </Text>
              <Text>Mode: {selectedApp.mode}</Text>
              <Text>Notes: {selectedApp.notes || "N/A"}</Text>
              <Button
                mode="contained"
                style={{ marginTop: 20 }}
                onPress={closeDetails}
              >
                Close
              </Button>
            </View>
          )}
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FDF6EC" },
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 16 },
  headerContainer: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  headerText: { 
    fontSize: 24, 
    fontWeight: "600",
    color: "#613AF5",
    marginLeft: 8,
    fontFamily: "Inter",
    lineHeight: 32,
    letterSpacing: -0.5,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  createButton: { 
    backgroundColor: "#613AF5",
    borderRadius: 6,
    paddingVertical: 12,
    paddingHorizontal: 16,
    elevation: 2,
    shadowColor: "#613AF5",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  calendarWrapper: {
    marginHorizontal: -15,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: "600",
    marginVertical: 16,
    color: "#613AF5",
    fontFamily: "Inter",
    lineHeight: 24,
    letterSpacing: -0.3,
  },
  scroll: { paddingBottom: 50 },
  card: { 
    marginBottom: 16,
    borderRadius: 6,
    backgroundColor: "#FFF", 
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    borderWidth: 1,
    borderColor: "#dee2e6",
  },
  noApp: {
    textAlign: "center",
    marginTop: 50,
    color: "#613AF5",
    fontWeight: "500",
    fontSize: 16,
    fontFamily: "Inter",
    lineHeight: 24,
    letterSpacing: 0,
  },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)" },
  detailsCard: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#FFF",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  detailsHeader: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
    color: "#613AF5",
    fontFamily: "Inter",
    lineHeight: 24,
    letterSpacing: -0.3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#212121",
    fontFamily: "Inter",
    lineHeight: 22,
    letterSpacing: -0.2,
  },
  cardSubtitle: {
    fontSize: 14,
    fontWeight: "400",
    color: "#666",
    fontFamily: "Inter",
    lineHeight: 20,
    letterSpacing: 0,
  },
  cardContent: {
    fontSize: 14,
    fontWeight: "400",
    color: "#333",
    fontFamily: "Inter",
    lineHeight: 20,
    letterSpacing: 0,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
    fontFamily: "Inter",
    lineHeight: 22,
    letterSpacing: -0.2,
  },
});
