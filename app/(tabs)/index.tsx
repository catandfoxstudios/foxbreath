import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import {
  Message,
  loadMessages,
  saveMessages,
  addMemory,
  loadSettings,
  AppSettings,
  DEFAULT_SETTINGS,
  getSimulatedResponse,
} from "@/lib/store";

const FOX_LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663456790816/JGVQdVmD3oEmUnJMRGJZ7H/icon_c8cebdd9.png";

function ThinkingDots() {
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animate = (dot: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(dot, { toValue: 1, duration: 300, useNativeDriver: true }),
          Animated.timing(dot, { toValue: 0, duration: 300, useNativeDriver: true }),
          Animated.delay(600),
        ])
      );
    const a1 = animate(dot1, 0);
    const a2 = animate(dot2, 200);
    const a3 = animate(dot3, 400);
    a1.start(); a2.start(); a3.start();
    return () => { a1.stop(); a2.stop(); a3.stop(); };
  }, []);

  const dotStyle = (dot: Animated.Value) => ({
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#F5A623",
    marginHorizontal: 2,
    opacity: dot,
    transform: [{ translateY: dot.interpolate({ inputRange: [0, 1], outputRange: [0, -4] }) }],
  });

  return (
    <View style={styles.thinkingRow}>
      <Image source={{ uri: FOX_LOGO_URL }} style={styles.foxAvatarSmall} />
      <View style={styles.thinkingBubble}>
        <Animated.View style={dotStyle(dot1)} />
        <Animated.View style={dotStyle(dot2)} />
        <Animated.View style={dotStyle(dot3)} />
      </View>
    </View>
  );
}

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";
  return (
    <View style={[styles.messageRow, isUser ? styles.messageRowUser : styles.messageRowFox]}>
      {!isUser && <Image source={{ uri: FOX_LOGO_URL }} style={styles.foxAvatarSmall} />}
      <View style={[styles.bubble, isUser ? styles.bubbleUser : styles.bubbleFox]}>
        <Text style={[styles.bubbleText, isUser ? styles.bubbleTextUser : styles.bubbleTextFox]}>
          {message.content}
        </Text>
        <Text style={styles.bubbleTime}>
          {new Date(message.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </Text>
      </View>
    </View>
  );
}

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    loadMessages().then(setMessages);
    loadSettings().then(setSettings);
  }, []);

  const scrollToBottom = useCallback(() => {
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
  }, []);

  const sendMessage = useCallback(async () => {
    const text = input.trim();
    if (!text || isThinking) return;
    setInput("");

    const userMsg: Message = {
      id: `msg_${Date.now()}`,
      role: "user",
      content: text,
      timestamp: Date.now(),
    };

    const updated = [...messages, userMsg];
    setMessages(updated);
    await saveMessages(updated);
    setIsThinking(true);
    scrollToBottom();

    // Simulate local model processing delay
    const delay = 800 + Math.random() * 1200;
    await new Promise((r) => setTimeout(r, delay));

    const foxResponse = getSimulatedResponse(text);
    const foxMsg: Message = {
      id: `msg_${Date.now()}_fox`,
      role: "fox",
      content: foxResponse,
      timestamp: Date.now(),
    };

    const withFox = [...updated, foxMsg];
    setMessages(withFox);
    await saveMessages(withFox);

    // Auto-save to memory if message is substantive
    if (text.length > 20) {
      await addMemory(`User: ${text}\nFox: ${foxResponse}`, ["chat"]);
    }

    setIsThinking(false);
    scrollToBottom();
  }, [input, messages, isThinking, scrollToBottom]);

  const renderItem = useCallback(
    ({ item }: { item: Message }) => <MessageBubble message={item} />,
    []
  );

  return (
    <ScreenContainer containerClassName="bg-foxDark" className="bg-foxDark">
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image source={{ uri: FOX_LOGO_URL }} style={styles.headerIcon} />
          <View>
            <Text style={styles.headerTitle}>FoxBreath AI</Text>
            <Text style={styles.headerSub}>
              🔒 {settings.model} · local · private
            </Text>
          </View>
        </View>
        <View style={styles.memoryBadge}>
          <Text style={styles.memoryBadgeText}>Mem {settings.memoryDepth}</Text>
        </View>
      </View>

      {/* Messages */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={90}
      >
        {messages.length === 0 ? (
          <View style={styles.emptyState}>
            <Image source={{ uri: FOX_LOGO_URL }} style={styles.emptyFoxIcon} />
            <Text style={styles.emptyTitle}>Hey there! I'm FoxBreath 🦊</Text>
            <Text style={styles.emptyBody}>
              Your privacy-first AI companion. I run locally, remember everything, and never share your data. What's on your mind?
            </Text>
            <View style={styles.quickChips}>
              {["What can you do?", "How private are you?", "Tell me about pricing"].map((chip) => (
                <TouchableOpacity
                  key={chip}
                  style={styles.chip}
                  onPress={() => setInput(chip)}
                >
                  <Text style={styles.chipText}>{chip}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ) : (
          <FlatList
            ref={flatListRef}
            data={messages}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.messageList}
            onContentSizeChange={scrollToBottom}
            ListFooterComponent={isThinking ? <ThinkingDots /> : null}
          />
        )}

        {/* Input Bar */}
        <View style={styles.inputBar}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Message FoxBreath..."
            placeholderTextColor="#555"
            multiline
            maxLength={2000}
            returnKeyType="send"
            onSubmitEditing={sendMessage}
          />
          <TouchableOpacity
            style={[styles.sendBtn, (!input.trim() || isThinking) && styles.sendBtnDisabled]}
            onPress={sendMessage}
            disabled={!input.trim() || isThinking}
          >
            <IconSymbol name="paperplane.fill" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#2A2A2A",
    backgroundColor: "#0D0D0D",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
  },
  headerTitle: {
    color: "#ECEDEE",
    fontSize: 17,
    fontWeight: "700",
  },
  headerSub: {
    color: "#9BA1A6",
    fontSize: 12,
    marginTop: 1,
  },
  memoryBadge: {
    backgroundColor: "#1A1A1A",
    borderWidth: 1,
    borderColor: "#E8621A",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  memoryBadgeText: {
    color: "#E8621A",
    fontSize: 12,
    fontWeight: "600",
  },
  messageList: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    gap: 12,
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    marginBottom: 4,
  },
  messageRowUser: {
    justifyContent: "flex-end",
  },
  messageRowFox: {
    justifyContent: "flex-start",
  },
  foxAvatarSmall: {
    width: 32,
    height: 32,
    borderRadius: 10,
  },
  bubble: {
    maxWidth: "75%",
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  bubbleUser: {
    backgroundColor: "#E8621A",
    borderBottomRightRadius: 4,
  },
  bubbleFox: {
    backgroundColor: "#1A1A1A",
    borderBottomLeftRadius: 4,
    borderWidth: 0.5,
    borderColor: "#2A2A2A",
  },
  bubbleText: {
    fontSize: 15,
    lineHeight: 22,
  },
  bubbleTextUser: {
    color: "#fff",
  },
  bubbleTextFox: {
    color: "#ECEDEE",
  },
  bubbleTime: {
    fontSize: 10,
    color: "#666",
    marginTop: 4,
    textAlign: "right",
  },
  thinkingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  thinkingBubble: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    borderRadius: 16,
    borderBottomLeftRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 0.5,
    borderColor: "#2A2A2A",
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    gap: 16,
  },
  emptyFoxIcon: {
    width: 100,
    height: 100,
    borderRadius: 24,
    marginBottom: 8,
  },
  emptyTitle: {
    color: "#ECEDEE",
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
  },
  emptyBody: {
    color: "#9BA1A6",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 22,
  },
  quickChips: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
    marginTop: 8,
  },
  chip: {
    backgroundColor: "#1A1A1A",
    borderWidth: 1,
    borderColor: "#E8621A",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  chipText: {
    color: "#E8621A",
    fontSize: 13,
    fontWeight: "500",
  },
  inputBar: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 0.5,
    borderTopColor: "#2A2A2A",
    backgroundColor: "#0D0D0D",
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: "#1A1A1A",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: "#ECEDEE",
    fontSize: 15,
    maxHeight: 120,
    borderWidth: 0.5,
    borderColor: "#2A2A2A",
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#E8621A",
    alignItems: "center",
    justifyContent: "center",
  },
  sendBtnDisabled: {
    backgroundColor: "#333",
  },
});
