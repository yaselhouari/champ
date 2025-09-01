import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import * as DocumentPicker from "expo-document-picker";
import { DevSettings, Platform } from "react-native";

const DB_NAME = "habits.db";
const SQLITE_DIR = FileSystem.documentDirectory + "SQLite/";
const DB_PATH = SQLITE_DIR + DB_NAME;
const BACKUP_DIR = FileSystem.documentDirectory + "backups/";

async function ensureDir(uri: string) {
  const info = await FileSystem.getInfoAsync(uri);
  if (!info.exists) {
    await FileSystem.makeDirectoryAsync(uri, { intermediates: true });
  }
}

/** Create a timestamped backup file in app sandbox, return its path (no share sheet) */
export async function backupDatabaseToFile(): Promise<string> {
  if (Platform.OS === "web") {
    throw new Error("Full DB backup is not supported on web (uses IndexedDB).");
  }
  await ensureDir(SQLITE_DIR);
  const dbInfo = await FileSystem.getInfoAsync(DB_PATH);
  if (!dbInfo.exists) throw new Error("Database file not found yet. Open the app once to create it.");

  await ensureDir(BACKUP_DIR);
  const ts = new Date().toISOString().replace(/[:.]/g, "-");
  const backupPath = `${BACKUP_DIR}${DB_NAME}.${ts}.db`;

  await FileSystem.copyAsync({ from: DB_PATH, to: backupPath });
  return backupPath;
}

/** Export the entire DB and open the share sheet */
export async function backupDatabase(options = { share: true }) {
  const backupPath = await backupDatabaseToFile();
  if (options.share && (await Sharing.isAvailableAsync()) && Platform.OS !== "web") {
    await Sharing.shareAsync(backupPath, { mimeType: "application/octet-stream" });
  }
  return backupPath;
}

/** Replace on-device DB with a picked backup, then reload app */
export async function restoreDatabase() {
  if (Platform.OS === "web") {
    throw new Error("Full DB restore is not supported on web (uses IndexedDB).");
  }

  const result = await DocumentPicker.getDocumentAsync({
    type: ["application/octet-stream", "application/x-sqlite3", "*/*"],
    multiple: false,
    copyToCacheDirectory: true,
  });
  if (result.canceled) return { restored: false };

  const src = result.assets?.[0]?.uri;
  if (!src) return { restored: false };

  await ensureDir(SQLITE_DIR);

  const existing = await FileSystem.getInfoAsync(DB_PATH);
  if (existing.exists) await FileSystem.deleteAsync(DB_PATH, { idempotent: true });

  await FileSystem.copyAsync({ from: src, to: DB_PATH });

  if (__DEV__) DevSettings.reload();
  return { restored: true };
}
