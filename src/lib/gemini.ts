import { GoogleGenerativeAI } from "@google/generative-ai";
export async function gemini(prompt: string, json = false): Promise<string> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("GEMINI_API_KEY is not configured on the server.");
  const model = new GoogleGenerativeAI(key).getGenerativeModel({
    model: process.env.GEMINI_MODEL || "gemini-3.5-flash",
    generationConfig: json ? { responseMimeType: "application/json" } : undefined,
  });
  const r = await model.generateContent(prompt);
  return r.response.text();
}
