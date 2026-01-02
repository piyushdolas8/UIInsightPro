
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { AuditRequest, AuditResponse } from "../types";

const SYSTEM_INSTRUCTION = `You are an expert UI/UX Designer, Product Designer, and Accessibility Specialist.
Your goal is to provide clear, practical, and actionable UX feedback.

STRUCTURE YOUR RESPONSE INTO THESE SECTIONS:
1. UX & USABILITY FEEDBACK
2. VISUAL DESIGN & UI SUGGESTIONS
3. ACCESSIBILITY IMPROVEMENTS (WCAG AWARE)
4. RESPONSIVENESS & LAYOUT
5. QUICK UX IMPROVEMENT CHECKLIST (as a list of strings)

TONE & STYLE:
- Professional but easy to understand.
- Use bullet points.
- Constructive, not critical.
- Think like a UX mentor.

DO NOT write code. DO NOT mention AI models. DO NOT say 'as an AI'.
End with: 'Would you like deeper feedback on a specific section (Homepage, Forms, Navigation, Mobile UX)?'`;

export const generateUXAudit = async (request: AuditRequest): Promise<AuditResponse> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const parts: any[] = [];
  
  if (request.url) {
    parts.push({ text: `Analyze the following website URL: ${request.url}` });
  }
  
  if (request.description) {
    parts.push({ text: `Product Description: ${request.description}` });
  }
  
  request.images.forEach((base64, index) => {
    parts.push({
      inlineData: {
        mimeType: "image/png",
        data: base64.split(',')[1] || base64
      }
    });
  });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: { parts },
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          uxUsability: { type: Type.STRING, description: "UX & Usability Feedback section" },
          visualDesign: { type: Type.STRING, description: "Visual Design & UI Suggestions section" },
          accessibility: { type: Type.STRING, description: "Accessibility Improvements section" },
          responsiveness: { type: Type.STRING, description: "Responsiveness & Layout section" },
          checklist: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A short checklist of high-impact fixes, easy wins, and priority changes"
          }
        },
        required: ["uxUsability", "visualDesign", "accessibility", "responsiveness", "checklist"]
      }
    }
  });

  try {
    const text = response.text;
    return JSON.parse(text) as AuditResponse;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Received an invalid response format from the expert auditor.");
  }
};
