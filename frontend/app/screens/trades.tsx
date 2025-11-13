import React, { useState } from "react";
import { View, Text, ScrollView, TextInput, TouchableOpacity } from "react-native";
import { RefreshCw, TrendingDown, TrendingUp, Sparkles, ArrowRight } from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "../../constants/theme";

export default function TradesScreen() {
  const [youGive, setYouGive] = useState("");
  const [youReceive, setYouReceive] = useState("");

  const suggestedTrades = [
    {
      give: "Derrick Henry",
      receive: ["Amon-Ra St. Brown", "Kenneth Walker"],
      rationale: "Improves roster depth",
      grade: "A-",
    },
    {
      give: "Travis Kelce",
      receive: ["Mark Andrews", "DeVonta Smith"],
      rationale: "Improves roster depth",
      grade: "B+",
    },
    {
      give: "CeeDee Lamb",
      receive: ["Stefon Diggs", "Javonte Williams"],
      rationale: "Improves roster depth",
      grade: "B",
    },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#0B132B" }}>
      {/* Header */}
      <View style={{ paddingHorizontal: 24, paddingTop: 48, paddingBottom: 24 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
          <View>
            <Text style={{ color: "#9CA3AF", fontSize: 14, marginBottom: 4 }}>AI-Powered</Text>
            <Text style={{ color: "#FFFFFF", fontSize: 32, fontWeight: "bold" }}>Trade Analyzer</Text>
          </View>
          <TouchableOpacity>
            <LinearGradient
              colors={["#00FF88", "#00B4D8"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ width: 48, height: 48, borderRadius: 12, alignItems: "center", justifyContent: "center" }}
            >
              <RefreshCw color="#0B132B" size={24} />
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Trade Analyzer Card */}
        <View style={{ backgroundColor: "#1a2645", borderRadius: 16, padding: 20, borderWidth: 1, borderColor: "#1F2937" }}>
          {/* You Give Section */}
          <View style={{ marginBottom: 20 }}>
            <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 8 }}>
              <TrendingDown color="#EF4444" size={20} />
              <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600", marginLeft: 8 }}>You Give</Text>
            </View>
            <TextInput
              style={{
                backgroundColor: "#0B132B",
                borderRadius: 12,
                padding: 16,
                color: "#FFFFFF",
                fontSize: 16,
                borderWidth: 1,
                borderColor: "#1F2937",
              }}
              placeholder="e.g., Christian McCaffrey"
              placeholderTextColor="#6B7280"
              value={youGive}
              onChangeText={setYouGive}
            />
          </View>

          {/* Middle Refresh Button */}
          <View style={{ alignItems: "center", marginVertical: 8 }}>
            <TouchableOpacity>
              <LinearGradient
                colors={["#00FF88", "#00B4D8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{ width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center" }}
              >
                <RefreshCw color="#0B132B" size={24} />
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* You Receive Section */}
          <View style={{ marginBottom: 20 }}>
            <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 8 }}>
              <TrendingUp color="#00FF88" size={20} />
              <Text style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "600", marginLeft: 8 }}>You Receive</Text>
            </View>
            <TextInput
              style={{
                backgroundColor: "#0B132B",
                borderRadius: 12,
                padding: 16,
                color: "#FFFFFF",
                fontSize: 16,
                borderWidth: 1,
                borderColor: "#1F2937",
              }}
              placeholder="e.g., Tyreek Hill + Travis Etienne"
              placeholderTextColor="#6B7280"
              value={youReceive}
              onChangeText={setYouReceive}
            />
          </View>

          {/* Analyze Trade Button */}
          <TouchableOpacity>
            <LinearGradient
              colors={["#00FF88", "#00B4D8"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{ borderRadius: 12, padding: 16, flexDirection: "row", alignItems: "center", justifyContent: "center" }}
            >
              <Sparkles color="#0B132B" size={20} />
              <Text style={{ color: "#0B132B", fontSize: 16, fontWeight: "600", marginLeft: 8 }}>Analyze Trade</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>

      {/* Suggested Trades Section */}
      <View style={{ paddingHorizontal: 24, paddingBottom: 24 }}>
        <Text style={{ color: "#FFFFFF", fontSize: 20, fontWeight: "600", marginBottom: 16 }}>Suggested Trades</Text>

        {suggestedTrades.map((trade, index) => (
          <View
            key={index}
            style={{
              backgroundColor: "#1a2645",
              borderRadius: 16,
              padding: 16,
              marginBottom: 12,
              borderWidth: 1,
              borderColor: "#1F2937",
            }}
          >
            {/* Trade Details */}
            <View style={{ flexDirection: "row", alignItems: "flex-start", marginBottom: 8 }}>
              <View style={{ marginRight: 12 }}>
                {trade.give.split(" ").map((namePart, nameIndex) => (
                  <Text key={nameIndex} style={{ color: "#FFFFFF", fontSize: 18 }}>
                    {namePart}
                  </Text>
                ))}
              </View>
              <ArrowRight color="#9CA3AF" size={18} style={{ marginRight: 12, marginTop: 2 }} />
              <View style={{ flex: 1 }}>
                {trade.receive.map((player, playerIndex) => (
                  <Text key={playerIndex} style={{ color: "#FFFFFF", fontSize: 18 }}>
                    {player}
                    {playerIndex < trade.receive.length - 1 ? " +" : ""}
                  </Text>
                ))}
              </View>
              <View style={{ width: 48, height: 48, borderRadius: 12, backgroundColor: "rgba(0, 255, 136, 0.2)", alignItems: "center", justifyContent: "center", marginLeft: 16 }}>
                <Text style={{ color: "#00FF88", fontSize: 18, fontWeight: "normal" }}>{trade.grade}</Text>
              </View>
            </View>

            {/* Trade Rationale */}
            <Text style={{ color: "#9CA3AF", fontSize: 14 }}>{trade.rationale}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
