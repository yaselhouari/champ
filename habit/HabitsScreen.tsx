import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Alert
} from "react-native";
import HabitCard, { IHabit } from "./HabitCard";
import { createHabitStore } from "../lib/storage";
import HabitAddForm, { HabitAddFormPayload } from "./HabitAddForm";

const HabitsScreen = () => {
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCreate = async (data: HabitAddFormPayload) => {
    if (!store) return;
    await store.add(data);
    await fetchData();
  };

  const handleDelete = (id: string | number) => {
    //if (!store) return;
    Alert.alert(
        "Delete Habit",
        "Are you sure you want to delete this habit?",
        [
        {
            text: "No",
            style: "cancel", // just closes the alert
        },
        {
            text: "Yes",
            style: "destructive",
            onPress: async () => {
            await store.remove(id);
            await fetchData();
            },
        },
        ]
    );
  };

  const renderItem = ({ item }: { item: IHabit }) => (
    <View style={styles.habitCard}>
      <Pressable
        style={styles.deleteBtn}
        onPress={() => handleDelete(item.id)}
        hitSlop={10}
      >
        <Text style={styles.deleteBtnText}>✕</Text>
      </Pressable>

      {/* Your existing habit card content */}
      <HabitCard habit={item} />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Habits</Text>

      <Pressable style={styles.addBtn} onPress={() => setOpen(true)}>
        <Text style={styles.addBtnText}>➕ New Habit</Text>
      </Pressable>

      <FlatList
        data={habits}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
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

export default HabitsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
    color: "#333",
    textAlign: "center",
  },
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

  // Card wrapper to position the red X
  habitCard: {
    position: "relative",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    backgroundColor: "#fff",
    padding: 12,
    overflow: "hidden",
  },

  // Top-left red X delete button
  deleteBtn: {
    position: "absolute",
    top: 6,
    left: 6,
    backgroundColor: "#FDECEA",
    borderRadius: 24,
    paddingHorizontal: 8,
    paddingVertical: 6,
    zIndex: 1,
    borderWidth: 1,
    borderColor: "#F5C2C0",
  },
  deleteBtnText: {
    color: "#B00020",
    fontSize: 14,
    fontWeight: "bold",
    lineHeight: 16,
  },
});
