
import { GoogleGenAI, Type } from "@google/genai";
import { AI_MODELS, PROMPTS } from "../constants";
import { TeamMember, TaskPriority } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // Fixed: Always use direct process.env.API_KEY for initialization as per guidelines
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async extractTasks(text: string, team: TeamMember[]) {
    const teamContext = team.map(t => `${t.name} (${t.role}, skills: ${t.skills.join(', ')})`).join('\n');
    
    const response = await this.ai.models.generateContent({
      model: AI_MODELS.EXTRACTION,
      contents: `
        Team Members available:
        ${teamContext}

        Input text to process:
        "${text}"

        ${PROMPTS.EXTRACTION}
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              priority: { type: Type.STRING },
              suggestedAssignee: { type: Type.STRING },
              estimatedDays: { type: Type.NUMBER },
              riskScore: { type: Type.NUMBER },
              riskReason: { type: Type.STRING }
            },
            required: ["title", "description", "priority", "riskScore"]
          }
        }
      }
    });

    try {
      return JSON.parse(response.text || '[]');
    } catch (e) {
      console.error("Failed to parse Gemini response", e);
      return [];
    }
  }

  async analyzeRisks(tasks: any[]) {
    const response = await this.ai.models.generateContent({
      model: AI_MODELS.LOGIC,
      contents: `Analyze these tasks for timeline conflicts or resource bottlenecks: ${JSON.stringify(tasks)}. Provide a brief summary of risks.`,
    });
    return response.text;
  }
}

export const gemini = new GeminiService();
