import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import { hasOnboarded } from "@/lib/store";

export default function IndexRedirect() {
  const [checked, setChecked] = useState(false);
  const [onboarded, setOnboarded] = useState(false);

  useEffect(() => {
    hasOnboarded().then((done) => {
      setOnboarded(done);
      setChecked(true);
    });
  }, []);

  if (!checked) {
    return (
      <View style={{ flex: 1, backgroundColor: "#0D0D0D", alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator color="#E8621A" size="large" />
      </View>
    );
  }

  if (!onboarded) {
    return <Redirect href="/hero" />;
  }

  return <Redirect href="/(tabs)" />;
}
