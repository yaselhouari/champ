import React from "react";
import { View, Text } from "react-native";

const HabitsList = () => {
    const habits = [
        {id: 1, title: "Habit 1", cue: "Cue 1", routine: "Routine 1", reward: "Reward 1"},
        {id: 2, title: "Habit 2", cue: "Cue 2", routine: "Routine 2", reward: "Reward 2"},
        {id: 3, title: "Habit 3", cue: "Cue 3", routine: "Routine 3", reward: "Reward 3"},
    ];
    return (
        <View>
            <Text>This is the list of habits to build:</Text>
            {habits.map(habit => (
                <View key={habit.id} style={{marginBottom: 20}}>
                    <Text>{habit.title}</Text>
                    <Text>Cue: {habit.cue}</Text>
                    <Text>Routine: {habit.routine}</Text>
                    <Text>Reward: {habit.reward}</Text>
                </View>
            ))}
            
        </View>
    );
}

export default HabitsList;