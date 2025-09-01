import React from "react";
import { View, Text, StyleSheet, Pressable, Alert } from "react-native";
import { IHabit } from "../lib/repositories/habits";

type Props = {
  habit: IHabit;
  onDelete: (id: number) => void;
};

const Habit = ({ habit, onDelete }: Props) => {
  return (
    <View style={styles.card}>
      {/* Top-right red X */}
      <Pressable
        style={styles.deleteBtn}
        onPress={() => onDelete(habit.id!)}
        hitSlop={14}                // bigger touch target
      >
        <Text style={styles.deleteText}>✕</Text>
      </Pressable>

      <Text style={styles.title}>{habit.name}</Text>
      <Text style={styles.detail}>✨ Cue: {habit.cue}</Text>
      <Text style={styles.detail}>🔁 Routine: {habit.routine}</Text>
      <Text style={styles.detail}>🏆 Reward: {habit.reward}</Text>
    </View>
  );
};

export default Habit;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,               // Android shadow
    position: "relative",
    overflow: "visible",        // make sure absolute children can receive touches
  },
  deleteBtn: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "#FDECEA",
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: "#F5C2C0",
    zIndex: 10,                 // keep above other content
    elevation: 4,               // Android stacking
  },
  deleteText: {
    color: "#B00020",
    fontSize: 14,
    fontWeight: "bold",
    lineHeight: 16,
  },
  title: { fontSize: 18, fontWeight: "700", marginBottom: 8, color: "#222" },
  detail: { fontSize: 14, color: "#555", marginBottom: 4 },
});
