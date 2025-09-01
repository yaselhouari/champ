// repositories/habits.ts
import { getDb } from "../db";
import { SQL } from "../sql";

export type IHabit = {
  id?: number; // auto-increment PK
  name: string;
  cue: string;
  routine: string;
  reward: string;
  createdAt: number;
  updatedAt: number;
};

export interface HabitsRepo {
  init(): Promise<void>;
  all(): Promise<IHabit[]>;
  add(h: Omit<IHabit, "id" | "createdAt" | "updatedAt">): Promise<void>;
  remove(id: number): Promise<void>;
  clear(): Promise<void>;
}

// -------- SQLite-only adapter --------
async function makeSqliteRepo(): Promise<HabitsRepo> {
  const db = await getDb();

  return {
    async init() {
      // migrations already executed in getDb()
      return;
    },

    async all() {
      try {
        return await db.getAllAsync<IHabit>(SQL.SELECT_ALL_HABITS_SORTED);
      } catch (e) {
        console.error("HabitsRepo.all() failed:", e);
        return [];
      }
    },

    async add(h) {
      const now = Date.now();
      await db.runAsync(SQL.INSERT_HABIT, [
        h.name,
        h.cue,
        h.routine,
        h.reward,
        now,
        now,
      ]);
    },

    async remove(id) {
      await db.runAsync(SQL.DELETE_HABIT_BY_ID, [id]);
    },

    async clear() {
      await db.execAsync(SQL.DROP_HABITS);
      await db.execAsync(SQL.V1_CREATE_HABITS);
    },
  };
}

// Factory: always return SQLite repo
export async function createHabitsRepo(): Promise<HabitsRepo> {
  return makeSqliteRepo();
}
