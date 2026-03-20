import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Animated,
  Dimensions,
} from "react-native";
import { router } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";

const BANNER_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663456790816/JGVQdVmD3oEmUnJMRGJZ7H/FoxBreathbanner_3ea72843.webp";
const { width } = Dimensions.get("window");

export default function HeroScreen() {
  const leftFoxBounce = useRef(new Animated.Value(0)).current;
  const rightFoxBounce = useRef(new Animated.Value(0)).current;
  const rightFoxRotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Left fox bounce animation
    const leftBounce = Animated.loop(
      Animated.sequence([
        Animated.timing(leftFoxBounce, { toValue: -8, duration: 600, useNativeDriver: true }),
        Animated.timing(leftFoxBounce, { toValue: 0, duration: 600, useNativeDriver: true }),
      ])
    );

    // Right fox bounce animation (offset)
    const rightBounce = Animated.loop(
      Animated.sequence([
        Animated.delay(300),
        Animated.timing(rightFoxBounce, { toValue: -8, duration: 600, useNativeDriver: true }),
        Animated.timing(rightFoxBounce, { toValue: 0, duration: 600, useNativeDriver: true }),
      ])
    );

    // Right fox subtle rotation
    const rotation = Animated.loop(
      Animated.sequence([
        Animated.timing(rightFoxRotate, { toValue: 2, duration: 800, useNativeDriver: true }),
        Animated.timing(rightFoxRotate, { toValue: -2, duration: 800, useNativeDriver: true }),
      ])
    );

    leftBounce.start();
    rightBounce.start();
    rotation.start();

    return () => {
      leftBounce.stop();
      rightBounce.stop();
      rotation.stop();
    };
  }, []);

  const handleGetStarted = () => {
    router.push("/demo-login");
  };

  const handleLearnMore = () => {
    // TODO: Link to foxbreath.ai or documentation
  };

  return (
    <ScreenContainer containerClassName="bg-background" className="bg-background">
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Banner with animated foxes */}
        <View style={styles.bannerContainer}>
          <Image
            source={{ uri: BANNER_URL }}
            style={styles.banner}
            resizeMode="cover"
          />
          {/* Animated overlay for additional interactivity */}
          <View style={styles.bannerOverlay} />
        </View>

        {/* CTA Section */}
        <View style={styles.ctaSection}>
          <Text style={styles.ctaTitle}>Privacy-First AI, Your Way</Text>
          <Text style={styles.ctaSubtitle}>
            No tokens. No tracking. No nonsense. Just a warm, intelligent companion that runs entirely on your device.
          </Text>

          <TouchableOpacity style={styles.primaryBtn} onPress={handleGetStarted}>
            <Text style={styles.primaryBtnText}>Get Started</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryBtn} onPress={handleLearnMore}>
            <Text style={styles.secondaryBtnText}>Learn More</Text>
          </TouchableOpacity>
        </View>

        {/* Features */}
        <View style={styles.featuresSection}>
          <FeatureCard
            icon="🔒"
            title="100% Private"
            desc="Your data never leaves your device. No cloud, no logs, no harvesting."
          />
          <FeatureCard
            icon="🧠"
            title="Remembers Everything"
            desc="Local memory system that learns from every conversation."
          />
          <FeatureCard
            icon="💰"
            title="$5/Month or Free"
            desc="Flat pricing. No tokens. No premium upsells. MIT licensed."
          />
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Built by a veteran, for everyone who values privacy.
          </Text>
          <Text style={styles.footerSmall}>
            © 2026 Cat And Fox Studios, LLC · MIT License
          </Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

function FeatureCard({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <View style={styles.featureCard}>
      <Text style={styles.featureIcon}>{icon}</Text>
      <Text style={styles.featureTitle}>{title}</Text>
      <Text style={styles.featureDesc}>{desc}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingBottom: 40,
  },
  bannerContainer: {
    position: "relative",
    width: "100%",
    height: 300,
    marginBottom: 24,
    overflow: "hidden",
  },
  banner: {
    width: "100%",
    height: "100%",
  },
  bannerOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.1)",
  },
  ctaSection: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    alignItems: "center",
    gap: 12,
  },
  ctaTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1A0A00",
    textAlign: "center",
  },
  ctaSubtitle: {
    fontSize: 15,
    color: "#8B6A50",
    textAlign: "center",
    lineHeight: 24,
  },
  primaryBtn: {
    width: "100%",
    backgroundColor: "#E8621A",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 8,
  },
  primaryBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  secondaryBtn: {
    width: "100%",
    backgroundColor: "#F5EDE4",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E8D5C4",
  },
  secondaryBtnText: {
    color: "#E8621A",
    fontSize: 16,
    fontWeight: "700",
  },
  featuresSection: {
    paddingHorizontal: 20,
    gap: 12,
    marginTop: 24,
  },
  featureCard: {
    backgroundColor: "#F5EDE4",
    borderRadius: 12,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: "#E8D5C4",
  },
  featureIcon: {
    fontSize: 28,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1A0A00",
  },
  featureDesc: {
    fontSize: 13,
    color: "#8B6A50",
    lineHeight: 20,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 32,
    alignItems: "center",
    gap: 4,
    borderTopWidth: 1,
    borderTopColor: "#E8D5C4",
    marginHorizontal: 20,
  },
  footerText: {
    fontSize: 13,
    color: "#8B6A50",
    textAlign: "center",
  },
  footerSmall: {
    fontSize: 11,
    color: "#B8A89C",
    textAlign: "center",
  },
});
