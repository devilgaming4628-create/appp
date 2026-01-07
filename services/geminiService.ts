
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { SkillLevel, RoadmapTask, ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateRoadmap(skillName: string, level: SkillLevel, score: number, userContext?: string): Promise<RoadmapTask[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `You are a career coach. Create a hyper-personalized learning roadmap for a ${level} level student in ${skillName} who scored ${score}/100. 
      The roadmap MUST include exactly 6 steps. 
      For each step, provide a valid URL from one of these platforms: YouTube, freeCodeCamp, W3Schools, GeeksforGeeks, or Medium.
      
      User Personal Context: ${userContext || 'No additional background provided.'}
      
      If the user already has projects or experience mentioned in context, make the roadmap tasks more advanced and professional. If they are just starting, focus on fundamentals.

      Structure:
      - 2 'Topic' tasks for theory.
      - 1 'Resource' task for deep dive.
      - 2 'Task' steps for hands-on practice.
      - 1 'Project' task (Major/Mini depending on level).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              type: { type: Type.STRING, enum: ["Topic", "Resource", "Task", "Project"] },
              status: { type: Type.STRING, enum: ["pending"] },
              url: { type: Type.STRING }
            },
            required: ["id", "title", "description", "type", "status", "url"]
          }
        }
      }
    });

    const text = response.text;
    return JSON.parse(text || "[]");
  } catch (error) {
    console.error("Roadmap generation failed:", error);
    return [];
  }
}

export async function evaluateProject(skillName: string, content: string): Promise<number> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Act as a senior technical lead. Evaluate the following project content/link for relevance to ${skillName}. 
      Provide a rigorous score from 0 to 100 based on technical complexity, industry-standard structure, and functional relevance. 
      Return ONLY the integer score.
      Project Info: ${content}`
    });

    const score = parseInt(response.text.trim());
    return isNaN(score) ? 50 : Math.min(100, Math.max(0, score));
  } catch (error) {
    console.error("Project evaluation failed:", error);
    return 0;
  }
}

export async function* streamChatWithAI(history: ChatMessage[], message: string) {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: 'You are SkillBridge AI. You help students transition into freelancing. You have access to their assessment scores and roadmap progress. Provide specific, actionable advice on how to get clients and master technical skills.',
      },
    });

    const responseStream = await chat.sendMessageStream({ message });
    
    for await (const chunk of responseStream) {
      const c = chunk as GenerateContentResponse;
      if (c.text) {
        yield c.text;
      }
    }
  } catch (error) {
    console.error("Chat error:", error);
    yield "I'm sorry, I encountered an error connecting to my brain. Please try again.";
  }
}
