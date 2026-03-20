import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Switch,
  Alert,
  Linking,
  StyleSheet,
  Image,
} from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import {
  AppSettings,
  DEFAULT_SETTINGS,
  loadSettings,
  saveSettings,
  clearMessages,
  clearMemories,
} from "@/lib/store";
import AsyncStorage from "@react-native-async-storage/async-storage";

const FOX_LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663456790816/JGVQdVmD3oEmUnJMRGJZ7H/icon_c8cebdd9.png";

function SettingsRow({
  icon,
  label,
  sub,
  iconColor,
  right,
  onPress,
  danger,
}: {
  icon: any;
  label: string;
  sub?: string;
  iconColor: string;
  right?: React.ReactNode;
  onPress?: () => void;
  danger?: boolean;
}) {
  return (
    <TouchableOpacity
      style={styles.row}
      onPress={onPress}
      disabled={!onPress}
    >
      <View style={[styles.rowIcon, { backgroundColor: iconColor + "22" }]}>
        <IconSymbol name={icon} size={18} color={iconColor} />
      </View>
      <View style={styles.rowContent}>
        <Text style={[styles.rowLabel, danger && styles.rowLabelDanger]}>{label}</Text>
        {sub && <Text style={styles.rowSub}>{sub}</Text>}
      </View>
      {right ?? (onPress && <IconSymbol name="chevron.right" size={16} color="#555" />)}
    </TouchableOpacity>
  );
}

function SectionHeader({ title }: { title: string }) {
  return <Text style={styles.sectionHeader}>{title}</Text>;
}

export default function SettingsScreen() {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    loadSettings().then(setSettings);
  }, []);

  const update = useCallback(
    async (patch: Partial<AppSettings>) => {
      const updated = { ...settings, ...patch };
      setSettings(updated);
      await saveSettings(updated);
    },
    [settings]
  );

  const handleResetAll = useCallback(() => {
    Alert.alert(
      "Reset All Data",
      "This will permanently delete all chats, memories, and settings. FoxBreath will return to factory defaults. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset Everything",
          style: "destructive",
          onPress: async () => {
            await clearMessages();
            await clearMemories();
            await AsyncStorage.clear();
            setSettings(DEFAULT_SETTINGS);
            Alert.alert("Reset Complete", "FoxBreath AI has been reset to defaults.");
          },
        },
      ]
    );
  }, []);

  return (
    <ScreenContainer containerClassName="bg-foxDark" className="bg-foxDark">
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Settings</Text>
        </View>

        {/* App Identity */}
        <View style={styles.appCard}>
          <Image source={{ uri: FOX_LOGO_URL }} style={styles.appIcon} />
          <View style={styles.appInfo}>
            <Text style={styles.appName}>FoxBreath AI</Text>
            <Text style={styles.appVersion}>Version 1.0.0 · MIT License</Text>
            <Text style={styles.appTagline}>Privacy-first AI companion</Text>
          </View>
        </View>

        {/* Appearance */}
        <SectionHeader title="APPEARANCE" />
        <View style={styles.group}>
          <SettingsRow
            icon="moon.fill"
            label="Dark Mode"
            sub="Recommended for privacy"
            iconColor="#9B59B6"
            right={
              <Switch
                value={settings.darkMode}
                onValueChange={(val) => update({ darkMode: val })}
                trackColor={{ false: "#2A2A2A", true: "#E8621A66" }}
                thumbColor={settings.darkMode ? "#E8621A" : "#555"}
              />
            }
          />
        </View>

        {/* Privacy */}
        <SectionHeader title="PRIVACY" />
        <View style={styles.group}>
          <SettingsRow
            icon="lock.shield.fill"
            label="Privacy Mode"
            sub="Block all outbound network requests"
            iconColor="#4ADE80"
            right={
              <Switch
                value={settings.privacyMode}
                onValueChange={(val) => update({ privacyMode: val })}
                trackColor={{ false: "#2A2A2A", true: "#4ADE8066" }}
                thumbColor={settings.privacyMode ? "#4ADE80" : "#555"}
              />
            }
          />
        </View>

        {/* About */}
        <SectionHeader title="ABOUT" />
        <View style={styles.group}>
          <SettingsRow
            icon="externaldrive.fill"
            label="foxbreath.ai"
            sub="Visit our website"
            iconColor="#E8621A"
            onPress={() => Linking.openURL("https://foxbreath.ai")}
          />
          <SettingsRow
            icon="doc.text.fill"
            label="MIT License"
            sub="Open-source · Fork it, own it"
            iconColor="#F5A623"
            onPress={() =>
              Linking.openURL("https://github.com/foxbreath-ai/foxbreath/blob/main/LICENSE")
            }
          />
          <SettingsRow
            icon="chevron.left.forwardslash.chevron.right"
            label="Source Code"
            sub="github.com/foxbreath-ai/foxbreath"
            iconColor="#9BA1A6"
            onPress={() => Linking.openURL("https://github.com/foxbreath-ai/foxbreath")}
          />
          <SettingsRow
            icon="star.fill"
            label="Pricing"
            sub="$5/month flat · Free open-source version"
            iconColor="#F5A623"
            onPress={() => Linking.openURL("https://foxbreath.ai/pricing")}
          />
        </View>

        {/* Mission Statement */}
        <View style={styles.missionCard}>
          <Text style={styles.missionTitle}>🦊 The FoxBreath Mission</Text>
          <Text style={styles.missionBody}>
            AI shouldn't cost a fortune or spy on you. FoxBreath was built by a military veteran who believes privacy is a right, not a premium feature. No tokens. No tracking. No ads. Just honest AI at $5 flat — or free forever with the open-source build.
          </Text>
        </View>

        {/* Danger Zone */}
        <SectionHeader title="DANGER ZONE" />
        <View style={styles.group}>
          <SettingsRow
            icon="trash.fill"
            label="Reset All Data"
            sub="Delete all chats, memories, and settings"
            iconColor="#EF4444"
            onPress={handleResetAll}
            danger
          />
        </View>

        {/* Footer */}
        <Text style={styles.footer}>
          FoxBreath AI · MIT License · No tracking · No ads{"\n"}
          Made with ❤️ for the people · foxbreath.ai
        </Text>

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
  appCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    margin: 16,
    backgroundColor: "#1A1A1A",
    borderRadius: 16,
    padding: 16,
    borderWidth: 0.5,
    borderColor: "#E8621A44",
  },
  appIcon: { width: 64, height: 64, borderRadius: 16 },
  appInfo: { flex: 1, gap: 3 },
  appName: { color: "#ECEDEE", fontSize: 18, fontWeight: "800" },
  appVersion: { color: "#F5A623", fontSize: 12 },
  appTagline: { color: "#9BA1A6", fontSize: 13 },
  sectionHeader: {
    color: "#9BA1A6",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 8,
  },
  group: {
    marginHorizontal: 16,
    backgroundColor: "#1A1A1A",
    borderRadius: 14,
    overflow: "hidden",
    borderWidth: 0.5,
    borderColor: "#2A2A2A",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 13,
    gap: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#2A2A2A",
  },
  rowIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  rowContent: { flex: 1 },
  rowLabel: { color: "#ECEDEE", fontSize: 15, fontWeight: "500" },
  rowLabelDanger: { color: "#EF4444" },
  rowSub: { color: "#9BA1A6", fontSize: 12, marginTop: 2 },
  missionCard: {
    marginHorizontal: 16,
    marginTop: 20,
    backgroundColor: "#1A1000",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "#F5A62344",
    gap: 8,
  },
  missionTitle: { color: "#F5A623", fontSize: 15, fontWeight: "700" },
  missionBody: { color: "#9BA1A6", fontSize: 13, lineHeight: 21 },
  footer: {
    color: "#444",
    fontSize: 12,
    textAlign: "center",
    marginTop: 24,
    lineHeight: 20,
  },
});
