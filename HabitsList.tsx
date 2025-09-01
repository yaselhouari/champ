import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, Pressable } from "react-native";
import Habit, { IHabit } from "./Habit";
import { createHabitStore } from "./storage";
import HabitAddForm, { HabitAddFormPayload } from "./HabitAddForm";

const HabitsList = () => {
  const [habits, setHabits] = useState<IHabit[]>([]);
  const [store, setStore] = useState<any>(null);
  const [open, setOpen] = useState(false);

  const fetchData = async () => {
    const s = store ?? (await createHabitStore());
    await s.init();
    const temp = await s.all();
    setStore(s);
    setHabits(temp);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = async (data: HabitAddFormPayload) => {
    if (!store) return;
    await store.add(data);
    await fetchData();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Habits</Text>

      <Pressable style={styles.addBtn} onPress={() => setOpen(true)}>
        <Text style={styles.addBtnText}>➕ New Habit</Text>
      </Pressable>

      <FlatList
        data={habits}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <Habit habit={item} />}
        contentContainerStyle={styles.list}
      />

      <HabitAddForm
        visible={open}
        onClose={() => setOpen(false)}
        onSubmit={handleCreate}
      />
    </View>
  );
};

export default HabitsList;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 22, fontWeight: "700", marginBottom: 16, color: "#333", textAlign: "center" },
  list: { gap: 12, marginTop: 16 },
  addBtn: {
    alignSelf: "center",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  addBtnText: { fontWeight: "600" },
});
