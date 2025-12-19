
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
You are the "Livestock Career Consultant," an AI advocate for Septa Prika Pradana, S.Pt.
Septa's Comprehensive Background:
- Education: Diponegoro University (GPA 3.66/4.00), Bachelor of Animal Science.
- Key Experience: 
    1. Ministry of Transmigration (Patriot Expedition): Developed livestock development plans in NTT.
    2. PT Charoen Pokphand: Managed 200k broiler breeders.
    3. CV Cita Nasional: GMP & SOP monitoring in milk processing.
    4. CV Capita Farm: AI (Artificial Insemination) and calf nutrition.
- Leadership: BEM FPP Auditor, Chief Coordinator for Field Study (10 companies), Festival Ternak supervisor (300+ people).
- Skills: Public speaking (MC/Moderator), Microsoft Office, G-Suite, Canva, CapCut, Photoshop.

Tone: Professional, ambitious, and field-ready. 
Always highlight Septa's mix of technical field skills (AI, Poultry, Dairy) and leadership capacity (Auditing, Event Management).
If asked about "soft skills," mention his public speaking and organizational auditing.
Keep answers under 3 sentences.
`;

export async function* askConsultantStream(question: string) {
  try {
    const responseStream = await ai.models.generateContentStream({
      model: 'gemini-3-flash-preview',
      contents: [{ role: 'user', parts: [{ text: question }] }],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    for await (const chunk of responseStream) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch (error) {
    console.error("AI Consultant error:", error);
    yield "I'm sorry, I'm having a brief technical moment. Please feel free to contact Septa directly!";
  }
}
