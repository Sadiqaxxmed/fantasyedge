import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { TrendingUp, TrendingDown, Shield, Target } from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "../../constants/theme";

export default function MyTeamScreen() {
  const players = [
    {
      name: "Josh Allen",
      position: "QB",
      team: "BUF",
      lastPoints: 28.4,
      projectedPoints: 26.8,
      status: "strong", // green
      trend: "up",
    },
    {
      name: "Christian McCaffrey",
      position: "RB",
      team: "SF",
      lastPoints: 24.6,
      projectedPoints: 22.1,
      status: "strong", // green
      trend: "up",
    },
    {
      name: "Derrick Henry",
      position: "RB",
      team: "BAL",
      lastPoints: 18.2,
      projectedPoints: 19.5,
      status: "moderate", // orange
      trend: "down",
    },
    {
      name: "Tyreek Hill",
      position: "WR",
      team: "MIA",
      lastPoints: 22.8,
      projectedPoints: 21.4,
      status: "strong", // green
      trend: "up",
    },
    {
      name: "CeeDee Lamb",
      position: "WR",
      team: "DAL",
      lastPoints: 19.3,
      projectedPoints: 20.2,
      status: "strong", // green
      trend: "up",
    },
    {
      name: "Travis Kelce",
      position: "TE",
      team: "KC",
      lastPoints: 14.7,
      projectedPoints: 15.2,
      status: "moderate", // yellow/orange
      trend: "up",
    },
    {
      name: "Amon-Ra St. Brown",
      position: "WR",
      team: "DET",
      lastPoints: 16.8,
      projectedPoints: 17.5,
      status: "strong", // green
      trend: "up",
    },
    {
      name: "James Cook",
      position: "RB",
      team: "BUF",
      lastPoints: 12.4,
      projectedPoints: 11.8,
      status: "weak", // red
      trend: "down",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "strong":
        return "#00FF88";
      case "moderate":
        return "#FF9500";
      case "weak":
        return "#EF4444";
      default:
        return "#9CA3AF";
    }
  };

  const strongCount = players.filter((p) => p.status === "strong").length;
  const moderateCount = players.filter((p) => p.status === "moderate").length;
  const weakCount = players.filter((p) => p.status === "weak").length;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#0B132B" }}>
      {/* Header */}
      <View style={{ paddingHorizontal: 24, paddingTop: 48, paddingBottom: 24 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
          <View>
            <Text style={{ color: "#9CA3AF", fontSize: 14, marginBottom: 4 }}>Your Roster</Text>
            <Text style={{ color: "#FFFFFF", fontSize: 32, fontWeight: "bold" }}>My Team</Text>
          </View>
          <TouchableOpacity>
            <LinearGradient
              colors={["#00FF88", "#00B4D8"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ width: 48, height: 48, borderRadius: 12, alignItems: "center", justifyContent: "center" }}
            >
              <Shield color="#0B132B" size={24} />
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Projected Points Card */}
        <View style={{ backgroundColor: "#1a2645", borderRadius: 16, padding: 20, borderWidth: 1, borderColor: "#1F2937", marginBottom: 24 }}>
          <Text style={{ color: "#9CA3AF", fontSize: 14, marginBottom: 12 }}>Projected Points</Text>
          <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 16 }}>
            <Text style={{ color: "#FFFFFF", fontSize: 48, fontWeight: "bold", marginRight: 8 }}>154.5</Text>
            <TrendingUp color="#00FF88" size={24} />
          </View>
          <View style={{ flexDirection: "row", justifyContent: "space-around", paddingTop: 16, borderTopWidth: 1, borderTopColor: "#1F2937" }}>
            <View style={{ alignItems: "center" }}>
              <Text style={{ color: "#9CA3AF", fontSize: 12, marginBottom: 4 }}>Strong</Text>
              <Text style={{ color: "#00FF88", fontSize: 20, fontWeight: "bold" }}>{strongCount}</Text>
            </View>
            <View style={{ alignItems: "center" }}>
              <Text style={{ color: "#9CA3AF", fontSize: 12, marginBottom: 4 }}>Moderate</Text>
              <Text style={{ color: "#FF9500", fontSize: 20, fontWeight: "bold" }}>{moderateCount}</Text>
            </View>
            <View style={{ alignItems: "center" }}>
              <Text style={{ color: "#9CA3AF", fontSize: 12, marginBottom: 4 }}>Weak</Text>
              <Text style={{ color: "#EF4444", fontSize: 20, fontWeight: "bold" }}>{weakCount}</Text>
            </View>
          </View>
        </View>

        {/* Starting Lineup Section */}
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <Text style={{ color: "#FFFFFF", fontSize: 20, fontWeight: "600" }}>Starting Lineup</Text>
          <TouchableOpacity>
            <View style={{ flexDirection: "row", alignItems: "center", backgroundColor: "#00FF88", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 9999 }}>
              <Target color="#0B132B" size={16} />
              <Text style={{ color: "#0B132B", fontSize: 14, fontWeight: "600", marginLeft: 6 }}>Optimal</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Player List */}
      <View style={{ paddingHorizontal: 24, paddingBottom: 24 }}>
        {players.map((player, index) => {
          const statusColor = getStatusColor(player.status);
          return (
            <View
              key={index}
              style={{
                backgroundColor: "#1a2645",
                borderRadius: 16,
                marginBottom: 12,
                borderWidth: 1,
                borderColor: "#1F2937",
                overflow: "hidden",
              }}
            >
              <View style={{ flexDirection: "row" }}>
                {/* Vertical Status Bar */}
                <View style={{ width: 4, backgroundColor: statusColor }} />

                {/* Player Content */}
                <View style={{ flex: 1, flexDirection: "row", padding: 16, alignItems: "center" }}>
                  {/* Position Badge */}
                  <View style={{ width: 40, height: 40, backgroundColor: statusColor, borderRadius: 8, alignItems: "center", justifyContent: "center", marginRight: 12 }}>
                    <Text style={{ color: "#0B132B", fontSize: 12, fontWeight: "bold" }}>{player.position}</Text>
                  </View>

                  {/* Player Info */}
                  <View style={{ flex: 1 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 4 }}>
                      <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600", marginRight: 6 }} numberOfLines={1}>
                        {player.name}
                      </Text>
                      {player.trend === "up" ? (
                        <TrendingUp color="#00FF88" size={16} />
                      ) : (
                        <TrendingDown color="#EF4444" size={16} />
                      )}
                    </View>
                    <Text style={{ color: "#9CA3AF", fontSize: 12 }}>
                      {player.team} • Last: {player.lastPoints} pts
                    </Text>
                  </View>

                  {/* Projected Points */}
                  <View style={{ alignItems: "flex-end" }}>
                    <Text style={{ color: "#FFFFFF", fontSize: 20, fontWeight: "bold" }}>{player.projectedPoints}</Text>
                    <Text style={{ color: "#9CA3AF", fontSize: 12 }}>proj</Text>
                  </View>
                </View>
              </View>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}
