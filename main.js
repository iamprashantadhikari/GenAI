const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();
// const express = require("express");

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function generateResponse(content) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: content,
      config: {
        // Gemini 3 models allow controlling 'thinking' depth
        thinking_config: { thinking_level: "low" },
      },
    });

    console.log("Gemini:", response.text);
  } catch (error) {
    console.error("Error calling Gemini API:", error);
  }
}

generateResponse(
  "Explain the concept of 'Event Loop' in Node.js like I'm five.",
);
