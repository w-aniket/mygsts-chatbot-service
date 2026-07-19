import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export function getModelWithPrompt(systemPrompt) {
  return genAI.getGenerativeModel({
    model: process.env.GEMINI_MODEL,
    systemInstruction: systemPrompt,
  });
}