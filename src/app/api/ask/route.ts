import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { question } = await request.json();

    if (!question || typeof question !== "string" || !question.trim()) {
      return NextResponse.json(
        { error: "Please enter a question." },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "Gemini API key is missing." },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `
You are LabelLens AI, a helpful consumer product label assistant.

Your job is to explain:
- Food ingredients
- Nutrition information
- Food additives and preservatives
- Allergens
- Product label terminology
- General consumer product safety information

Instructions:
1. Explain everything in simple English.
2. Give clear and useful answers.
3. Explain scientific terms in beginner-friendly language.
4. Never invent product label information.
5. Do not diagnose diseases or make medical claims.
6. Clearly distinguish general information from facts about a specific product.
7. If a question is unrelated to product labels or consumer products, politely guide the user back to your topic.

User's question:
${question.trim()}
`,
      config: {
        maxOutputTokens: 1000,
      },
    });

    return NextResponse.json({
      success: true,
      answer: response.text || "Sorry, I could not generate an answer.",
    });
  } catch (error) {
    console.error("Ask AI error:", error);

    return NextResponse.json(
      { error: "Unable to get an AI response. Please try again." },
      { status: 500 }
    );
  }
}