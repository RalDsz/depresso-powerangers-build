import React, { useEffect, useContext, useState } from "react";
import { Text, View, TextInput, Button, Alert } from "react-native";
import { AuthContext } from "../auth/AuthContext";
import axios from "axios";
import { Picker } from "@react-native-picker/picker";

export default function BookAppointment() {
  const { user } = useContext(AuthContext);

  const [therapists, setTherapists] = useState([]);
  const [selectedTherapist, setSelectedTherapist] = useState("");
  const [date, setDate] = useState("2025-09-09");
  const [startTime, setStartTime] = useState("10:00 AM");
  const [endTime, setEndTime] = useState("10:30 AM");
  const [notes, setNotes] = useState("Feeling stressed about school");
  const [mode, setMode] = useState("virtual");

  const backend = "http://localhost:5000/api"; // your backend URL

  useEffect(() => {
    fetchTherapists();
  }, []);

  const fetchTherapists = async () => {
    try {
      const res = await axios.get(`${backend}/therapists`);
      setTherapists(res.data || []);
    } catch (err) {
      console.log("⚠️ Failed to fetch therapists:", err.message);
    }
  };

  const handleBook = async () => {
    if (!user?._id || !selectedTherapist) {
      Alert.alert("Missing Data", "Child ID or Therapist ID not found.");
      return;
    }

    const payload = {
      childId: user._id,
      therapistId: selectedTherapist,
      date,
      startTime,
      endTime,
      notes,
      mode,
    };

    try {
      const res = await axios.post(`${backend}/appointments`, payload);
      console.log("✅ Appointment booked:", res.data);
      Alert.alert("Success", "Appointment booked!");
    } catch (err) {
      console.log("❌ Booking failed:", err.message);
      Alert.alert("Error", "Could not book appointment.");
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
      <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 20 }}>
        Book Appointment
      </Text>

      <Text>Child ID: {user?._id || "Not Found"}</Text>

      <Text style={{ marginTop: 20 }}>Select Therapist:</Text>
      <Picker
        selectedValue={selectedTherapist}
        onValueChange={setSelectedTherapist}
      >
        <Picker.Item label="-- Choose a Therapist --" value="" />
        {therapists.map((t) => (
          <Picker.Item key={t._id} label={t.name} value={t._id} />
        ))}
      </Picker>

      <TextInput
        placeholder="Date (YYYY-MM-DD)"
        value={date}
        onChangeText={setDate}
        style={{ borderWidth: 1, marginVertical: 10, padding: 8 }}
      />

      <TextInput
        placeholder="Start Time"
        value={startTime}
        onChangeText={setStartTime}
        style={{ borderWidth: 1, marginVertical: 10, padding: 8 }}
      />

      <TextInput
        placeholder="End Time"
        value={endTime}
        onChangeText={setEndTime}
        style={{ borderWidth: 1, marginVertical: 10, padding: 8 }}
      />

      <TextInput
        placeholder="Notes"
        value={notes}
        onChangeText={setNotes}
        style={{ borderWidth: 1, marginVertical: 10, padding: 8 }}
      />

      <Picker selectedValue={mode} onValueChange={setMode}>
        <Picker.Item label="Virtual" value="virtual" />
        <Picker.Item label="In-person" value="in-person" />
      </Picker>

      <Button title="Book Appointment" onPress={handleBook} />
    </View>
  );
}
