import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import Habit, { IHabit } from "./Habit";
import habits from "./HaibtDummy.json";
const HabitsList = () => {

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
