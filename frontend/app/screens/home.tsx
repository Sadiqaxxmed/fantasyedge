import React from "react";
import { View, Text, ScrollView } from "react-native";
import { TrendingUp, AlertCircle, Trophy, Zap } from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "../../constants/theme";

export default function Home() {
  const insights = [
    {
      type: "warning",
      message: "Your RB depth is weak",
      detail: "Consider trading for a backup RB before Week 12",
      icon: AlertCircle,
      color: "#FF9500",
      iconShape: "circle", // First one is circular
    },
    {
      type: "success",
      message: "WR corps looking strong",
      detail: "Top 3 ranked WR group in your league",
      icon: TrendingUp,
      color: "#00FF88",
      iconShape: "square", // Square icon
    },
    {
      type: "info",
      message: "Favorable matchup this week",
      detail: "68% win probability vs. Alex",
      icon: Zap,
      color: "#00B4D8",
      iconShape: "square", // Square icon
    },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#0B132B" }}>
      {/* Hero Header */}
      <View style={{ paddingHorizontal: 24, paddingTop: 48, paddingBottom: 32 }}>
        {/* Header content */}
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <View>
            <Text style={{ color: "#D1D5DB", marginBottom: 4 }}>Week 11</Text>
            <Text style={{ color: "#FFFFFF", fontSize: 30, fontWeight: "bold" }}>FantasyEdge</Text>
          </View>

          <View style={{ width: 64, height: 64, backgroundColor: "#00FF88", borderRadius: 16, alignItems: "center", justifyContent: "center" }}>
            <Trophy color="#0B132B" size={32} />
          </View>
        </View>

        {/* Matchup Card */}
        <View style={{ backgroundColor: "rgba(255, 255, 255, 0.1)", borderRadius: 24, padding: 24, borderWidth: 1, borderColor: "rgba(255, 255, 255, 0.2)", marginBottom: 32 }}>
          <Text style={{ color: "#D1D5DB", marginBottom: 16 }}>This Week's Matchup</Text>

          <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 24 }}>
            {/* Your Team */}
            <View style={{ flex: 1, alignItems: "center" }}>
              <View style={{ width: 80, height: 80, marginBottom: 12, backgroundColor: "#00FF88", borderRadius: 16, alignItems: "center", justifyContent: "center" }}>
                <Text style={{ fontSize: 24 }}>🏈</Text>
              </View>
              <Text style={{ color: "#FFFFFF", marginBottom: 4 }}>Your Team</Text>
              <Text style={{ color: "#00FF88", fontSize: 30, fontWeight: "bold" }}>124.8</Text>
              <Text style={{ color: "#9CA3AF", fontSize: 14 }}>Projected</Text>
            </View>

            {/* VS */}
            <View style={{ paddingHorizontal: 16, justifyContent: "center" }}>
              <Text style={{ color: "#9CA3AF" }}>VS</Text>
            </View>

            {/* Opponent */}
            <View style={{ flex: 1, alignItems: "center" }}>
              <View style={{ width: 80, height: 80, marginBottom: 12, backgroundColor: "#374151", borderRadius: 16, alignItems: "center", justifyContent: "center" }}>
                <Text style={{ fontSize: 24 }}>⚡</Text>
              </View>
              <Text style={{ color: "#FFFFFF", marginBottom: 4 }}>Alex Johnson</Text>
              <Text style={{ color: "#FFFFFF", fontSize: 30, fontWeight: "bold" }}>112.3</Text>
              <Text style={{ color: "#9CA3AF", fontSize: 14 }}>Projected</Text>
            </View>
          </View>

          <View style={{ backgroundColor: "rgba(0, 255, 136, 0.2)", borderRadius: 16, padding: 12, borderWidth: 1, borderColor: "rgba(0, 255, 136, 0.3)", flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
            <TrendingUp color="#00FF88" size={20} />
            <Text style={{ color: "#00FF88", marginLeft: 8, fontWeight: "600" }}>68% Win Probability</Text>
          </View>
        </View>
      </View>

      {/* AI Insights */}
      <View style={{ paddingHorizontal: 24, paddingBottom: 24 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <Text style={{ color: "#FFFFFF", fontSize: 20, fontWeight: "600" }}>AI Insights</Text>
          <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 12, paddingVertical: 4, backgroundColor: "rgba(0, 255, 136, 0.1)", borderRadius: 9999, borderWidth: 1, borderColor: "rgba(0, 255, 136, 0.2)" }}>
            <Zap color="#00FF88" size={16} />
            <Text style={{ color: "#00FF88", fontSize: 14, marginLeft: 4 }}>Powered by AI</Text>
          </View>
        </View>

        <View>
          {insights.map((insight, index) => (
            <View
              key={index}
              style={{
                backgroundColor: "#1a2645",
                borderRadius: 16,
                padding: 20,
                borderWidth: 1,
                borderColor: "#1F2937",
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: index < insights.length - 1 ? 12 : 0,
              }}
            >
              <View
                style={{
                  width: 48,
                  height: 48,
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  marginRight: 16,
                  borderRadius: insight.iconShape === "circle" ? 24 : 12,
                  backgroundColor: `${insight.color}33`,
                }}
              >
                <insight.icon color={insight.color} size={24} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: "#FFFFFF", marginBottom: 4, fontWeight: "600" }}>{insight.message}</Text>
                <Text style={{ color: "#9CA3AF", fontSize: 14 }}>{insight.detail}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Team Overview */}
      <View style={{ paddingHorizontal: 24, paddingBottom: 24 }}>
        <Text style={{ color: "#FFFFFF", fontSize: 20, fontWeight: "600", marginBottom: 16 }}>Team Overview</Text>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          {/* League Rank Card */}
          <LinearGradient
            colors={["#00FF88", "#00B4D8"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ flex: 1, borderRadius: 16, padding: 20, marginRight: 6 }}
          >
            <Text style={{ color: "#0B132B", marginBottom: 4, opacity: 0.8 }}>League Rank</Text>
            <Text style={{ color: "#0B132B", fontSize: 36, fontWeight: "bold" }}>3rd</Text>
            <Text style={{ color: "#0B132B", fontSize: 14, marginTop: 4, opacity: 0.7 }}>of 12 teams</Text>
          </LinearGradient>

          {/* Record Card */}
          <View style={{ flex: 1, borderRadius: 16, padding: 20, backgroundColor: "#1a2645", borderWidth: 1, borderColor: "#1F2937", marginLeft: 6 }}>
            <Text style={{ color: "#9CA3AF", marginBottom: 4 }}>Record</Text>
            <Text style={{ color: "#FFFFFF", fontSize: 36, fontWeight: "bold" }}>7-3</Text>
            <Text style={{ color: "#9CA3AF", fontSize: 14, marginTop: 4 }}>Win rate: 70%</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
