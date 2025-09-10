import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    padding: 15,
  },
  backButton: {
    backgroundColor: "#7B1FA2",
    padding: 10,
    borderRadius: 10,
    width: 40,
    alignItems: "center",
    marginBottom: 10,
    borderWidth: 2,
    borderColor: "black"
  },
  title: {
    fontFamily: "DMSans-Bold",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 15,
    color: "#0A2D3E",
  },

  card: {
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    position: "relative",
  },
  date: {
    fontSize: 12,
    fontFamily: "DMSans-Bold",
    marginBottom: 5,
    color: "black",
  },
  name: {
    fontSize: 16,
    fontFamily: "DMSans-Bold",
    marginBottom: 3,
  },
  type: {
    fontSize: 13,
    fontFamily: "DMSans-Regular",
    color: "#555",
  },
  arrow: {
    position: "absolute",
    right: 15,
    bottom: 15,
    transform: [{ rotate: '300deg' }]
  },
});
