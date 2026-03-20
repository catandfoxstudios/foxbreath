import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  StyleSheet,
  Share,
  ActivityIndicator,
} from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import {
  exportChatAsJSON,
  loadMessages,
  loadMemories,
  loadSettings,
  saveSettings,
  clearMessages,
} from "@/lib/store";

type ExportStatus = "idle" | "exporting" | "success" | "error";

function StatCard({ label, value, icon, color }: {
  label: string;
  value: string | number;
  icon: any;
  color: string;
}) {
  return (
    <View style={[styles.statCard, { borderColor: color + "44" }]}>
      <IconSymbol name={icon} size={22} color={color} />
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function ExportScreen() {
  const [status, setStatus] = useState<ExportStatus>("idle");
  const [messageCount, setMessageCount] = useState(0);
  const [memoryCount, setMemoryCount] = useState(0);
  const [lastBackup, setLastBackup] = useState<number | null>(null);
  const [autoBackup, setAutoBackup] = useState(false);

  const load = useCallback(async () => {
    const [msgs, mems, setts] = await Promise.all([
      loadMessages(),
      loadMemories(),
      loadSettings(),
    ]);
    setMessageCount(msgs.length);
    setMemoryCount(mems.length);
    setLastBackup(setts.lastBackup);
    setAutoBackup(setts.autoBackup);
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleExport = useCallback(async () => {
    setStatus("exporting");
    try {
      const json = await exportChatAsJSON();

      // Update last backup timestamp
      const setts = await loadSettings();
      const now = Date.now();
      await saveSettings({ ...setts, lastBackup: now });
      setLastBackup(now);

      // Share the JSON
      await Share.share({
        title: "FoxBreath AI Chat Export",
        message: json,
      });

      setStatus("success");
      setTimeout(() => setStatus("idle"), 3000);
    } catch (err) {
      setStatus("error");
      Alert.alert("Export Failed", "Could not export chat data. Please try again.");
      setTimeout(() => setStatus("idle"), 2000);
    }
  }, []);

  const handleClearChats = useCallback(() => {
    Alert.alert(
      "Clear All Chats",
      "This will permanently delete all chat messages. Memories will be preserved. Are you sure?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear Chats",
          style: "destructive",
          onPress: async () => {
            await clearMessages();
            load();
            Alert.alert("Done", "All chat messages have been cleared.");
          },
        },
      ]
    );
  }, [load]);

  const formatDate = (ts: number | null) => {
    if (!ts) return "Never";
    return new Date(ts).toLocaleString([], {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getExportBtnLabel = () => {
    if (status === "exporting") return "Exporting...";
    if (status === "success") return "Exported!";
    if (status === "error") return "Try Again";
    return "Export as JSON";
  };

  const getExportBtnColor = () => {
    if (status === "success") return "#4ADE80";
    if (status === "error") return "#EF4444";
    return "#E8621A";
  };

  return (
    <ScreenContainer containerClassName="bg-foxDark" className="bg-foxDark">
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Export & Backup</Text>
          <Text style={styles.headerSub}>Your data, your control</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsGrid}>
          <StatCard label="Messages" value={messageCount} icon="bubble.left.and.bubble.right.fill" color="#E8621A" />
          <StatCard label="Memories" value={memoryCount} icon="brain.head.profile" color="#F5A623" />
          <StatCard label="Last Backup" value={lastBackup ? "✓" : "–"} icon="externaldrive.fill" color="#4ADE80" />
        </View>

        {/* Last Backup Info */}
        <View style={styles.backupInfo}>
          <IconSymbol name="arrow.clockwise" size={16} color="#9BA1A6" />
          <Text style={styles.backupInfoText}>
            Last backup: {formatDate(lastBackup)}
          </Text>
        </View>

        {/* Export Button */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Export Chat History</Text>
          <Text style={styles.sectionBody}>
            Export all your conversations and memories as a JSON file. The file includes all messages, memory entries, and your current settings. Fully portable — import it back anytime.
          </Text>
          <TouchableOpacity
            style={[styles.exportBtn, { backgroundColor: getExportBtnColor() }]}
            onPress={handleExport}
            disabled={status === "exporting"}
          >
            {status === "exporting" ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <IconSymbol
                name={status === "success" ? "checkmark.circle.fill" : "square.and.arrow.up"}
                size={20}
                color="#fff"
              />
            )}
            <Text style={styles.exportBtnText}>{getExportBtnLabel()}</Text>
          </TouchableOpacity>
        </View>

        {/* Privacy Note */}
        <View style={styles.privacyCard}>
          <IconSymbol name="lock.shield.fill" size={20} color="#4ADE80" />
          <View style={{ flex: 1 }}>
            <Text style={styles.privacyTitle}>100% Local Export</Text>
            <Text style={styles.privacyBody}>
              Your exported JSON never touches a server. It goes directly to your device's share sheet — email it to yourself, save to Files, or store on a USB drive. No cloud involved.
            </Text>
          </View>
        </View>

        {/* Format Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Export Format</Text>
          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>{`{
  "exportedAt": "2026-03-19T...",
  "app": "FoxBreath AI",
  "version": "1.0.0",
  "license": "MIT",
  "messages": [...],
  "memories": [...],
  "settings": {...}
}`}</Text>
          </View>
        </View>

        {/* Danger Zone */}
        <View style={styles.dangerSection}>
          <Text style={styles.dangerTitle}>⚠️ Danger Zone</Text>
          <TouchableOpacity style={styles.dangerBtn} onPress={handleClearChats}>
            <IconSymbol name="trash.fill" size={16} color="#EF4444" />
            <Text style={styles.dangerBtnText}>Clear All Chat Messages</Text>
          </TouchableOpacity>
          <Text style={styles.dangerNote}>Memories and settings are preserved.</Text>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 20 },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#2A2A2A",
  },
  headerTitle: { color: "#ECEDEE", fontSize: 24, fontWeight: "800" },
  headerSub: { color: "#9BA1A6", fontSize: 13, marginTop: 2 },
  statsGrid: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingTop: 16,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#1A1A1A",
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
  },
  statValue: { fontSize: 22, fontWeight: "800" },
  statLabel: { color: "#9BA1A6", fontSize: 11, textAlign: "center" },
  backupInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 4,
  },
  backupInfoText: { color: "#9BA1A6", fontSize: 13 },
  section: {
    marginHorizontal: 16,
    marginTop: 20,
    gap: 10,
  },
  sectionTitle: { color: "#ECEDEE", fontSize: 16, fontWeight: "700" },
  sectionBody: { color: "#9BA1A6", fontSize: 14, lineHeight: 22 },
  exportBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    borderRadius: 16,
    paddingVertical: 16,
    marginTop: 4,
  },
  exportBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  privacyCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginHorizontal: 16,
    marginTop: 16,
    backgroundColor: "#0D2010",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#4ADE8044",
  },
  privacyTitle: { color: "#4ADE80", fontSize: 14, fontWeight: "700", marginBottom: 4 },
  privacyBody: { color: "#9BA1A6", fontSize: 13, lineHeight: 20 },
  codeBlock: {
    backgroundColor: "#111",
    borderRadius: 12,
    padding: 14,
    borderWidth: 0.5,
    borderColor: "#2A2A2A",
  },
  codeText: { color: "#9BA1A6", fontSize: 12, fontFamily: "monospace", lineHeight: 20 },
  dangerSection: {
    marginHorizontal: 16,
    marginTop: 24,
    backgroundColor: "#1A0A0A",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "#EF444444",
    gap: 10,
  },
  dangerTitle: { color: "#EF4444", fontSize: 15, fontWeight: "700" },
  dangerBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#2A1010",
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: "#EF4444",
  },
  dangerBtnText: { color: "#EF4444", fontSize: 14, fontWeight: "600" },
  dangerNote: { color: "#9BA1A6", fontSize: 12 },
});
