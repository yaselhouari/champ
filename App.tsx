import { NavigationContainer } from '@react-navigation/native';
import * as React from "react";
import "react-native-gesture-handler";
import HabitsScreen from "./habit/HabitsScreen";
import { createDrawerNavigator } from "@react-navigation/drawer";
import HomeScreen from './home/HomeScreen';
import BackupScreen from './backup/BackupScreen';
const Drawer = createDrawerNavigator();

export default function App() {
 return (
    <NavigationContainer>
      <Drawer.Navigator initialRouteName="Home">
        <Drawer.Screen name="Home" component={HomeScreen} />
        <Drawer.Screen name="Habits" component={HabitsScreen} />
        <Drawer.Screen name="Backup" component={BackupScreen} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
