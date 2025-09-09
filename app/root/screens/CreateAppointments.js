import React, { useEffect, useContext, useState } from "react";
import { ScrollView, View, TouchableOpacity, StyleSheet } from "react-native";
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
import CalendarView from "../components/CalendarView";
import axios from "axios";
import { router } from "expo-router";

export default function BookAppointment() {
  const { user } = useContext(AuthContext);

  const [therapists, setTherapists] = useState([]);
  const [existingAppointments, setExistingAppointments] = useState([]);
  const [selectedTherapist, setSelectedTherapist] = useState(null);
  const [date, setDate] = useState("2025-09-09");
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [notes, setNotes] = useState("Feeling stressed about school");
  const [mode, setMode] = useState("virtual");

  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);

  const backend = "https://sukoonbackend-production.up.railway.app/api";

  useEffect(() => {
    fetchTherapists();
    fetchExistingAppointments();
  }, []);

  const fetchTherapists = async () => {
    try {
      const res = await axios.get(`${backend}/therapist`);
      setTherapists(res.data || []);
    } catch (err) {
      console.log("⚠️ Failed to fetch therapists:", err.message);
    }
  };

  const fetchExistingAppointments = async () => {
    try {
      if (!user?._id) return;
      const res = await axios.get(`${backend}/appointments/child/${user._id}`);
      setExistingAppointments(res.data || []);
    } catch (err) {
      console.log("⚠️ Failed to fetch appointments:", err.message);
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
      // Refresh appointments in calendar
      await fetchExistingAppointments();
      router.push("screens/HomeScreen?refresh=true");
    } catch (err) {
      console.log("❌ Booking failed:", err.message);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Title Card */}
      <Card style={styles.card}>
        <Title>Book Appointment</Title>
        <Paragraph>
          Choose a therapist, pick a time, and add notes before confirming.
        </Paragraph>
      </Card>

      {/* Calendar View */}
      <CalendarView
        appointments={existingAppointments}
        onDateSelect={setDate}
        selectedDate={date}
      />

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
      <Card style={styles.card}>
        <Title>Schedule</Title>
        <Calendar
          onDayPress={(day) => setDate(day.dateString)}
          markedDates={{
            [date]: { selected: true, selectedColor: "#3b82f6" },
          }}
          theme={{
            todayTextColor: "#3b82f6",
            selectedDayBackgroundColor: "#3b82f6",
            selectedDayTextColor: "#fff",
          }}
        />
        <Text style={styles.selectedDate}>Selected Date: {date}</Text>

        <View style={styles.timeRow}>
          <Button
            mode="outlined"
            onPress={() => setShowStartPicker(true)}
            style={styles.timeButton}
          >
            {startTime ? `Start: ${startTime}` : "Pick Start Time"}
          </Button>
          <Button
            mode="outlined"
            onPress={() => setShowEndPicker(true)}
            style={styles.timeButton}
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
        <View style={styles.notesBox}>
          <Text>{notes}</Text>
        </View>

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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f9fafb",
  },
  card: {
    borderRadius: 20,
    marginBottom: 20,
    padding: 16,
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
  selectedDate: {
    marginTop: 12,
    fontWeight: "600",
  },
  timeRow: {
    flexDirection: "row",
    marginTop: 16,
  },
  timeButton: {
    flex: 1,
    marginHorizontal: 6,
  },
  label: {
    marginBottom: 6,
  },
  notesBox: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 10,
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
    borderColor: "#3b82f6",
    backgroundColor: "#e0f2fe",
  },
  modeText: {
    fontWeight: "600",
  },
  submitButton: {
    borderRadius: 10,
    paddingVertical: 6,
  },
});
