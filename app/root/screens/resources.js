import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Modal,
  ScrollView,
} from "react-native";

const resources = [
  { id: "videos", icon: "🎥", title: "Educational Videos", desc: "Watch helpful mental health videos" },
  { id: "audio", icon: "🎵", title: "Relaxation Audio", desc: "Listen to calming audio sessions" },
  { id: "guide", icon: "📚", title: "Mental health tips for high school students", desc: "Read comprehensive wellness tips" },
  { id: "exam", icon: "📚", title: "Exam Anxiety management tips", desc: "Key strategies for managing exam anxiety" },
  { id: "helpline", icon: "📞", title: "Helpline details", desc: "Contact details for support helplines" },
];

export default function ResourceHub() {
  const [selected, setSelected] = useState(null);

  const openModal = (res) => setSelected(res);
  const closeModal = () => setSelected(null);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Mental Health Resource Hub</Text>
          <Text style={styles.subtitle}>Supporting your mental wellness journey..</Text>
        </View>

        {/* Grid */}
        <View style={styles.grid}>
          {resources.map((res) => (
            <TouchableOpacity
              key={res.id}
              style={styles.card}
              onPress={() => openModal(res)}
              activeOpacity={0.8}
            >
              <Text style={styles.icon}>{res.icon}</Text>
              <Text style={styles.cardTitle}>{res.title}</Text>
              <Text style={styles.cardDesc}>{res.desc}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Modal */}
        <Modal visible={selected !== null} animationType="slide" transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>{selected && selected.title}</Text>
              <Text style={styles.modalText}>{selected && selected.desc}</Text>
              <TouchableOpacity style={styles.closeBtn} onPress={closeModal}>
                <Text style={styles.closeText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FDF6EC" },
  container: { padding: 16 },
  header: { marginBottom: 20 },
  title: { fontSize: 22, fontWeight: "700", color: "#613AF5", marginBottom: 4 },
  subtitle: { fontSize: 14, color: "#444" },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  card: { width: "48%", backgroundColor: "#fff", borderRadius: 8, padding: 16, marginBottom: 12, elevation: 2 },
  icon: { fontSize: 28, marginBottom: 8 },
  cardTitle: { fontSize: 15, fontWeight: "600", marginBottom: 4 },
  cardDesc: { fontSize: 12, color: "#555" },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center" },
  modalContent: { width: "80%", backgroundColor: "#fff", padding: 20, borderRadius: 10 },
  modalTitle: { fontSize: 18, fontWeight: "700", marginBottom: 10 },
  modalText: { fontSize: 14, color: "#333", marginBottom: 20 },
  closeBtn: { alignSelf: "flex-end", backgroundColor: "#613AF5", paddingVertical: 8, paddingHorizontal: 16, borderRadius: 6 },
  closeText: { color: "#fff", fontWeight: "600" },
});
