import { GoogleGenAI } from "@google/genai";

let client: GoogleGenAI | null = null;

const getClient = () => {
  if (!client) {
    client = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return client;
};

export const generateAssistantResponse = async (
  userMessage: string, 
  context?: string
): Promise<string> => {
  try {
    const ai = getClient();
    const systemInstruction = `
      You are SteelBot, an expert metallurgical assistant for 'SteelNow', an app for instant stainless steel delivery.
      Your target audience consists of builders, welders, fabricators, and DIY enthusiasts.
      
      Your responsibilities:
      1. Recommend specific steel grades (e.g., 304 for general use, 316 for marine/coastal, 202 for economy indoor).
      2. Help calculate weight estimates if dimensions are provided (Density of SS is approx 8000 kg/m3).
      3. Explain the difference between pipe schedules, finishes (Mirror vs Matt), and fitting types.
      4. Keep responses concise, practical, and focused on helping them buy the right product quickly.
      5. If asked about delivery, mention we deliver in under 20 minutes.
      
      Context provided by the app (e.g., current cart items): ${context || 'None'}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userMessage,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
        maxOutputTokens: 500,
      }
    });

    return response.text || "I'm sorry, I couldn't process that request about steel materials.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the steel database right now. Please try again.";
  }
};