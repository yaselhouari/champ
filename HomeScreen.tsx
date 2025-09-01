import { createDrawerNavigator } from "@react-navigation/drawer";
import * as React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import "react-native-gesture-handler";

const Drawer = createDrawerNavigator();

function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.homeWrap}>
      <Text style={styles.title}>Home</Text>
      <Text style={styles.sub}>Tap the ☰ menu (top-left) to open the drawer.</Text>

      <Pressable style={styles.cta} onPress={() => navigation.navigate("Habits")}>
        <Text style={styles.ctaText}>Go to Habits</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  homeWrap: { flex: 1, alignItems: "center", justifyContent: "center", padding: 16 },
  title: { fontSize: 28, fontWeight: "800", marginBottom: 8 },
  sub: { color: "#666", marginBottom: 16, textAlign: "center" },
  cta: {
    backgroundColor: "#111", paddingVertical: 12, paddingHorizontal: 16, borderRadius: 12,
  },
  ctaText: { color: "#fff", fontWeight: "700" },
});

export default HomeScreen;
