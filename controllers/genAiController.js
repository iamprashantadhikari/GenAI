const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const generateResponse = async (req, res) => {
  try {
    const content = req.body?.content?.trim();

    if (!content) {
      return res.status(422).send({
        success: false,
        message: "Please input your prompt.",
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).send({
        success: false,
        message: "GEMINI_API_KEY is missing from your .env file.",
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
      return res.status(200).send({
        success: true,
        prompt: content,
        result: response.text,
        message: "Response generated successfully.",
      });
    }

    return res.status(502).send({
      success: false,
      message: "Gemini did not return a response.",
    });
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return res.status(500).send({
      success: false,
      message: "Error calling Gemini API.",
      error: error.message,
    });
  }
};

module.exports = generateResponse;
