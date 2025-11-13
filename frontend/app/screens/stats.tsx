import React, { useState } from "react";
import { View, Text, ScrollView, TextInput, TouchableOpacity } from "react-native";
import { Search, TrendingUp, Filter, Star, Flame, BarChart3 } from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "../../constants/theme";

interface Player {
  name: string;
  position: string;
  team: string;
  projected: number;
  lastWeek: number;
  trend: number;
  rank: number;
}

export default function StatsScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPosition, setSelectedPosition] = useState<string>("All");

  const positions = ["All", "QB", "RB", "WR", "TE", "K", "DEF"];

  const players: Player[] = [
    { name: "Josh Allen", position: "QB", team: "BUF", projected: 26.8, lastWeek: 28.4, trend: 8, rank: 1 },
    { name: "Jalen Hurts", position: "QB", team: "PHI", projected: 25.2, lastWeek: 22.6, trend: 5, rank: 2 },
    { name: "Christian McCaffrey", position: "RB", team: "SF", projected: 22.1, lastWeek: 24.6, trend: 12, rank: 1 },
    { name: "Derrick Henry", position: "RB", team: "BAL", projected: 19.5, lastWeek: 18.2, trend: -3, rank: 3 },
    { name: "Tyreek Hill", position: "WR", team: "MIA", projected: 21.4, lastWeek: 22.8, trend: 6, rank: 1 },
    { name: "CeeDee Lamb", position: "WR", team: "DAL", projected: 20.2, lastWeek: 19.3, trend: 4, rank: 2 },
    { name: "Travis Kelce", position: "TE", team: "KC", projected: 15.2, lastWeek: 14.7, trend: 2, rank: 1 },
    { name: "Justin Jefferson", position: "WR", team: "MIN", projected: 19.8, lastWeek: 16.4, trend: -5, rank: 3 },
    { name: "Bijan Robinson", position: "RB", team: "ATL", projected: 18.6, lastWeek: 21.2, trend: 15, rank: 5 },
    { name: "Patrick Mahomes", position: "QB", team: "KC", projected: 24.5, lastWeek: 20.8, trend: -2, rank: 3 },
  ];

  const filteredPlayers = players.filter((player) => {
    const matchesSearch = player.name.toLowerCase().includes(searchQuery.toLowerCase()) || player.team.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPosition = selectedPosition === "All" || player.position === selectedPosition;
    return matchesSearch && matchesPosition;
  });

  const getPositionColor = (position: string) => {
    const colors: { [key: string]: string } = {
      QB: "#8B5CF6",
      RB: "#00FF88",
      WR: "#00B4D8",
      TE: "#FFB800",
      K: "#FF6B6B",
      DEF: "#A78BFA",
    };
    return colors[position] || "#E0E0E0";
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#0B132B" }}>
      {/* Header with Gradient Background */}
      <LinearGradient
        colors={["#1a2645", "#0B132B"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ paddingHorizontal: 24, paddingTop: 48, paddingBottom: 32 }}
      >
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
          <View>
            <Text style={{ color: "#D1D5DB", fontSize: 14, marginBottom: 4 }}>Player Database</Text>
            <Text style={{ color: "#FFFFFF", fontSize: 30, fontWeight: "bold" }}>Stats & Rankings</Text>
          </View>
          <TouchableOpacity>
            <LinearGradient
              colors={["#00FF88", "#00B4D8"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ width: 64, height: 64, borderRadius: 16, alignItems: "center", justifyContent: "center" }}
            >
              <TrendingUp color="#0B132B" size={32} />
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={{ position: "relative" }}>
          <View style={{ position: "absolute", left: 16, top: 18, zIndex: 1 }}>
            <Search color="#9CA3AF" size={20} />
          </View>
          <TextInput
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              borderRadius: 16,
              padding: 16,
              paddingLeft: 48,
              height: 56,
              color: "#FFFFFF",
              fontSize: 16,
              borderWidth: 1,
              borderColor: "rgba(255, 255, 255, 0.2)",
            }}
            placeholder="Search players or teams..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </LinearGradient>

      {/* Position Filters */}
      <View style={{ paddingHorizontal: 24, paddingVertical: 24 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 8 }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Filter color="#9CA3AF" size={20} style={{ marginRight: 8 }} />
            {positions.map((position) => (
              <TouchableOpacity
                key={position}
                onPress={() => setSelectedPosition(position)}
                style={{ marginRight: 8 }}
              >
                {selectedPosition === position ? (
                  <LinearGradient
                    colors={["#00FF88", "#00B4D8"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={{ paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12 }}
                  >
                    <Text style={{ color: "#0B132B", fontSize: 14, fontWeight: "600" }}>{position}</Text>
                  </LinearGradient>
                ) : (
                  <View style={{ paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12, backgroundColor: "#1a2645", borderWidth: 1, borderColor: "#1F2937" }}>
                    <Text style={{ color: "#9CA3AF", fontSize: 14 }}>{position}</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Players List */}
      <View style={{ paddingHorizontal: 24, paddingBottom: 24 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "600" }}>
            {filteredPlayers.length} Player{filteredPlayers.length !== 1 ? "s" : ""}
          </Text>
          <Text style={{ color: "#9CA3AF", fontSize: 14 }}>Week 11 Projections</Text>
        </View>

        <View>
          {filteredPlayers.map((player, index) => (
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
              <View style={{ flexDirection: "row", alignItems: "center", padding: 16 }}>
                {/* Rank Badge */}
                <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: "rgba(0, 255, 136, 0.2)", borderWidth: 1, borderColor: "rgba(0, 255, 136, 0.3)", alignItems: "center", justifyContent: "center", marginRight: 16 }}>
                  <Text style={{ color: "#00FF88", fontSize: 14, fontWeight: "600" }}>#{player.rank}</Text>
                </View>

                {/* Position Badge */}
                <View
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 12,
                    backgroundColor: `${getPositionColor(player.position)}33`,
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: 16,
                  }}
                >
                  <Text style={{ fontSize: 14, fontWeight: "600", color: getPositionColor(player.position) }}>{player.position}</Text>
                </View>

                {/* Player Info */}
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600", marginBottom: 4 }} numberOfLines={1}>
                    {player.name}
                  </Text>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Text style={{ color: "#9CA3AF", fontSize: 14, marginRight: 8 }}>{player.team}</Text>
                    <Text style={{ color: "#6B7280", marginRight: 8 }}>•</Text>
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                      {player.trend > 0 ? (
                        <TrendingUp color="#00FF88" size={12} />
                      ) : (
                        <TrendingUp color="#FF3B30" size={12} style={{ transform: [{ rotate: "180deg" }] }} />
                      )}
                      <Text style={{ fontSize: 12, color: player.trend > 0 ? "#00FF88" : "#FF3B30", marginLeft: 4 }}>{Math.abs(player.trend)}%</Text>
                    </View>
                  </View>
                </View>

                {/* Stats */}
                <View style={{ alignItems: "flex-end" }}>
                  <Text style={{ color: "#FFFFFF", fontSize: 24, fontWeight: "bold" }}>{player.projected.toFixed(1)}</Text>
                  <Text style={{ color: "#9CA3AF", fontSize: 12 }}>proj pts</Text>
                </View>
              </View>

              {/* Recent Performance Bar */}
              <View style={{ paddingHorizontal: 16, paddingBottom: 16 }}>
                <View style={{ flexDirection: "row", alignItems: "center", padding: 12, backgroundColor: "rgba(11, 19, 43, 0.5)", borderRadius: 12 }}>
                  <Star color="#FFB800" size={16} style={{ marginRight: 8 }} />
                  <Text style={{ color: "#9CA3AF", fontSize: 14, flex: 1 }}>Last Week: {player.lastWeek.toFixed(1)} pts</Text>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    {player.lastWeek > player.projected ? (
                      <>
                        <Flame color="#00FF88" size={16} />
                        <Text style={{ color: "#00FF88", fontSize: 14, marginLeft: 4 }}>Hot</Text>
                      </>
                    ) : (
                      <>
                        <BarChart3 color="#9CA3AF" size={16} />
                        <Text style={{ color: "#9CA3AF", fontSize: 14, marginLeft: 4 }}>Avg</Text>
                      </>
                    )}
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
