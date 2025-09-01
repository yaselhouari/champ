import React, { useEffect } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import Habit, { IHabit } from "./Habit";
import { createHabitStore } from "./storage";
 
const HabitsList =  () => {
  const [habits, setHabits] = React.useState<IHabit[]>([]);
  useEffect(() => {
    const fetchData = async () => {
      const store: any = await createHabitStore();
      await store.init();
      let tempHabits = await store.all();
      setHabits(tempHabits);
      console.log('habits: ', tempHabits);
    };
    fetchData();
  }, []);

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

