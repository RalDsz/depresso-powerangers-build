import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Animated,
  Dimensions,
  SafeAreaView,
} from "react-native";
import { IconButton, Button } from "react-native-paper";
import { router } from "expo-router";
import { AuthContext } from "../auth/AuthContext";

const { width } = Dimensions.get("window");

const HamburgerMenu = ({ onLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [slideAnim] = useState(new Animated.Value(-width * 0.8));

  const openMenu = () => {
    setMenuOpen(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeMenu = () => {
    Animated.timing(slideAnim, {
      toValue: -width * 0.8,
      duration: 250,
      useNativeDriver: true,
    }).start(() => {
      setMenuOpen(false);
    });
  };

  const handleMenuAction = (action) => {
    closeMenu();
    setTimeout(() => {
      if (action === "logout" && onLogout) {
        onLogout();
      } else if (action === "home") {
        router.push("/home/HomeScreen");
      } else if (action === "appointments") {
        router.push("/CreateAppointments");
      } else if (action === "therapists") {
        router.push("/therapists");
      } else if (action === "chat") {
        router.push("/root/screens/ChatScreen");
      } else if (action === "profile") {
        router.push("/root/screens/ProfileScreen");
      } else if (action === "settings") {
        // Add settings route when available
        console.log("Settings not implemented yet");
      }
    }, 250);
  };

  const menuItems = [
    {
      id: "home",
      title: "Home",
      icon: "home",
      color: "#613AF5",
    },
    {
      id: "appointments",
      title: "Book Appointment",
      icon: "calendar-plus",
      color: "#28a745",
    },
    {
      id: "therapists",
      title: "Find Therapists",
      icon: "account-group",
      color: "#17a2b8",
    },
    {
      id: "chat",
      title: "Chat Support",
      icon: "chat",
      color: "#ffc107",
    },
    {
      id: "profile",
      title: "My Profile",
      icon: "account",
      color: "#6f42c1",
    },
    {
      id: "settings",
      title: "Settings",
      icon: "cog",
      color: "#6c757d",
    },
    {
      id: "logout",
      title: "Logout",
      icon: "logout",
      color: "#dc3545",
    },
  ];

  return (
    <>
      <IconButton
        icon="menu"
        size={28}
        onPress={openMenu}
        style={styles.menuButton}
        iconColor="#613AF5"
      />

      <Modal visible={menuOpen} animationType="none" transparent>
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={closeMenu}
        />
        <Animated.View
          style={[
            styles.menuContainer,
            {
              transform: [{ translateX: slideAnim }],
            },
          ]}
        >
          <SafeAreaView style={styles.menuContent}>
            <View style={styles.menuHeader}>
              <Text style={styles.menuTitle}>Menu</Text>
              <IconButton
                icon="close"
                size={24}
                onPress={closeMenu}
                iconColor="#613AF5"
                style={styles.closeButton}
              />
            </View>

            <View style={styles.menuItems}>
              {menuItems.map((item, index) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.menuItem,
                    { borderLeftColor: item.color },
                  ]}
                  onPress={() => handleMenuAction(item.id)}
                >
                  <View style={styles.menuItemContent}>
                    <IconButton
                      icon={item.icon}
                      size={20}
                      iconColor={item.color}
                      style={styles.menuIcon}
                    />
                    <Text style={styles.menuItemText}>{item.title}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.menuFooter}>
              <Text style={styles.footerText}>Sukoon App v1.0</Text>
            </View>
          </SafeAreaView>
        </Animated.View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  menuButton: {
    margin: 0,
    backgroundColor: "transparent",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  menuContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: width * 0.8,
    height: "100%",
    backgroundColor: "#FFF",
    shadowColor: "#000",
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 10,
  },
  menuContent: {
    flex: 1,
    paddingHorizontal: 16,
  },
  menuHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#dee2e6",
    marginBottom: 16,
  },
  menuTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#613AF5",
    fontFamily: "Inter",
    lineHeight: 32,
    letterSpacing: -0.5,
  },
  closeButton: {
    margin: 0,
  },
  menuItems: {
    flex: 1,
  },
  menuItem: {
    borderLeftWidth: 4,
    marginBottom: 8,
    borderRadius: 8,
    backgroundColor: "#f8f9fa",
  },
  menuItemContent: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 12,
  },
  menuIcon: {
    margin: 0,
    marginRight: 12,
  },
  menuItemText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#212121",
    fontFamily: "Inter",
    lineHeight: 22,
    letterSpacing: -0.2,
  },
  menuFooter: {
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: "#dee2e6",
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    color: "#6c757d",
    fontFamily: "Inter",
  },
});

export default HamburgerMenu;

