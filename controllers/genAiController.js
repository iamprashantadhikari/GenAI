const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();
// const express = require("express");

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const generateResponse = async (req, res) => {
  try {
    const { content } = req.body;
    if (!content) {
      return res.status(422).send({
        success: false,
        message: "Please input your prompt.",
      });
    }
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: content,
      config: {
        // Gemini 3 models allow controlling 'thinking' depth
        thinking_config: { thinking_level: "low" },
      },
    });

    if (response) {
      res.status(200).send({
        success: true,
        message: "Gemini: " + response.text,
      });
    }
    // console.log("Gemini: ", response.text);
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return res.status(500).send({
      success: false,
      message: "Error: ",
      error,
    });
  }
};

module.exports = generateResponse;
