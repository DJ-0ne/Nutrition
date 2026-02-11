
import { GoogleGenAI } from "@google/genai";
import { FoodLog, AnthropometricData } from '../types';

// Always use named parameter for apiKey and obtain it exclusively from process.env.API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getDietaryInsights = async (logs: FoodLog[], profile: AnthropometricData) => {
  const logSummary = logs.map(l => `${l.foodName} (${l.grams}g)`).join(", ");
  const prompt = `
    Based on the following 24-hour food recall for a Kenyan user:
    User Profile: Age ${profile.age}, ${profile.sex}, Height ${profile.heightCm}cm, Weight ${profile.weightKg}kg.
    Health Conditions: ${profile.conditions.join(", ")} ${profile.conditionsOnly ? `(Other: ${profile.conditionsOnly})` : ''}.
    Logged Foods: ${logSummary}.
    
    Provide a data-driven summary of their dietary patterns. 
    Focus on Kenyan cultural context.
    IMPORTANT: You must tailor your insights based on their health conditions (e.g. if Diabetic, comment on carbs/sugar load; if Hypertensive, comment on sodium).
    Do NOT give medical advice or diagnoses. 
    If macros or certain nutrients (fiber, sodium) seem high or low compared to RDA, mention it as a data observation.
    Keep it professional, clinical, yet encouraging.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are a professional nutrition analyst specializing in East African diets. You provide objective summaries and do not give clinical medical advice.",
      },
    });

    // Use .text property directly (do not call as a method).
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Could not generate insights at this moment.";
  }
};
