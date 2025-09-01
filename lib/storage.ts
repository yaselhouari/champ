import { Platform } from "react-native";

type Habit = {
  id?: number | string;
  name: string;
  cue: string;
  routine: string;
  reward: string;
  createdAt: number;   // timestamp (Date.now())
  updatedAt: number;   // timestamp (Date.now())
};

export interface HabitStore {
  init(): Promise<void>;
  all(): Promise<Habit[]>;
  add(h: Omit<Habit, "id" | "createdAt" | "updatedAt">): Promise<void>;
  clear(): Promise<void>;
  remove(id: number | string): Promise<void>;
}

export async function createHabitStore(): Promise<HabitStore> {
  if (Platform.OS === "web") {
    const { get, set } = await import("idb-keyval");
    const KEY = "habits";

    return {
      async init() { /* no-op */ },
      async all() {
        return (await get(KEY)) ?? [];
      },
      async add(h) {
        const list = ((await get(KEY)) ?? []) as Habit[];
        const now = Date.now();
        list.push({ ...h, id: crypto.randomUUID(), createdAt: now, updatedAt: now });
        await set(KEY, list);
      },
      async clear() {
        await set(KEY, []);
      },
      async remove(id) {
        const list = ((await get(KEY)) ?? []) as Habit[];
        await set(KEY, list.filter((h) => h.id !== id));
      }
    };
  } else {
    const SQLite = await import("expo-sqlite");
    const db = SQLite.openDatabaseSync("habits.db");

    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS habits(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        cue TEXT,
        routine TEXT,
        reward TEXT,
        createdAt INTEGER,
        updatedAt INTEGER
      );
    `);

    return {
      async init() { /* already initialized */ },
      async all() {
        try {
          return await db.getAllAsync<Habit>(
            `SELECT * FROM habits
            ORDER BY updatedAt DESC, createdAt DESC`
          );
        } catch (error) {
          console.error("Error fetching habits:", error);
          return [];
        }
      },
      async add(h) {
        const now = Date.now();
        await db.runAsync(
          `INSERT INTO habits (name, cue, routine, reward, createdAt, updatedAt) 
           VALUES (?, ?, ?, ?, ?, ?)`,
          [h.name, h.cue, h.routine, h.reward, now, now]
        );
      },
      async clear() {
        await db.execAsync(`DROP TABLE IF EXISTS habits;`);
        await db.execAsync(`
          CREATE TABLE IF NOT EXISTS habits(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            cue TEXT,
            routine TEXT,
            reward TEXT,
            createdAt INTEGER,
            updatedAt INTEGER
          );
        `);
      },
      async remove(id) {
        await db.runAsync("DELETE FROM habits WHERE id = ?", [id]);
      },
    };
  }
}
