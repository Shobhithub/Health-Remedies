
import { GoogleGenAI } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const askRemedyAssistant = async (query: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The user is asking about a home remedy for: ${query}. 
    Provide a professional, safe, and natural response. 
    Format the response clearly with sections: 
    - Description of the condition
    - 2-3 specific home remedies with instructions
    - A clear medical disclaimer at the end stating "I am an AI, not a doctor. Consult a professional for serious symptoms."`,
  });

  return response.text || "I'm sorry, I couldn't find a remedy for that right now.";
};
