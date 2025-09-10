import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function ChatScreen() {
  const [messages, setMessages] = useState([
    {
      id: "1",
      sender: "assistant",
      text: "Hello! I'm Arav here to listen and support you. How are you feeling today? 💙",
    },
  ]);
  const [input, setInput] = useState("");
  const flatListRef = useRef(null);

  const categories = [
    { id: "1", name: "Happy 😊", icon: "sentiment-very-satisfied" },
    { id: "2", name: "Sad 😢", icon: "sentiment-dissatisfied" },
    { id: "3", name: "Angry 😠", icon: "mood-bad" },
    { id: "4", name: "Anxious 😰", icon: "mood" },
  ];

  const getGeminiResponse = async (userMessage) => {
    try {
      const therapistPrompt = `
You are a compassionate, professional therapist chatting with a child who may be experiencing depression or suicidal thoughts.
Guidelines:
- Be warm, empathetic, and non-judgmental
- Use age-appropriate language
- Focus on listening and validating feelings
- Offer gentle coping strategies
- Keep responses concise (2–3 sentences max)
- Respond ONLY in strict JSON format: { "text": "reply here" }
Child's message: "${userMessage}"`;

      const response = await fetch("http://localhost:3000/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: therapistPrompt }),
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      return data.text || "I'm sorry, I couldn't respond properly.";
    } catch (error) {
      console.error(error);
      return "I'm having trouble connecting right now. Please know your feelings matter 💙";
    }
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMessage = input.trim();
    const newMessage = { id: Date.now().toString(), sender: "user", text: userMessage };
    setMessages((prev) => [...prev, newMessage]);
    setInput("");

    const typingId = Date.now().toString() + "_typing";
    setMessages((prev) => [...prev, { id: typingId, sender: "assistant", typing: true }]);

    const botResponse = await getGeminiResponse(userMessage);
    setMessages((prev) =>
      prev
        .filter((msg) => msg.id !== typingId)
        .concat({ id: Date.now().toString() + "_bot", sender: "assistant", text: botResponse })
    );
  };

  const handleEnterPress = ({ nativeEvent }) => {
    if (nativeEvent.key === "Enter") {
      sendMessage();
    }
  };

  const renderMessage = ({ item }) => {
    const isUser = item.sender === "user";
    if (item.typing)
      return (
        <View style={[styles.messageBubble, styles.botBubble]}>
          <ActivityIndicator size="small" color="#555" />
        </View>
      );

    return (
      <View style={[styles.messageBubble, isUser ? styles.userBubble : styles.botBubble]}>
        <Text style={[styles.messageText, isUser && { color: "white" }]}>{item.text}</Text>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* Header Card */}
      <View style={styles.headerCard}>
        <TouchableOpacity onPress={() => router.push("/home/HomeScreen")} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#613AF5" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Arav Chat</Text>
      </View>

      {/* Category Card */}
      <View style={styles.categoryCard}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ padding: 10 }}>
          {categories.map((cat) => (
            <TouchableOpacity key={cat.id} style={styles.categoryItem}>
              <MaterialIcons name={cat.icon} size={28} color="#613AF5" />
              <Text style={styles.categoryText}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Chat Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 15 }}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
      />

      {/* Input Card */}
      <View style={styles.inputCard}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Share what's on your mind..."
          placeholderTextColor="#666"
          onKeyPress={handleEnterPress}
          multiline
        />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <Ionicons name="send" size={22} color="white" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FDF6EC" },
  headerCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    margin: 10,
    borderRadius: 16,
    padding: 12,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  backBtn: { marginRight: 12 },
  headerTitle: { fontSize: 22, fontWeight: "700", color: "#613AF5" },

  categoryCard: {
    backgroundColor: "#fff",
    marginHorizontal: 10,
    marginBottom: 10,
    borderRadius: 16,
    paddingVertical: 10,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  categoryItem: {
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 12,
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#F3F3F3",
    width: 80,
  },
  categoryText: { fontSize: 14, color: "#613AF5", textAlign: "center", marginTop: 6 },

  messageBubble: {
    maxWidth: "75%",
    padding: 12,
    borderRadius: 20,
    marginVertical: 6,
  },
  userBubble: {
    backgroundColor: "#613AF5",
    alignSelf: "flex-end",
    borderBottomRightRadius: 5,
  },
  botBubble: {
    backgroundColor: "#F3F3F3",
    alignSelf: "flex-start",
    borderBottomLeftRadius: 5,
  },
  messageText: { fontSize: 16, lineHeight: 22, fontFamily: "Inter", color: "#111" },

  inputCard: {
    flexDirection: "row",
    alignItems: "flex-end",
    padding: 16,
    margin: 10,
    borderRadius: 16,
    backgroundColor: "white",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  input: {
    flex: 1,
    backgroundColor: "#F3F3F3",
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginRight: 12,
    maxHeight: 100,
    color: "#212121",
  },
  sendButton: {
    backgroundColor: "#613AF5",
    borderRadius: 25,
    padding: 12,
    elevation: 2,
  },
});
