import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
console.log("API Key exists:", !!apiKey);

const ai = new GoogleGenAI({
  apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function test() {
  console.log("Calling Gemini API with a simple text prompt...");
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: "Hello, reply with exactly 'SUCCESS'"
    });
    console.log("Gemini API Response:", response.text);
  } catch (err) {
    console.error("Gemini API Error:", err);
  }
}

test();
