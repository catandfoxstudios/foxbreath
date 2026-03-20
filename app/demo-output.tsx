import React, { useMemo } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";

const FOX_LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663456790816/JGVQdVmD3oEmUnJMRGJZ7H/icon_c8cebdd9.png";

export default function DemoOutputScreen() {
  const { input } = useLocalSearchParams<{ input: string }>();

  const insights = useMemo(() => {
    if (!input) return [];

    // Generate mock insights based on input
    const words = input.split(/\s+/).length;
    const chars = input.length;
    const lines = input.split("\n").length;

    return [
      {
        title: "Content Overview",
        icon: "doc.text.fill" as const,
        color: "#E8621A",
        stats: [
          { label: "Words", value: words },
          { label: "Characters", value: chars },
          { label: "Lines", value: lines },
        ],
      },
      {
        title: "Analysis",
        icon: "sparkles" as const,
        color: "#F5A623",
        stats: [
          { label: "Avg Word Length", value: (chars / words).toFixed(1) },
          { label: "Readability", value: "Good" },
          { label: "Sentiment", value: "Neutral" },
        ],
      },
      {
        title: "Recommendations",
        icon: "star.fill" as const,
        color: "#4ADE80",
        items: [
          "Consider breaking into shorter paragraphs",
          "Improve sentence variety",
          "Add more specific examples",
        ],
      },
    ];
  }, [input]);

  const handleBack = () => {
    router.back();
  };

  const handleExport = () => {
    // TODO: Implement export functionality
    alert("Export functionality coming soon");
  };

  return (
    <ScreenContainer containerClassName="bg-background" className="bg-background">
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack}>
            <IconSymbol name="chevron.left" size={24} color="#E8621A" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Insights</Text>
          <TouchableOpacity onPress={handleExport}>
            <IconSymbol name="square.and.arrow.up" size={20} color="#E8621A" />
          </TouchableOpacity>
        </View>

        {/* Fox Mascot */}
        <View style={styles.mascotSection}>
          <Image source={{ uri: FOX_LOGO_URL }} style={styles.mascot} />
          <Text style={styles.mascotText}>Analysis Complete!</Text>
        </View>

        {/* Input Preview */}
        <View style={styles.previewBox}>
          <Text style={styles.previewLabel}>Your Input</Text>
          <Text style={styles.previewText} numberOfLines={3}>
            {input}
          </Text>
        </View>

        {/* Insights Cards */}
        {insights.map((insight, idx) => (
          <View key={idx} style={styles.insightCard}>
            <View style={[styles.insightHeader, { borderLeftColor: insight.color }]}>
              <IconSymbol name={insight.icon} size={20} color={insight.color} />
              <Text style={styles.insightTitle}>{insight.title}</Text>
            </View>

            {insight.stats ? (
              <View style={styles.statsGrid}>
                {insight.stats.map((stat, i) => (
                  <View key={i} style={styles.statItem}>
                    <Text style={styles.statLabel}>{stat.label}</Text>
                    <Text style={[styles.statValue, { color: insight.color }]}>
                      {stat.value}
                    </Text>
                  </View>
                ))}
              </View>
            ) : null}

            {insight.items ? (
              <View style={styles.itemsList}>
                {insight.items.map((item, i) => (
                  <View key={i} style={styles.listItem}>
                    <View style={[styles.bullet, { backgroundColor: insight.color }]} />
                    <Text style={styles.itemText}>{item}</Text>
                  </View>
                ))}
              </View>
            ) : null}
          </View>
        ))}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Powered by FoxBreath AI · Privacy-First Analysis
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
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1A0A00",
  },
  mascotSection: {
    alignItems: "center",
    paddingVertical: 24,
    gap: 8,
  },
  mascot: {
    width: 80,
    height: 80,
    borderRadius: 20,
  },
  mascotText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1A0A00",
  },
  previewBox: {
    marginHorizontal: 20,
    marginBottom: 16,
    backgroundColor: "#F5EDE4",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E8D5C4",
  },
  previewLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#8B6A50",
    marginBottom: 6,
  },
  previewText: {
    fontSize: 13,
    color: "#1A0A00",
    lineHeight: 20,
  },
  insightCard: {
    marginHorizontal: 20,
    marginBottom: 12,
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E8D5C4",
  },
  insightHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderLeftWidth: 4,
    backgroundColor: "#F5EDE4",
  },
  insightTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1A0A00",
  },
  statsGrid: {
    flexDirection: "row",
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  statLabel: {
    fontSize: 11,
    color: "#8B6A50",
    fontWeight: "500",
  },
  statValue: {
    fontSize: 18,
    fontWeight: "800",
  },
  itemsList: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 8,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 6,
  },
  itemText: {
    flex: 1,
    fontSize: 13,
    color: "#1A0A00",
    lineHeight: 20,
  },
  footer: {
    alignItems: "center",
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#E8D5C4",
    marginHorizontal: 20,
  },
  footerText: {
    fontSize: 12,
    color: "#8B6A50",
  },
});
