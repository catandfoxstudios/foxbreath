import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Switch,
  Image,
  StyleSheet,
} from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import {
  AppSettings,
  DEFAULT_SETTINGS,
  loadSettings,
  saveSettings,
  FoxOutfit,
  FoxVoice,
  FoxModel,
} from "@/lib/store";

const FOX_LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663456790816/JGVQdVmD3oEmUnJMRGJZ7H/icon_c8cebdd9.png";

const OUTFITS: { id: FoxOutfit; label: string; emoji: string; desc: string }[] = [
  { id: "classic", label: "Classic", emoji: "🦊", desc: "The original warm fox look" },
  { id: "tactical", label: "Tactical", emoji: "🪖", desc: "Military-grade privacy mode" },
  { id: "cyber", label: "Cyber", emoji: "🤖", desc: "Neon circuits and digital fur" },
  { id: "cozy", label: "Cozy", emoji: "☕", desc: "Warm sweater, late-night vibes" },
];

const VOICES: { id: FoxVoice; label: string; emoji: string }[] = [
  { id: "natural", label: "Natural", emoji: "🗣️" },
  { id: "deep", label: "Deep", emoji: "🎙️" },
  { id: "soft", label: "Soft", emoji: "🌙" },
  { id: "chipper", label: "Chipper", emoji: "⚡" },
];

const MODELS: { id: FoxModel; label: string; desc: string; speed: string }[] = [
  { id: "llama3-mini", label: "Llama 3 Mini", desc: "Fast & lightweight", speed: "⚡⚡⚡" },
  { id: "llama3", label: "Llama 3", desc: "Balanced performance", speed: "⚡⚡" },
  { id: "mistral", label: "Mistral 7B", desc: "Deep reasoning", speed: "⚡" },
  { id: "phi3", label: "Phi-3 Mini", desc: "Efficient & capable", speed: "⚡⚡⚡" },
];

function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {subtitle && <Text style={styles.sectionSub}>{subtitle}</Text>}
    </View>
  );
}

export default function DashboardScreen() {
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

  return (
    <ScreenContainer containerClassName="bg-foxDark" className="bg-foxDark">
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Dashboard</Text>
          <Text style={styles.headerSub}>Customize your FoxBreath experience</Text>
        </View>

        {/* Fox Preview */}
        <View style={styles.foxPreview}>
          <Image source={{ uri: FOX_LOGO_URL }} style={styles.foxImage} />
          <View style={styles.foxInfo}>
            <Text style={styles.foxName}>FoxBreath AI</Text>
            <Text style={styles.foxOutfitLabel}>
              {OUTFITS.find((o) => o.id === settings.outfit)?.emoji}{" "}
              {OUTFITS.find((o) => o.id === settings.outfit)?.label} Outfit
            </Text>
            <Text style={styles.foxVoiceLabel}>
              {VOICES.find((v) => v.id === settings.voice)?.emoji}{" "}
              {VOICES.find((v) => v.id === settings.voice)?.label} Voice
            </Text>
          </View>
        </View>

        {/* Outfit Selector */}
        <SectionHeader title="Fox Outfit" subtitle="Change how FoxBreath looks" />
        <View style={styles.grid}>
          {OUTFITS.map((outfit) => (
            <TouchableOpacity
              key={outfit.id}
              style={[
                styles.outfitCard,
                settings.outfit === outfit.id && styles.outfitCardActive,
              ]}
              onPress={() => update({ outfit: outfit.id })}
            >
              <Text style={styles.outfitEmoji}>{outfit.emoji}</Text>
              <Text style={styles.outfitLabel}>{outfit.label}</Text>
              <Text style={styles.outfitDesc}>{outfit.desc}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Voice Selector */}
        <SectionHeader title="Voice Style" subtitle="How FoxBreath speaks" />
        <View style={styles.voiceRow}>
          {VOICES.map((voice) => (
            <TouchableOpacity
              key={voice.id}
              style={[
                styles.voiceChip,
                settings.voice === voice.id && styles.voiceChipActive,
              ]}
              onPress={() => update({ voice: voice.id })}
            >
              <Text style={styles.voiceEmoji}>{voice.emoji}</Text>
              <Text
                style={[
                  styles.voiceLabel,
                  settings.voice === voice.id && styles.voiceLabelActive,
                ]}
              >
                {voice.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Model Selector */}
        <SectionHeader title="Local AI Model" subtitle="Runs on your device via Ollama" />
        {MODELS.map((model) => (
          <TouchableOpacity
            key={model.id}
            style={[
              styles.modelRow,
              settings.model === model.id && styles.modelRowActive,
            ]}
            onPress={() => update({ model: model.id })}
          >
            <View style={styles.modelLeft}>
              <IconSymbol name="cpu" size={20} color={settings.model === model.id ? "#F5A623" : "#9BA1A6"} />
              <View>
                <Text style={[styles.modelLabel, settings.model === model.id && styles.modelLabelActive]}>
                  {model.label}
                </Text>
                <Text style={styles.modelDesc}>{model.desc}</Text>
              </View>
            </View>
            <View style={styles.modelRight}>
              <Text style={styles.modelSpeed}>{model.speed}</Text>
              {settings.model === model.id && (
                <IconSymbol name="checkmark.circle.fill" size={20} color="#F5A623" />
              )}
            </View>
          </TouchableOpacity>
        ))}

        {/* Privacy & System Toggles */}
        <SectionHeader title="Privacy & System" />
        {[
          {
            key: "privacyMode" as keyof AppSettings,
            icon: "lock.shield.fill" as const,
            label: "Privacy Mode",
            sub: "Disable all network requests",
            color: "#4ADE80",
          },
          {
            key: "autoClean" as keyof AppSettings,
            icon: "sparkles" as const,
            label: "Auto-Clean Junk Files",
            sub: "Remove temp files on session end",
            color: "#F5A623",
          },
          {
            key: "autoBackup" as keyof AppSettings,
            icon: "externaldrive.fill" as const,
            label: "Auto-Backup Chats",
            sub: "Save JSON backup to local storage",
            color: "#E8621A",
          },
        ].map((item) => (
          <View key={item.key} style={styles.toggleRow}>
            <View style={styles.toggleLeft}>
              <IconSymbol name={item.icon} size={20} color={item.color} />
              <View>
                <Text style={styles.toggleLabel}>{item.label}</Text>
                <Text style={styles.toggleSub}>{item.sub}</Text>
              </View>
            </View>
            <Switch
              value={settings[item.key] as boolean}
              onValueChange={(val) => update({ [item.key]: val })}
              trackColor={{ false: "#2A2A2A", true: item.color + "66" }}
              thumbColor={settings[item.key] ? item.color : "#555"}
            />
          </View>
        ))}

        <View style={{ height: 32 }} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingBottom: 20,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#2A2A2A",
  },
  headerTitle: {
    color: "#ECEDEE",
    fontSize: 24,
    fontWeight: "800",
  },
  headerSub: {
    color: "#9BA1A6",
    fontSize: 13,
    marginTop: 2,
  },
  foxPreview: {
    flexDirection: "row",
    alignItems: "center",
    margin: 16,
    backgroundColor: "#1A1A1A",
    borderRadius: 16,
    padding: 16,
    gap: 16,
    borderWidth: 0.5,
    borderColor: "#E8621A44",
  },
  foxImage: {
    width: 72,
    height: 72,
    borderRadius: 20,
  },
  foxInfo: {
    flex: 1,
    gap: 4,
  },
  foxName: {
    color: "#ECEDEE",
    fontSize: 18,
    fontWeight: "700",
  },
  foxOutfitLabel: {
    color: "#F5A623",
    fontSize: 13,
  },
  foxVoiceLabel: {
    color: "#9BA1A6",
    fontSize: 13,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 10,
  },
  sectionTitle: {
    color: "#ECEDEE",
    fontSize: 16,
    fontWeight: "700",
  },
  sectionSub: {
    color: "#9BA1A6",
    fontSize: 12,
    marginTop: 2,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 12,
    gap: 8,
  },
  outfitCard: {
    width: "47%",
    backgroundColor: "#1A1A1A",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#2A2A2A",
    alignItems: "center",
    gap: 4,
  },
  outfitCardActive: {
    borderColor: "#E8621A",
    backgroundColor: "#1A1A1A",
  },
  outfitEmoji: {
    fontSize: 28,
  },
  outfitLabel: {
    color: "#ECEDEE",
    fontSize: 14,
    fontWeight: "600",
  },
  outfitDesc: {
    color: "#9BA1A6",
    fontSize: 11,
    textAlign: "center",
  },
  voiceRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 8,
  },
  voiceChip: {
    flex: 1,
    backgroundColor: "#1A1A1A",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2A2A2A",
    gap: 4,
  },
  voiceChipActive: {
    borderColor: "#E8621A",
  },
  voiceEmoji: {
    fontSize: 20,
  },
  voiceLabel: {
    color: "#9BA1A6",
    fontSize: 12,
    fontWeight: "600",
  },
  voiceLabelActive: {
    color: "#E8621A",
  },
  modelRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 16,
    marginBottom: 8,
    backgroundColor: "#1A1A1A",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#2A2A2A",
  },
  modelRowActive: {
    borderColor: "#F5A623",
  },
  modelLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  modelLabel: {
    color: "#9BA1A6",
    fontSize: 15,
    fontWeight: "600",
  },
  modelLabelActive: {
    color: "#F5A623",
  },
  modelDesc: {
    color: "#555",
    fontSize: 12,
    marginTop: 2,
  },
  modelRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  modelSpeed: {
    fontSize: 14,
  },
  toggleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 16,
    marginBottom: 8,
    backgroundColor: "#1A1A1A",
    borderRadius: 14,
    padding: 14,
    borderWidth: 0.5,
    borderColor: "#2A2A2A",
  },
  toggleLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  toggleLabel: {
    color: "#ECEDEE",
    fontSize: 15,
    fontWeight: "600",
  },
  toggleSub: {
    color: "#9BA1A6",
    fontSize: 12,
    marginTop: 2,
  },
});
