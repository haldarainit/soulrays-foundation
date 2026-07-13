import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
console.log("JS Test: API Key exists:", !!apiKey);

const ai = new GoogleGenAI({
  apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function test() {
  console.log("JS Test: Calling Gemini API...");
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: "Hello, reply with exactly 'SUCCESS'"
    });
    console.log("JS Test Gemini Response:", response.text);
  } catch (err) {
    console.error("JS Test Gemini Error:", err);
  }
}

test();
