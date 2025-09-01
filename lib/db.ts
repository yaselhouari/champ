// lib/db.ts
import * as SQLite from "expo-sqlite";
import { SQL } from "./sql";

let dbSingleton: SQLite.SQLiteDatabase | null = null;

async function applyMigration(db: SQLite.SQLiteDatabase, name: string, sql: string) {
  await db.execAsync("BEGIN");
  try {
    await db.execAsync(sql);
    await db.runAsync(
      `INSERT OR IGNORE INTO _migrations (name, appliedAt) VALUES (?, ?)`,
      [name, Date.now()]
    );
    await db.execAsync("COMMIT");
  } catch (e) {
    await db.execAsync("ROLLBACK");
    throw e;
  }
}

export async function getDb(): Promise<SQLite.SQLiteDatabase> {
  if (dbSingleton) return dbSingleton;

  const db = SQLite.openDatabaseSync("habits.db");
  // Pragmas & migrations
  await db.execAsync(SQL.PRAGMA_FOREIGN_KEYS_ON);
  await db.execAsync(SQL.CREATE_MIGRATIONS);

  // v1 schema
  await applyMigration(db, "v1_create_habits", SQL.V1_CREATE_HABITS);

  dbSingleton = db;
  return db;
}
