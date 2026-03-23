import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { StatusBar } from "react-native";
import ArtisteScreen from "./src/screens/ArtistScreen";
import SongScreen from "./src/screens/SongScreen";
import { RootStackParamList } from "./src/types";

const Stack = createNativeStackNavigator<RootStackParamList>();

const linking = {
  prefixes: ["songboy://"],
  config: {
    screens: {
      ArtisteScreen: "",
      SongScreen: "song",
    },
  },
};

export default function Navigator() {
  return (
    <NavigationContainer linking={linking}>
      <StatusBar />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="ArtisteScreen" component={ArtisteScreen} />
        <Stack.Screen name="SongScreen" component={SongScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
