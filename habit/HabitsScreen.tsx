// screens/HabitsList.tsx
import React, { useEffect, useState, useCallback } from "react";
import { View, Text, StyleSheet, FlatList, Pressable, Alert } from "react-native";
import HabitAddForm, { HabitAddFormPayload } from "./HabitAddForm";
import { createHabitsRepo, HabitsRepo, IHabit } from "../lib/repositories/habits";
import HabitCard from "./Habit";

// If you had a separate Habit card component, import it here; for now render inline

export default function HabitsList() {
  const [repo, setRepo] = useState<HabitsRepo | null>(null);
  const [habits, setHabits] = useState<IHabit[]>([]);
  const [open, setOpen] = useState(false);

  const load = useCallback(async () => {
    const r = repo ?? (await createHabitsRepo());
    await r.init();
    const rows = await r.all();
    setRepo(r);
    setHabits([...rows]); // ensure new array ref
  }, [repo]);

  useEffect(() => { load(); }, [load]);

  const onCreate = async (data: HabitAddFormPayload) => {
    if (!repo) return;
    await repo.add(data);
    await load();
  };

  const onDelete = (id: number | string) => {
    if (!repo) return;
    // Platform-friendly confirmation (web uses confirm)
    if (typeof window !== "undefined" && (window as any).confirm && Platform.OS === "web") {
      if (!(window as any).confirm("Delete this habit?")) return;
      repo.remove(id).then(load);
      return;
    }
    Alert.alert("Delete Habit", "Are you sure you want to delete this habit?", [
      { text: "No", style: "cancel" },
      { text: "Yes", style: "destructive", onPress: async () => { await repo.remove(id); await load(); } },
    ]);
  };
  console.log('habits:', habits);
  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Habits</Text>

      <Pressable style={styles.addBtn} onPress={() => setOpen(true)}>
        <Text style={styles.addBtnText}>➕ New Habit</Text>
      </Pressable>

      <FlatList
        data={habits}
        keyExtractor={(it) => String(it.id)}
        renderItem={({ item }: { item: IHabit }) => <HabitCard item={item} onDelete={onDelete} />}
        contentContainerStyle={styles.list}
      />

      <HabitAddForm visible={open} onClose={() => setOpen(false)} onSubmit={onCreate} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 22, fontWeight: "700", marginBottom: 16, color: "#333", textAlign: "center" },
  addBtn: { alignSelf: "center", paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, borderColor: "#ddd" },
  addBtnText: { fontWeight: "600" },
  list: { gap: 12, marginTop: 16 },

  card: { position: "relative", borderWidth: 1, borderColor: "#ddd", borderRadius: 12, padding: 12, backgroundColor: "#fff" },
  xBtn: { position: "absolute", top: 6, left: 6, backgroundColor: "#FDECEA", borderRadius: 12, paddingHorizontal: 8, paddingVertical: 2, borderWidth: 1, borderColor: "#F5C2C0" },
  xBtnText: { color: "#B00020", fontSize: 14, fontWeight: "bold", lineHeight: 16 },
  name: { fontSize: 16, fontWeight: "700", marginBottom: 4 },
  meta: { color: "#666" },
});
