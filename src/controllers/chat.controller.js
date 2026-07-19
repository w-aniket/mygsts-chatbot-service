import { getModelWithPrompt } from "../config/gemini.config.js";
import { systemPrompt } from "../prompts/systemPrompt.js";

export async function handleChat(req, res) {
  try {
    const { message, history = [] } = req.body;

    if (!message || typeof message !== "string" || message.trim() === "") {
      return res.status(400).json({ success: false, message: "Message is required" });
    }

    const model = getModelWithPrompt(systemPrompt);

    const chat = model.startChat({ history });

    const result = await chat.sendMessage(message);
    const responseText = result.response.text();

    res.status(200).json({ success: true, reply: responseText });
  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({ success: false, message: "Something went wrong. Please try again." });
  }
}