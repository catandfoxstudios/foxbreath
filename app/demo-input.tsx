import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { useAuth } from "@/lib/auth-context";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";

export default function DemoInputScreen() {
  const [dataInput, setDataInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const { logout, user } = useAuth();

  const handleProcess = async () => {
    if (!dataInput.trim()) {
      Alert.alert("Error", "Please enter some data to analyze");
      return;
    }

    setIsProcessing(true);
    // Simulate processing delay
    await new Promise((r) => setTimeout(r, 1200));
    setIsProcessing(false);

    // Navigate to results screen with data
    router.push({
      pathname: "/demo-output",
      params: { input: dataInput },
    });
  };

  const handleLogout = async () => {
    await logout();
    router.replace("/demo-login");
  };

  return (
    <ScreenContainer containerClassName="bg-background" className="bg-background">
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome back</Text>
            <Text style={styles.email}>{user?.email}</Text>
          </View>
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <IconSymbol name="chevron.right" size={18} color="#E8621A" />
          </TouchableOpacity>
        </View>

        {/* Title */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>Data Input</Text>
          <Text style={styles.subtitle}>Enter your data for analysis</Text>
        </View>

        {/* Input Area */}
        <View style={styles.inputSection}>
          <Text style={styles.label}>Paste or type your data</Text>
          <TextInput
            style={styles.textarea}
            placeholder="Enter text, JSON, CSV, or any data format..."
            placeholderTextColor="#999"
            value={dataInput}
            onChangeText={setDataInput}
            multiline
            numberOfLines={8}
            editable={!isProcessing}
          />
          <Text style={styles.charCount}>
            {dataInput.length} characters
          </Text>
        </View>

        {/* Process Button */}
        <TouchableOpacity
          style={[styles.processBtn, isProcessing && styles.processBtnDisabled]}
          onPress={handleProcess}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <>
              <ActivityIndicator color="#fff" size="small" />
              <Text style={styles.processBtnText}>Analyzing...</Text>
            </>
          ) : (
            <>
              <IconSymbol name="sparkles" size={18} color="#fff" />
              <Text style={styles.processBtnText}>Generate Insights</Text>
            </>
          )}
        </TouchableOpacity>

        {/* Info */}
        <View style={styles.infoBox}>
          <IconSymbol name="info.circle.fill" size={16} color="#4ADE80" />
          <Text style={styles.infoText}>
            Your data is processed locally and never stored on our servers.
          </Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingBottom: 24,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E8D5C4",
  },
  greeting: {
    fontSize: 14,
    color: "#8B6A50",
  },
  email: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A0A00",
    marginTop: 2,
  },
  logoutBtn: {
    padding: 8,
  },
  titleSection: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1A0A00",
  },
  subtitle: {
    fontSize: 14,
    color: "#8B6A50",
    marginTop: 4,
  },
  inputSection: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1A0A00",
    marginBottom: 8,
  },
  textarea: {
    backgroundColor: "#F5EDE4",
    borderRadius: 12,
    padding: 16,
    fontSize: 14,
    color: "#1A0A00",
    borderWidth: 1,
    borderColor: "#E8D5C4",
    textAlignVertical: "top",
    minHeight: 200,
  },
  charCount: {
    fontSize: 12,
    color: "#8B6A50",
    marginTop: 6,
    textAlign: "right",
  },
  processBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: "#E8621A",
    borderRadius: 12,
    paddingVertical: 16,
  },
  processBtnDisabled: {
    opacity: 0.6,
  },
  processBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  infoBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: "#F0FDF4",
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: "#4ADE8044",
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    color: "#4ADE80",
    lineHeight: 18,
  },
});
