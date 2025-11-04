// backend/server.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config(); // loads .env variables into process.env
const app = express();

app.use(cors()); // allows requests from other origins (Expo app)
app.use(express.json()); // parse JSON bodies

app.get("/", (req, res) => {
    res.send("FantasyEdge API running...");
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
