// App.tsx
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "./app/screens/home";
import MyTeamScreen from "./app/screens/myteam";
import TradesScreen from "./app/screens/trades";
import StatsScreen from "./app/screens/stats";
import SettingsScreen from "./app/screens/settings";
import { theme } from "./constants/theme";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: { backgroundColor: theme.colors.card, borderTopColor: "#0b0b0b" },
          tabBarActiveTintColor: theme.colors.accent,
          tabBarInactiveTintColor: theme.colors.muted,
          tabBarIcon: ({ color, size }) => {
            let iconName = "ellipse";

            if (route.name === "Home") iconName = "home-outline";
            else if (route.name === "MyTeam") iconName = "people-outline";
            else if (route.name === "Trades") iconName = "swap-horizontal-outline";
            else if (route.name === "Stats") iconName = "stats-chart-outline";
            else if (route.name === "Settings") iconName = "settings-outline";

            return <Ionicons name={iconName as any} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="MyTeam" component={MyTeamScreen} options={{ title: "My Team" }} />
        <Tab.Screen name="Trades" component={TradesScreen} />
        <Tab.Screen name="Stats" component={StatsScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
