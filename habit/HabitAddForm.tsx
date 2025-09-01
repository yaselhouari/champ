// ui/HabitAddForm.tsx
import React, { useState } from "react";
import {
  Modal, View, Text, TextInput, StyleSheet, KeyboardAvoidingView,
  Platform, Pressable, ScrollView, Alert
} from "react-native";

export type HabitAddFormPayload = {
  name: string; cue: string; routine: string; reward: string;
};

type Props = {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: HabitAddFormPayload) => Promise<void> | void;
};

export default function HabitAddForm({ visible, onClose, onSubmit }: Props) {
  const [name, setName] = useState("");
  const [cue, setCue] = useState("");
  const [routine, setRoutine] = useState("");
  const [reward, setReward] = useState("");
  const [busy, setBusy] = useState(false);

  const save = async () => {
    if (!name.trim() || !cue.trim() || !routine.trim() || !reward.trim()) {
      Alert.alert("Missing fields", "Please fill name, cue, routine, and reward.");
      return;
    }
    setBusy(true);
    try {
      await onSubmit({ name: name.trim(), cue: cue.trim(), routine: routine.trim(), reward: reward.trim() });
      setName(""); setCue(""); setRoutine(""); setReward("");
      onClose();
    } finally { setBusy(false); }
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView contentContainerStyle={styles.wrap} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Create Habit</Text>
          <TextInput placeholder="Habit name" value={name} onChangeText={setName} style={styles.input} />
          <TextInput placeholder="Cue" value={cue} onChangeText={setCue} style={styles.input} />
          <TextInput placeholder="Routine" value={routine} onChangeText={setRoutine} style={styles.input} />
          <TextInput placeholder="Reward" value={reward} onChangeText={setReward} style={styles.input} />
          <View style={styles.row}>
            <Pressable style={[styles.btn, styles.cancel]} onPress={onClose} disabled={busy}>
              <Text style={styles.btnText}>Cancel</Text>
            </Pressable>
            <Pressable style={[styles.btn, styles.save]} onPress={save} disabled={busy}>
              <Text style={[styles.btnText, styles.saveText]}>{busy ? "Saving..." : "Save"}</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  title: { fontSize: 20, fontWeight: "700", textAlign: "center", marginBottom: 8 },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 12, padding: 12, fontSize: 16 },
  row: { flexDirection: "row", gap: 12, marginTop: 8 },
  btn: { flex: 1, paddingVertical: 12, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  cancel: { backgroundColor: "#eee" },
  save: { backgroundColor: "#111" },
  btnText: { fontWeight: "600" },
  saveText: { color: "#fff" },
});
