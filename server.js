import express from "express";
import dotenv from "dotenv";
import chatRouters from "./src/routes/chat.routes.js";

dotenv.config();

const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "chatbot service running" });
});

app.use("/api/chat", chatRouters)

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));