import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { IHabit } from "../lib/repositories/habits";
type Props = {
  habit: IHabit;
  onDelete: (id: number) => void;
}
const Habit = ({ habit, onDelete }: Props) => {
  console.log('habit: ', habit)
  return (
    <View key={habit?.id} style={styles.card}>
      <Text style={styles.title}>{habit?.name}</Text>
      <Text style={styles.detail}>✨ Cue: {habit?.cue}</Text>
      <Text style={styles.detail}>🔁 Routine: {habit?.routine}</Text>
      <Text style={styles.detail}>🏆 Reward: {habit?.reward}</Text>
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
    elevation: 3, // for Android shadow
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
    color: "#222",
  },
  detail: {
    fontSize: 14,
    color: "#555",
    marginBottom: 4,
  },
});
