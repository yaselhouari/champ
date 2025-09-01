import { Platform } from "react-native";

type Habit = {
  id?: number | string;
  name: string;
  cue: string;
  routine: string;
  reward: string;
};

if (Platform.OS === "web") {
  // Web: IndexedDB via idb-keyval
  import("idb-keyval").then(({ get, set }) => {});
}

export interface HabitStore {
  init(): Promise<void>;
  all(): Promise<Habit[]>;
  add(h: Habit): Promise<void>;
  clear(): Promise<void>;
}

export async function createHabitStore(): Promise<HabitStore> {
  if (Platform.OS === "web") {
    const { get, set } = await import("idb-keyval");
    const KEY = "habits";
    return {
      async init() { /* no-op */ },
      async all() { return (await get(KEY)) ?? []; },
      async add(h) {
        const list = ((await get(KEY)) ?? []) as Habit[];
        list.push({ ...h, id: crypto.randomUUID() });
        await set(KEY, list);
      },
      async clear() {
        await set(KEY, []);
      }
    };
  } else {
    const SQLite = await import("expo-sqlite");
    const db = SQLite.openDatabaseSync("habits.db");
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS habits(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT, cue TEXT, routine TEXT, reward TEXT
      );
    `);
    return {
      async init() { /* already initialized */ },
      async all() {
        try {
          return await db.getAllAsync<Habit>("SELECT * FROM habits");
        } catch (error) {
          console.error("Error fetching habits:", error);
          return [];
        }
      },
      async add(h) {
        await db.runAsync(
          "INSERT INTO habits (name, cue, routine, reward) VALUES (?, ?, ?, ?)",
          [h.name, h.cue, h.routine, h.reward]
        );
      },
      async clear() {
        await db.execAsync(`
            DROP TABLE IF EXISTS habits;
        `);

        await db.execAsync(`
            CREATE TABLE IF NOT EXISTS habits (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            cue TEXT,
            routine TEXT,
            reward TEXT
            );
        `);
      }
      
    };
  }
}
