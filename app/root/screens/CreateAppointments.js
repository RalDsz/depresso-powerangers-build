import React, { useEffect, useContext, useState } from "react";
import { ScrollView, View, TouchableOpacity } from "react-native";
import {
  Text,
  Button,
  Card,
  Title,
  Paragraph,
  Avatar
} from "react-native-paper";
import { Calendar } from "react-native-calendars";
import { TimePickerModal } from "react-native-paper-dates";
import { AuthContext } from "../auth/AuthContext";
import axios from "axios";
import { router } from "expo-router";

export default function BookAppointment() {
  const { user } = useContext(AuthContext);

  const [therapists, setTherapists] = useState([]);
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
      router.push("screens/HomeScreen?refresh=true");
    } catch (err) {
      console.log("❌ Booking failed:", err.message);
    }
  };

  return (
    <ScrollView style={{ flex: 1, padding: 16, backgroundColor: "#f9fafb" }}>
      {/* Title Card */}
      <Card style={{ borderRadius: 20, marginBottom: 20, padding: 16 }}>
        <Title>Book Appointment</Title>
        <Paragraph>
          Choose a therapist, pick a time, and add notes before confirming.
        </Paragraph>
      </Card>

      {/* Therapist Card */}
      <Card style={{ borderRadius: 20, marginBottom: 20, padding: 16 }}>
        <Title>Select Therapist</Title>
        <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
          {therapists.map((t) => (
            <TouchableOpacity
              key={t._id}
              onPress={() => setSelectedTherapist(t)}
              style={{
                margin: 8,
                borderRadius: 16,
                borderWidth: selectedTherapist?._id === t._id ? 2 : 1,
                borderColor: selectedTherapist?._id === t._id ? "#3b82f6" : "#ddd",
                padding: 12,
                alignItems: "center",
                width: 100,
              }}
            >
              <Avatar.Text size={40} label={t.name.charAt(0)} />
              <Text style={{ marginTop: 6, fontSize: 14 }}>{t.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </Card>

      {/* Date & Time Card */}
      <Card style={{ borderRadius: 20, marginBottom: 20, padding: 16 }}>
        <Title>Schedule</Title>

        {/* Calendar */}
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
        <Text style={{ marginTop: 12, fontWeight: "600" }}>
          Selected Date: {date}
        </Text>

        {/* Time Pickers */}
        <View style={{ flexDirection: "row", marginTop: 16 }}>
          <Button
            mode="outlined"
            onPress={() => setShowStartPicker(true)}
            style={{ flex: 1, marginRight: 6 }}
          >
            {startTime ? `Start: ${startTime}` : "Pick Start Time"}
          </Button>
          <Button
            mode="outlined"
            onPress={() => setShowEndPicker(true)}
            style={{ flex: 1, marginLeft: 6 }}
          >
            {endTime ? `End: ${endTime}` : "Pick End Time"}
          </Button>
        </View>
      </Card>

      {/* Time Picker Modals */}
      <TimePickerModal
        visible={showStartPicker}
        onDismiss={() => setShowStartPicker(false)}
        onConfirm={({ hours, minutes }) => {
          setShowStartPicker(false);
          setStartTime(
            `${hours % 12 || 12}:${minutes.toString().padStart(2, "0")} ${hours >= 12 ? "PM" : "AM"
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
            `${hours % 12 || 12}:${minutes.toString().padStart(2, "0")} ${hours >= 12 ? "PM" : "AM"
            }`
          );
        }}
        hours={10}
        minutes={30}
      />

      {/* Notes & Mode */}
      <Card style={{ borderRadius: 20, marginBottom: 20, padding: 16 }}>
        <Title>Details</Title>
        <Text style={{ marginBottom: 6 }}>Notes</Text>
        <View
          style={{
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 12,
            padding: 10,
          }}
        >
          <Text>{notes}</Text>
        </View>

        <View style={{ flexDirection: "row", marginTop: 12 }}>
          {["virtual", "in-person"].map((opt) => (
            <TouchableOpacity
              key={opt}
              onPress={() => setMode(opt)}
              style={{
                flex: 1,
                marginHorizontal: 4,
                padding: 12,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: mode === opt ? "#3b82f6" : "#ddd",
                backgroundColor: mode === opt ? "#e0f2fe" : "#fff",
                alignItems: "center",
              }}
            >
              <Text style={{ fontWeight: "600" }}>
                {opt === "virtual" ? "💻 Virtual" : "🏠 In-person"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </Card>

      {/* Submit Card */}
      <Card style={{ borderRadius: 20, padding: 16, marginBottom: 40 }}>
        <Button
          mode="contained"
          onPress={handleBook}
          style={{ borderRadius: 10, paddingVertical: 6 }}
        >
          Confirm Appointment
        </Button>
      </Card>
    </ScrollView>
  );
}
