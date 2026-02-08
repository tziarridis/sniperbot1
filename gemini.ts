
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface AuditResult {
  riskScore: number;
  summary: string;
  redFlags: string[];
  recommendation: string;
}

export const auditToken = async (tokenInfo: any): Promise<AuditResult> => {
  try {
    // Fix: Using gemini-3-pro-preview for complex text tasks (advanced reasoning and contract auditing)
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Analyze this Solana token for potential rug-pull risks or malicious code. 
      Token Details: ${JSON.stringify(tokenInfo)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskScore: { type: Type.NUMBER, description: "0 to 100 risk score where 100 is certain rug" },
            summary: { type: Type.STRING, description: "Brief overview of the token safety" },
            redFlags: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of suspicious patterns" },
            recommendation: { type: Type.STRING, description: "Final call: SNIPE, WATCH, or AVOID" }
          },
          required: ["riskScore", "summary", "redFlags", "recommendation"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Gemini returned empty response text");
    }
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Audit failed:", error);
    return {
      riskScore: 50,
      summary: "AI Audit unavailable. Manual verification required.",
      redFlags: ["Connection Error"],
      recommendation: "WATCH"
    };
  }
};
