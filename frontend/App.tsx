// frontend/App.tsx
import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";

export default function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    // If using Expo on a physical device, use your machine's IP here
    fetch("http://localhost:5001")
      .then((res) => res.text())
      .then(setMessage)
      .catch((err) => {
        console.error("Fetch error:", err);
        setMessage("Failed to fetch from backend.");
      });
  }, []);

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>{message || "Loading FantasyEdge..."}</Text>
    </View>
  );
}
