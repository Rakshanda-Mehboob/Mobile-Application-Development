import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import MainTabNavigator from "./frontend/navigation/BottomNavigation"; // ✅ corrected path

/**
 * App root: wraps everything in NavigationContainer
 * This is the single entry point. 
 */
export default function App() {
  return (
    <NavigationContainer>
      <MainTabNavigator />
    </NavigationContainer>
  );
}
