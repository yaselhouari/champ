// lib/sql.ts
export const SQL = {
  PRAGMA_FOREIGN_KEYS_ON: `PRAGMA foreign_keys = ON;`,

  CREATE_MIGRATIONS: `
    CREATE TABLE IF NOT EXISTS _migrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL,
      appliedAt INTEGER NOT NULL
    );
  `,

  // v1: habits table
  V1_CREATE_HABITS: `
    CREATE TABLE IF NOT EXISTS habits(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      cue TEXT NOT NULL,
      routine TEXT NOT NULL,
      reward TEXT NOT NULL,
      createdAt INTEGER NOT NULL,
      updatedAt INTEGER NOT NULL
    );
  `,

  // queries
  SELECT_ALL_HABITS_SORTED: `
    SELECT * FROM habits
    ORDER BY updatedAt DESC, createdAt DESC
  `,

  INSERT_HABIT: `
    INSERT INTO habits (name, cue, routine, reward, createdAt, updatedAt)
    VALUES (?, ?, ?, ?, ?, ?)
  `,

  DELETE_HABIT_BY_ID: `DELETE FROM habits WHERE id = ?`,

  DROP_HABITS: `DROP TABLE IF EXISTS habits;`,
};
