import React, { useEffect, useContext, useState } from "react";
import { ScrollView, View, TouchableOpacity, StyleSheet, TextInput, Modal, SafeAreaView } from "react-native";
import {
  Text,
  Button,
  Card,
  Title,
  Paragraph,
  Avatar,
} from "react-native-paper";
import { Calendar } from "react-native-calendars";
import { TimePickerModal } from "react-native-paper-dates";
import { AuthContext } from "../auth/AuthContext";
import HamburgerMenu from "../components/HamburgerMenu";
import axios from "axios";
import { router } from "expo-router";

export default function BookAppointment() {
  const { user, logout } = useContext(AuthContext);

  const [therapists, setTherapists] = useState([]);
  const [selectedTherapist, setSelectedTherapist] = useState(null);
  const [date, setDate] = useState("2025-09-09");
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [notes, setNotes] = useState("Feeling stressed about school");
  const [mode, setMode] = useState("virtual");

  const [successVisible, setSuccessVisible] = useState(false);

  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);

  const backend = "https://sukoonbackend-production.up.railway.app/api";

  useEffect(() => {
    fetchTherapists();
  }, []);

  const fetchTherapists = async () => {
    try {
      const res = await axios.get(`${backend}/therapist`);
      setTherapists(res.data || []);
    } catch (err) {
      console.log("⚠️ Failed to fetch therapists:", err.message);
    }
  };


  const handleBook = async () => {
    if (!user?._id || !selectedTherapist || !date || !startTime || !endTime) {
      return;
    }

    const payload = {
      childId: user._id,
      therapistId: selectedTherapist._id,
      date,
      startTime,
      endTime,
      notes,
      mode,
    };

    try {
      await axios.post(`${backend}/appointments`, payload);
      setSuccessVisible(true);
    } catch (err) {
      console.log("❌ Booking failed:", err.message);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header with Hamburger Menu */}
      <View style={styles.headerContainer}>
        <HamburgerMenu onLogout={logout} />
        <Text style={styles.headerText}>Book Appointment</Text>
      </View>
      
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        {/* Title Card */}
        <Card style={styles.card}>
          <Title>Book Appointment</Title>
          <Paragraph>
            Choose a therapist, pick a time, and add notes before confirming.
          </Paragraph>
        </Card>

      {/* Therapist Card */}
      <Card style={styles.card}>
        <Title>Select Therapist</Title>
        <View style={styles.therapistContainer}>
          {therapists.map((t) => (
            <TouchableOpacity
              key={t._id}
              onPress={() => setSelectedTherapist(t)}
              style={[
                styles.therapistButton,
                selectedTherapist?._id === t._id && styles.therapistSelected,
              ]}
            >
              <Avatar.Text size={40} label={t.name.charAt(0)} />
              <Text style={styles.therapistName}>{t.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </Card>

      {/* Date & Time Card */}
      <Card style={[styles.card, styles.scheduleCard]}>
        <Title style={styles.scheduleTitle}>Schedule</Title>
        <Calendar
          onDayPress={(day) => setDate(day.dateString)}
          markedDates={{
            [date]: { selected: true, selectedColor: "#613AF5" },
          }}
          theme={{
            todayTextColor: "#613AF5",
            selectedDayBackgroundColor: "#613AF5",
            selectedDayTextColor: "#fff",
            textDayFontFamily: "Inter",
            textMonthFontFamily: "Inter",
            textDayHeaderFontFamily: "Inter",
          }}
        />
        <Text style={styles.selectedDate}>Selected Date: {date}</Text>

        <View style={styles.timeRow}>
          <Button
            mode="outlined"
            onPress={() => setShowStartPicker(true)}
            style={styles.timeButton}
            textColor="#613AF5"
          >
            {startTime ? `Start: ${startTime}` : "Pick Start Time"}
          </Button>
          <Button
            mode="outlined"
            onPress={() => setShowEndPicker(true)}
            style={styles.timeButton}
            textColor="#613AF5"
          >
            {endTime ? `End: ${endTime}` : "Pick End Time"}
          </Button>
        </View>
      </Card>

      {/* Time Pickers */}
      <TimePickerModal
        visible={showStartPicker}
        onDismiss={() => setShowStartPicker(false)}
        onConfirm={({ hours, minutes }) => {
          setShowStartPicker(false);
          setStartTime(
            `${hours % 12 || 12}:${minutes.toString().padStart(2, "0")} ${
              hours >= 12 ? "PM" : "AM"
            }`
          );
        }}
        hours={10}
        minutes={0}
      />
      <TimePickerModal
        visible={showEndPicker}
        onDismiss={() => setShowEndPicker(false)}
        onConfirm={({ hours, minutes }) => {
          setShowEndPicker(false);
          setEndTime(
            `${hours % 12 || 12}:${minutes.toString().padStart(2, "0")} ${
              hours >= 12 ? "PM" : "AM"
            }`
          );
        }}
        hours={10}
        minutes={30}
      />

      {/* Notes & Mode */}
      <Card style={styles.card}>
        <Title>Details</Title>
        <Text style={styles.label}>Notes</Text>
        <TextInput
          style={styles.notesInput}
          placeholder="Add any notes for your therapist"
          placeholderTextColor="#666"
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        <View style={styles.modeRow}>
          {["virtual", "in-person"].map((opt) => (
            <TouchableOpacity
              key={opt}
              onPress={() => setMode(opt)}
              style={[
                styles.modeButton,
                mode === opt && styles.modeSelected,
              ]}
            >
              <Text style={styles.modeText}>
                {opt === "virtual" ? "💻 Virtual" : "🏠 In-person"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </Card>

      {/* Submit Card */}
      <Card style={styles.card}>
        <Button
          mode="contained"
          onPress={handleBook}
          style={styles.submitButton}
        >
          Confirm Appointment
        </Button>
      </Card>

      {/* Success Popup */}
      <Modal visible={successVisible} animationType="fade" transparent>
        <View style={styles.modalOverlay} />
        <View style={styles.successCardWrapper}>
          <Card style={styles.successCard}>
            <View style={styles.successHeaderRow}>
              <Avatar.Icon size={36} icon="check-circle" color="#fff" style={styles.successIcon} />
              <Title style={styles.successTitle}>Meeting scheduled successfully</Title>
            </View>
            <Paragraph style={styles.successSubtitle}>
              You can view it in your appointments calendar on the Home screen.
            </Paragraph>
            <Button
              mode="contained"
              onPress={() => {
                setSuccessVisible(false);
                router.push("/home/HomeScreen?refresh=true");
              }}
              style={styles.successAction}
            >
              Go to Home
            </Button>
            <Button mode="text" onPress={() => setSuccessVisible(false)}>
              Dismiss
            </Button>
          </Card>
        </View>
      </Modal>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FDF6EC", // UX4G Background
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    backgroundColor: "#FDF6EC",
  },
  headerText: {
    fontSize: 24,
    fontWeight: "600",
    color: "#613AF5", // UX4G Primary
    marginLeft: 8,
    fontFamily: "Inter",
    lineHeight: 32,
    letterSpacing: -0.5,
  },
  container: {
    flex: 1,
    backgroundColor: "#FDF6EC",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  card: {
    borderRadius: 6, // UX4G border-radius
    marginBottom: 16, // UX4G spacing
    padding: 16,
    backgroundColor: "#fff",
    elevation: 2,
    shadowColor: "#613AF5",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: "#dee2e6", // UX4G border color
  },
  therapistContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  therapistButton: {
    margin: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    alignItems: "center",
    width: 100,
  },
  therapistSelected: {
    borderWidth: 2,
    borderColor: "#3b82f6",
  },
  therapistName: {
    marginTop: 6,
    fontSize: 14,
  },
  scheduleCard: {
    backgroundColor: "#f3e8ff", // lilac background
  },
  scheduleTitle: {
    color: "#613AF5",
    fontWeight: "700",
  },
  selectedDate: {
    marginTop: 12,
    fontWeight: "600",
    color: "#212121",
  },
  timeRow: {
    flexDirection: "row",
    marginTop: 16,
  },
  timeButton: {
    flex: 1,
    marginHorizontal: 6,
    borderColor: "#613AF5",
  },
  label: {
    marginBottom: 6,
  },
  notesInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 12,
    minHeight: 100,
    backgroundColor: "#fff",
    fontSize: 16,
    fontFamily: "Inter",
    color: "#212121",
  },
  modeRow: {
    flexDirection: "row",
    marginTop: 12,
  },
  modeButton: {
    flex: 1,
    marginHorizontal: 4,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
    alignItems: "center",
  },
  modeSelected: {
    borderColor: "#613AF5",
    backgroundColor: "#e0f2fe",
  },
  modeText: {
    fontWeight: "600",
  },
  submitButton: {
    borderRadius: 10,
    paddingVertical: 6,
    backgroundColor: "#613AF5",
  },
  modalOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  successCardWrapper: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  successCard: {
    width: "100%",
    borderRadius: 16,
    padding: 16,
    backgroundColor: "#fff",
    elevation: 4,
  },
  successHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  successIcon: {
    backgroundColor: "#613AF5",
    marginRight: 8,
  },
  successTitle: {
    fontFamily: "Inter",
    color: "#212121",
  },
  successSubtitle: {
    marginBottom: 12,
    color: "#5E5E5E",
    fontFamily: "Inter",
  },
  successAction: {
    marginBottom: 6,
    backgroundColor: "#613AF5",
  },
});
