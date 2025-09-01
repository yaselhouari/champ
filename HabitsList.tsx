import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Alert,
  ScrollView,
} from "react-native";
import Habit, { IHabit } from "./Habit";
import { createHabitStore } from "./storage";

const HabitsList = () => {
  const [habits, setHabits] = useState<IHabit[]>([]);
  const [store, setStore] = useState<any>(null);

  // form state
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [cue, setCue] = useState("");
  const [routine, setRoutine] = useState("");
  const [reward, setReward] = useState("");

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

  const resetForm = () => {
    setName("");
    setCue("");
    setRoutine("");
    setReward("");
  };

  const handleOpenForm = () => {
    resetForm();
    setOpen(true);
  };

  const handleSave = async () => {
    if (!store) return;
    if (!name.trim() || !cue.trim() || !routine.trim() || !reward.trim()) {
      Alert.alert("Missing fields", "Please fill name, cue, routine, and reward.");
      return;
    }
    await store.add({ name: name.trim(), cue: cue.trim(), routine: routine.trim(), reward: reward.trim() });
    setOpen(false);
    resetForm();
    await fetchData();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Habits</Text>

      <Pressable style={styles.addBtn} onPress={handleOpenForm}>
        <Text style={styles.addBtnText}>➕ New Habit</Text>
      </Pressable>

      <FlatList
        data={habits}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <Habit habit={item} />}
        contentContainerStyle={styles.list}
      />

      {/* New Habit Form (Modal) */}
      <Modal visible={open} animationType="slide" onRequestClose={() => setOpen(false)}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          keyboardVerticalOffset={80}
        >
          <ScrollView contentContainerStyle={styles.formWrap} keyboardShouldPersistTaps="handled">
            <Text style={styles.formTitle}>Create Habit</Text>

            <TextInput
              placeholder="Habit name (e.g., 30-min walk)"
              value={name}
              onChangeText={setName}
              style={styles.input}
            />
            <TextInput
              placeholder="Cue (e.g., 7:00 alarm, sound, location...)"
              value={cue}
              onChangeText={setCue}
              style={styles.input}
            />
            <TextInput
              placeholder="Routine (what you'll do)"
              value={routine}
              onChangeText={setRoutine}
              style={styles.input}
            />
            <TextInput
              placeholder="Reward (e.g., 5-min music break)"
              value={reward}
              onChangeText={setReward}
              style={styles.input}
            />

            <View style={styles.row}>
              <Pressable style={[styles.btn, styles.cancel]} onPress={() => setOpen(false)}>
                <Text style={styles.btnText}>Cancel</Text>
              </Pressable>
              <Pressable style={[styles.btn, styles.save]} onPress={handleSave}>
                <Text style={[styles.btnText, styles.saveText]}>Save</Text>
              </Pressable>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </Modal>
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

  formWrap: { padding: 16, gap: 12 },
  formTitle: { fontSize: 20, fontWeight: "700", textAlign: "center", marginBottom: 8 },
  input: {
    borderWidth: 1, borderColor: "#ddd", borderRadius: 12, padding: 12, fontSize: 16,
  },
  row: { flexDirection: "row", gap: 12, marginTop: 8 },
  btn: { flex: 1, paddingVertical: 12, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  cancel: { backgroundColor: "#eee" },
  save: { backgroundColor: "#111" },
  btnText: { fontWeight: "600" },
  saveText: { color: "#fff" },
});
