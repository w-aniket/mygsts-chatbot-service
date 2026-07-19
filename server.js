import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import chatRouters from "./src/routes/chat.routes.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: [
      "http://localhost:5173",           
      "http://localhost:5000",          
      "https://www.mygsts.in",
      "https://mygsts.in",  
      "https://ganesh-backend-wr6q.onrender.com", 
    ],
    credentials: true,
  })
);

app.get("/health", (req, res) => {
  res.json({ status: "chatbot service running" });
});

app.use("/api/chat", chatRouters)

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));