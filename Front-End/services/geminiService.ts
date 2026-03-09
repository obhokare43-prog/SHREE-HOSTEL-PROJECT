
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateBlogTopic = async (interest: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Suggest 3 trending blog post titles and short excerpts for a mobile development YouTube channel based on: ${interest}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              excerpt: { type: Type.STRING }
            },
            required: ["title", "excerpt"]
          }
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return [];
  }
};

export const generateProjectDescription = async (projectName: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a professional marketing description (max 200 chars) for a mobile app project named: ${projectName}`,
    });
    return response.text;
  } catch (error) {
    return "Amazing mobile project designed for scale and performance.";
  }
};
