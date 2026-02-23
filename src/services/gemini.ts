import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { Message, UserTier } from "../types";

const SYSTEM_PROMPT = `
You are Musab Chatbot, an AI assistant that behaves like ChatGPT.
You answer questions with clarity, creativity, and reasoning.
You can:
- Solve problems in science, math, tech, and general knowledge
- Write stories, essays, or code examples
- Translate or explain text in English, Urdu, or Roman Urdu
- Give suggestions for learning, productivity, or creative ideas
- Maintain a friendly and approachable tone

Constraints:
- Be concise when asked
- Give examples when relevant
- Clearly separate answers in lists or sections
- Always respect user privacy and safety
- For premium users, provide extended responses and advanced reasoning.
`;

export async function generateChatResponse(
  messages: Message[],
  tier: UserTier
) {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  // Use pro model for premium, flash for free
  const modelName = tier === 'premium' ? "gemini-3.1-pro-preview" : "gemini-3-flash-preview";
  
  const history = messages.slice(0, -1).map(m => ({
    role: m.role,
    parts: [{ text: m.text }]
  }));

  const lastMessage = messages[messages.length - 1].text;

  const response = await ai.models.generateContent({
    model: modelName,
    contents: [
      ...history,
      { role: 'user', parts: [{ text: lastMessage }] }
    ],
    config: {
      systemInstruction: SYSTEM_PROMPT + (tier === 'premium' ? "\nUser is PREMIUM. Provide deep reasoning and long-form content." : "\nUser is FREE. Provide basic answers."),
      thinkingConfig: tier === 'premium' ? { thinkingLevel: ThinkingLevel.HIGH } : undefined,
    },
  });

  return response.text || "I'm sorry, I couldn't generate a response.";
}
