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
import { Card, Avatar, Button, IconButton } from "react-native-paper";
import CalendarView from "../components/CalendarView";
import axios from "axios";
import { AuthContext } from "../auth/AuthContext";
import { router } from "expo-router";

export default function HomeScreen() {
  const { user, logout } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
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

  const openMenu = () => setMenuOpen(true);
  const closeMenu = () => setMenuOpen(false);

  const openDetails = (app) => setSelectedApp(app);
  const closeDetails = () => setSelectedApp(null);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* HEADER */}
        <View style={styles.headerContainer}>
          <IconButton icon="menu" size={28} onPress={openMenu} style={{ margin: 0 }} />
          <Text style={styles.headerText}>Hello, {user?.name}! 👋</Text>
        </View>

        {/* CREATE APPOINTMENT BUTTON */}
        <Button
          icon="plus"
          mode="contained"
          onPress={() => router.push("/CreateAppointments")}
          style={styles.createButton}
        >
          Create Appointment
        </Button>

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
                  left={(props) => (
                    <Avatar.Text
                      {...props}
                      label={(app.therapist?.name || "U")[0]}
                    />
                  )}
                />
                <Card.Content>
                  <Text numberOfLines={1}>Topic: {app.notes || "N/A"}</Text>
                  <Text>Mode: {app.mode}</Text>
                </Card.Content>
              </Card>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* HAMBURGER MENU */}
        <Modal visible={menuOpen} animationType="slide" transparent>
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={closeMenu}
          />
          <View style={styles.menu}>
            <Text style={styles.menuHeader}>Menu</Text>
            <Button
              icon="account-group"
              mode="text"
              onPress={() => {
                closeMenu();
                router.push("/therapists");
              }}
              style={styles.menuButton}
            >
              Therapists
            </Button>
            <Button
              icon="calendar-check"
              mode="text"
              onPress={() => {
                closeMenu();
                Alert.alert("Appointments", "You are already on Home!");
              }}
              style={styles.menuButton}
            >
              My Appointments
            </Button>
            <Button
              icon="logout"
              mode="text"
              onPress={() => {
                closeMenu();
                logout();
              }}
              style={styles.menuButton}
            >
              Logout
            </Button>
          </View>
        </Modal>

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
  container: { flex: 1, paddingHorizontal: 15, paddingTop: 20 },
  headerContainer: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  headerText: { fontSize: 28, fontWeight: "bold", color: "#FF6F61", marginLeft: 10 },
  createButton: { marginBottom: 20, backgroundColor: "#FF6F61" },
  calendarWrapper: {
    marginHorizontal: -15, // lets calendar go full width
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 15,
    color: "#FF6F61",
  },
  scroll: { paddingBottom: 50 },
  card: { marginBottom: 15, borderRadius: 12, backgroundColor: "#FFF", elevation: 3 },
  noApp: {
    textAlign: "center",
    marginTop: 50,
    color: "#FF6F61",
    fontWeight: "bold",
    fontSize: 18,
  },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)" },
  menu: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "70%",
    height: "100%",
    backgroundColor: "#FFF",
    padding: 20,
  },
  menuHeader: { fontSize: 22, fontWeight: "bold", marginBottom: 20, color: "#FF6F61" },
  menuButton: { justifyContent: "flex-start", marginBottom: 10 },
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
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#FF6F61",
  },
});
