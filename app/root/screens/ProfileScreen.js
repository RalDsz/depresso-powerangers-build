import React, { useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView } from "react-native";
import HamburgerMenu from "../components/HamburgerMenu";
import { AuthContext } from "../auth/AuthContext";

export default function ProfileScreen() {
  const { logout } = useContext(AuthContext);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      {/* Header with Hamburger Menu */}
      <View style={styles.header}>
        <HamburgerMenu onLogout={logout} />
      </View>

      {/* Header Card */}
      <View style={styles.headerCard}>
        <View style={styles.avatar}></View>
        <View style={{ marginLeft: 12 }}>
          <Text style={styles.name}>Aman Pandit</Text>
          <Text style={styles.email}>amanpanditt@hoga kuch.com</Text>
        </View>
      </View>

      {/* Account Section */}
      <Text style={styles.sectionTitle}>Account</Text>
      <View style={styles.sectionCard}>
        <TouchableOpacity style={styles.row}>
          <Text style={styles.rowText}>Child Preferences</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.row}>
          <Text style={styles.rowText}>Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.row}>
          <Text style={styles.rowText}>Notifications</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.row}>
          <Text style={styles.rowText}>Privacy Settings</Text>
        </TouchableOpacity>
      </View>

      {/* Subscription Section */}
      <Text style={styles.sectionTitle}>Subscription</Text>
      <View style={styles.sectionCard}>
        <TouchableOpacity style={styles.row}>
          <Text style={styles.rowText}>Choose a plan</Text>
        </TouchableOpacity>
      </View>

      {/* Support Section */}
      <Text style={styles.sectionTitle}>Support</Text>
      <View style={styles.sectionCard}>
        <TouchableOpacity style={styles.row}>
          <Text style={styles.rowText}>Help Center</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.row}>
          <Text style={styles.rowText}>Feedback</Text>
        </TouchableOpacity>
      </View>

      {/* Terms */}
      <View style={{ marginVertical: 10 }}>
        <Text style={styles.terms}>Terms</Text>
        <Text style={styles.terms}>Privacy Policy</Text>
      </View>

      {/* Sign Out */}
      <TouchableOpacity style={styles.signOutButton} onPress={logout}>
        <Text style={styles.signOutText}>Sign Out</Text>
      </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FDFDFD" },
  container: { flex: 1, backgroundColor: "#FDFDFD" },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 8,
  },
  headerCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#813AF5",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#FFDD33",
  },
  name: { color: "white", fontSize: 20, fontWeight: "700", fontFamily: "Inter" },
  email: { color: "white", fontSize: 14, marginTop: 4, opacity: 0.9 },
  sectionTitle: { 
    fontSize: 18, 
    fontWeight: "700", 
    marginBottom: 12, 
    marginTop: 8,
    color: "#333",
    fontFamily: "Inter"
  },
  sectionCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 16,
    overflow: "hidden",
  },
  row: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  rowText: { 
    fontSize: 16, 
    color: "#333",
    fontFamily: "Inter",
    fontWeight: "500"
  },
  terms: { 
    fontSize: 14, 
    color: "#666", 
    marginBottom: 4,
    fontFamily: "Inter"
  },
  signOutButton: {
    backgroundColor: "#E74C3C",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  signOutText: { 
    color: "white", 
    fontSize: 16, 
    fontWeight: "600",
    fontFamily: "Inter"
  },
});
