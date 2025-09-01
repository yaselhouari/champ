import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import Habit, { IHabit } from "./Habit";

const HabitsList = () => {
  const habits: IHabit[] = [
    { id: 1, title: "Wake Up at 7 AM", cue: "Alarm", routine: "Get out of bed", reward: "Fresh start" },
    { id: 2, title: "Exercise 30 mins", cue: "Shoes at the door", routine: "Workout outside", reward: "Shower + energy" },
    { id: 3, title: "Meditate 10 mins", cue: "Cushion ready", routine: "Focus on breath", reward: "Calm mind" },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Daily Habits</Text>
      <FlatList
        data={habits}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <Habit habit={item} />}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

export default HabitsList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
    color: "#333",
    textAlign: "center",
  },
  list: {
    gap: 12, // spacing between habit cards
  },
});
