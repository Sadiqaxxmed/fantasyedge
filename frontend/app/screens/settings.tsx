import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Switch } from "react-native";
import { User, Moon, Bell, Shield, HelpCircle, LogOut, ChevronRight, Zap } from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "../../constants/theme";

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(true);

  const settingsSections = [
    {
      title: "Account",
      items: [
        { icon: User, label: "Profile Settings", value: null },
        { icon: Bell, label: "Notifications", value: null },
        { icon: Shield, label: "Privacy & Security", value: null },
      ],
    },
    {
      title: "Preferences",
      items: [
        { icon: Moon, label: "Dark Mode", value: "toggle" },
        { icon: Zap, label: "AI Insights Frequency", value: "Daily" },
      ],
    },
    {
      title: "Support",
      items: [
        { icon: HelpCircle, label: "Help Center", value: null },
        { icon: LogOut, label: "Sign Out", value: null, danger: true },
      ],
    },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#0B132B" }}>
      {/* Header with Gradient Background */}
      <LinearGradient
        colors={["#1a2645", "#0B132B"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ paddingHorizontal: 24, paddingTop: 48, paddingBottom: 32 }}
      >
        <Text style={{ color: "#FFFFFF", fontSize: 30, fontWeight: "bold", marginBottom: 32 }}>Settings</Text>

        {/* Profile Card */}
        <View style={{ backgroundColor: "rgba(255, 255, 255, 0.1)", borderRadius: 24, padding: 24, borderWidth: 1, borderColor: "rgba(255, 255, 255, 0.2)" }}>
          <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 24 }}>
            <LinearGradient
              colors={["#00FF88", "#00B4D8"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ width: 64, height: 64, borderRadius: 16, alignItems: "center", justifyContent: "center", marginRight: 16 }}
            >
              <User color="#0B132B" size={32} />
            </LinearGradient>
            <View>
              <Text style={{ color: "#FFFFFF", fontSize: 20, fontWeight: "600", marginBottom: 4 }}>Jordan Smith</Text>
              <Text style={{ color: "#D1D5DB", fontSize: 14 }}>jordan.smith@example.com</Text>
            </View>
          </View>

          <View style={{ borderTopWidth: 1, borderTopColor: "rgba(255, 255, 255, 0.1)", paddingTop: 24, flexDirection: "row", justifyContent: "space-around" }}>
            <View style={{ alignItems: "center" }}>
              <Text style={{ color: "#00FF88", fontSize: 24, fontWeight: "bold", marginBottom: 4 }}>7-3</Text>
              <Text style={{ color: "#9CA3AF", fontSize: 14 }}>Record</Text>
            </View>
            <View style={{ alignItems: "center" }}>
              <Text style={{ color: "#00FF88", fontSize: 24, fontWeight: "bold", marginBottom: 4 }}>3rd</Text>
              <Text style={{ color: "#9CA3AF", fontSize: 14 }}>Rank</Text>
            </View>
            <View style={{ alignItems: "center" }}>
              <Text style={{ color: "#00FF88", fontSize: 24, fontWeight: "bold", marginBottom: 4 }}>124</Text>
              <Text style={{ color: "#9CA3AF", fontSize: 14 }}>Avg Pts</Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* Settings Sections */}
      <View style={{ paddingHorizontal: 24, paddingVertical: 24 }}>
        {settingsSections.map((section, sectionIndex) => (
          <View key={section.title} style={{ marginBottom: 24 }}>
            <Text style={{ color: "#9CA3AF", fontSize: 14, marginBottom: 12, paddingHorizontal: 8 }}>{section.title}</Text>

            <View style={{ backgroundColor: "#1a2645", borderRadius: 16, borderWidth: 1, borderColor: "#1F2937", overflow: "hidden" }}>
              {section.items.map((item, itemIndex) => {
                const Icon = item.icon;
                return (
                  <TouchableOpacity
                    key={item.label}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: 16,
                      borderBottomWidth: itemIndex !== section.items.length - 1 ? 1 : 0,
                      borderBottomColor: "#1F2937",
                    }}
                  >
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                      <View
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 12,
                          backgroundColor: item.danger ? "rgba(239, 68, 68, 0.2)" : "rgba(11, 19, 43, 0.5)",
                          alignItems: "center",
                          justifyContent: "center",
                          marginRight: 16,
                        }}
                      >
                        <Icon color={item.danger ? "#EF4444" : "#9CA3AF"} size={20} />
                      </View>
                      <Text style={{ color: item.danger ? "#EF4444" : "#FFFFFF", fontSize: 16 }}>{item.label}</Text>
                    </View>

                    {item.value === "toggle" && (
                      <Switch
                        value={darkMode}
                        onValueChange={setDarkMode}
                        trackColor={{ false: "#374151", true: "#00FF88" }}
                        thumbColor="#FFFFFF"
                      />
                    )}
                    {item.value && item.value !== "toggle" && (
                      <View style={{ flexDirection: "row", alignItems: "center" }}>
                        <Text style={{ color: "#9CA3AF", fontSize: 14, marginRight: 8 }}>{item.value}</Text>
                        <ChevronRight color="#9CA3AF" size={20} />
                      </View>
                    )}
                    {!item.value && <ChevronRight color="#9CA3AF" size={20} />}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        ))}

        {/* App Info */}
        <View style={{ alignItems: "center", paddingVertical: 24 }}>
          <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 8 }}>
            <LinearGradient
              colors={["#00FF88", "#00B4D8"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ width: 32, height: 32, borderRadius: 8, alignItems: "center", justifyContent: "center", marginRight: 8 }}
            >
              <Zap color="#0B132B" size={20} />
            </LinearGradient>
            <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600" }}>FantasyEdge</Text>
          </View>
          <Text style={{ color: "#9CA3AF", fontSize: 14, marginBottom: 8 }}>Version 1.0.0</Text>
          <Text style={{ color: "#6B7280", fontSize: 12 }}>© 2025 FantasyEdge. All rights reserved.</Text>
        </View>
      </View>
    </ScrollView>
  );
}
