import { GoogleGenAI } from "@google/genai";

export const generateAIResponse = async (prompt) => {

    const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY
    });

    const response = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL,
        contents: prompt,
        config: {
            systemInstruction:
                "You are a helpful Student Management System AI assistant. Give clear and simple answers. Do not invent database records."
        }
    });

    return response.text;
};