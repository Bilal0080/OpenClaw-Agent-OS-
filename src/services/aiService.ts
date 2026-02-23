import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Tier, Message } from "../types";
import { TIERS } from "../constants";

const apiKey = process.env.GEMINI_API_KEY;

export async function generateResponse(
  tier: Tier,
  prompt: string,
  history: Message[]
): Promise<{ text: string; imageUrl?: string; groundingLinks?: { title: string; url: string }[] }> {
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set");
  }

  const ai = new GoogleGenAI({ apiKey });
  const config = TIERS.find((t) => t.id === tier)!;

  // Check if Gold or Platinum tier wants an image
  const isImageRequest = (tier === Tier.GOLD || tier === Tier.PLATINUM) && 
    (prompt.toLowerCase().includes("generate image") || 
     prompt.toLowerCase().includes("create image") ||
     prompt.toLowerCase().includes("draw") ||
     prompt.toLowerCase().includes("picture of"));

  if (isImageRequest) {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
    });

    let imageUrl: string | undefined;
    let text: string = "";

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        imageUrl = `data:image/png;base64,${part.inlineData.data}`;
      } else if (part.text) {
        text += part.text;
      }
    }

    return { text: text || "Here is your generated image.", imageUrl };
  }

  // Standard chat response
  const tools: any[] = [];
  const hasSearch = tier !== Tier.BRONZE;
  if (hasSearch) {
    tools.push({ googleSearch: {} });
  }

  const response = await ai.models.generateContent({
    model: config.model,
    contents: [
      ...history.map(m => ({
        role: m.role,
        parts: [{ text: m.content }]
      })),
      { role: 'user', parts: [{ text: prompt }] }
    ],
    config: {
      tools: tools.length > 0 ? tools : undefined,
      systemInstruction: `You are a professional AI Employee at the ${tier} tier. 
      Your title is ${config.title}. 
      Always be professional, helpful, and concise. 
      ${hasSearch ? "You have access to Google Search for real-time information. Use it whenever relevant to provide up-to-date and accurate answers." : "You do not have access to real-time search; rely on your internal knowledge."}
      ${(tier === Tier.GOLD || tier === Tier.PLATINUM) ? "You can also generate images if requested by describing what to create." : ""}`,
    },
  });

  const groundingLinks: { title: string; url: string }[] = [];
  const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
  if (chunks) {
    for (const chunk of chunks) {
      if (chunk.web) {
        groundingLinks.push({ title: chunk.web.title || chunk.web.uri, url: chunk.web.uri });
      }
    }
  }

  return { 
    text: response.text || "I'm sorry, I couldn't generate a response.",
    groundingLinks: groundingLinks.length > 0 ? groundingLinks : undefined
  };
}
