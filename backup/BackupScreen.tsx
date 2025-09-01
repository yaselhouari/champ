import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable, Platform, Alert } from "react-native";
import { backupDatabase, backupDatabaseToFile, restoreDatabase } from "../lib/backup";

export default function BackupScreen() {
  const [status, setStatus] = useState<string>("");

  const toast = (msg: string) => {
    if (Platform.OS === "android") {
      // @ts-ignore
      require("react-native").ToastAndroid?.show(msg, 1500);
    } else {
      Alert.alert(msg);
    }
  };

  const run = async (fn: () => Promise<any>, okMsg: string) => {
    try {
      setStatus("Working...");
      const res = await fn();
      setStatus(okMsg + (typeof res === "string" ? `\nSaved to: ${res}` : ""));
      toast(okMsg);
    } catch (e: any) {
      const msg = e?.message ?? "Unknown error";
      setStatus(`Error: ${msg}`);
      Alert.alert("Error", msg);
    }
  };

  const doDownload = async () => {
    const path = await backupDatabaseToFile();
    setStatus(`Backup saved to: ${path}`);
    toast("Backup file saved");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Database Backup</Text>
      <Text style={styles.desc}>
        Backup and restore the entire SQLite database file ({Platform.OS}).
      </Text>

      {Platform.OS === "web" ? (
        <Text style={styles.warn}>
          Full DB backup/restore isn’t supported on web (uses IndexedDB). Use JSON export/import instead.
        </Text>
      ) : (
        <>
          {/* Share sheet */}
          <Pressable style={styles.btn} onPress={() => run(() => backupDatabase(), "Backup created & shared")}>
            <Text style={styles.btnText}>📤 Share Backup</Text>
          </Pressable>

          {/* Save/Download to app storage */}
          <Pressable style={[styles.btn, styles.secondary]} onPress={doDownload}>
            <Text style={styles.btnText}>💾 Save Backup File</Text>
          </Pressable>

          {/* Restore */}
          <Pressable style={[styles.btn, styles.restore]} onPress={() => run(restoreDatabase, "Database restored")}>
            <Text style={styles.btnText}>📥 Restore DB</Text>
          </Pressable>
        </>
      )}

      {!!status && <Text style={styles.status}>{status}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 16 },
  title: { fontSize: 24, fontWeight: "800" },
  desc: { color: "#666" },
  warn: {
    backgroundColor: "#FFF4E5",
    borderColor: "#FFD7A0",
    borderWidth: 1,
    padding: 12,
    borderRadius: 12,
    color: "#8A4B00",
  },
  btn: {
    backgroundColor: "#111",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  secondary: { backgroundColor: "#2d2d2d" },
  restore: { backgroundColor: "#0A7" },
  btnText: { color: "#fff", fontWeight: "700" },
  status: { color: "#333", marginTop: 8 },
});
