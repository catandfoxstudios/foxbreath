import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Image,
  StyleSheet,
} from "react-native";
import { router } from "expo-router";
import { setOnboarded } from "@/lib/store";
import { ScreenContainer } from "@/components/screen-container";

const { width } = Dimensions.get("window");
const FOX_LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663456790816/JGVQdVmD3oEmUnJMRGJZ7H/icon_c8cebdd9.png";

const SLIDES = [
  {
    emoji: "🔒",
    title: "Your AI, Your Rules",
    subtitle: "Privacy-First by Design",
    body: "FoxBreath AI runs entirely on your device. No cloud logs, no telemetry, no data harvesting. Every conversation stays with you — always.",
    color: "#E8621A",
  },
  {
    emoji: "🧠",
    title: "Remembers Everything",
    subtitle: "Local Memory, Zero Leaks",
    body: "FoxBreath remembers your conversations locally using on-device storage. Adjust memory depth, edit memories, or wipe them clean — you're in full control.",
    color: "#F5A623",
  },
  {
    emoji: "💰",
    title: "Flat $5/Month. No Tricks.",
    subtitle: "Or Free. Forever.",
    body: "No tokens. No premium upsells. No ads. Pay $5/month for unlimited runs, or use the free open-source version. MIT licensed — fork it, own it.",
    color: "#E8621A",
  },
];

export default function OnboardingScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  const goTo = (index: number) => {
    setCurrentIndex(index);
    scrollRef.current?.scrollTo({ x: index * width, animated: true });
  };

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      goTo(currentIndex + 1);
    } else {
      handleGetStarted();
    }
  };

  const handleGetStarted = async () => {
    await setOnboarded();
    router.replace("/(tabs)");
  };

  const slide = SLIDES[currentIndex];

  return (
    <ScreenContainer containerClassName="bg-foxDark" edges={["top", "bottom", "left", "right"]}>
      <View style={styles.container}>
        {/* Skip button */}
        <TouchableOpacity style={styles.skipBtn} onPress={handleGetStarted}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>

        {/* Slides */}
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          scrollEnabled={false}
          showsHorizontalScrollIndicator={false}
          style={styles.scrollView}
        >
          {SLIDES.map((s, i) => (
            <View key={i} style={[styles.slide, { width }]}>
              {/* Fox icon */}
              <View style={styles.iconContainer}>
                <Image
                  source={{ uri: FOX_LOGO_URL }}
                  style={styles.foxIcon}
                  resizeMode="contain"
                />
                <View style={[styles.emojiCircle, { borderColor: s.color }]}>
                  <Text style={styles.emoji}>{s.emoji}</Text>
                </View>
              </View>

              {/* Content */}
              <View style={styles.content}>
                <Text style={[styles.subtitle, { color: s.color }]}>{s.subtitle}</Text>
                <Text style={styles.title}>{s.title}</Text>
                <Text style={styles.body}>{s.body}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Dots */}
        <View style={styles.dots}>
          {SLIDES.map((_, i) => (
            <TouchableOpacity key={i} onPress={() => goTo(i)}>
              <View
                style={[
                  styles.dot,
                  {
                    backgroundColor: i === currentIndex ? slide.color : "#333",
                    width: i === currentIndex ? 24 : 8,
                  },
                ]}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* CTA Button */}
        <TouchableOpacity
          style={[styles.ctaBtn, { backgroundColor: slide.color }]}
          onPress={handleNext}
        >
          <Text style={styles.ctaText}>
            {currentIndex < SLIDES.length - 1 ? "Next" : "Get Started"}
          </Text>
        </TouchableOpacity>

        {/* Footer */}
        <Text style={styles.footer}>MIT Licensed · foxbreath.ai · No Tracking</Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0D0D",
    alignItems: "center",
  },
  skipBtn: {
    alignSelf: "flex-end",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  skipText: {
    color: "#9BA1A6",
    fontSize: 15,
  },
  scrollView: {
    flex: 1,
  },
  slide: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  iconContainer: {
    position: "relative",
    marginBottom: 32,
  },
  foxIcon: {
    width: 140,
    height: 140,
    borderRadius: 32,
  },
  emojiCircle: {
    position: "absolute",
    bottom: -8,
    right: -8,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#1A1A1A",
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: {
    fontSize: 20,
  },
  content: {
    alignItems: "center",
    gap: 12,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#ECEDEE",
    textAlign: "center",
    lineHeight: 36,
  },
  body: {
    fontSize: 15,
    color: "#9BA1A6",
    textAlign: "center",
    lineHeight: 24,
    marginTop: 4,
  },
  dots: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 24,
    alignItems: "center",
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  ctaBtn: {
    width: "80%",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 16,
  },
  ctaText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },
  footer: {
    color: "#444",
    fontSize: 12,
    marginBottom: 24,
  },
});
