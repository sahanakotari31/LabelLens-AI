import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is missing. Check .env.local." },
        { status: 500 }
      );
    }

    const formData = await request.formData();
    const image = formData.get("image");

    if (!(image instanceof File) || !image.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "Please upload a valid product image." },
        { status: 400 }
      );
    }

    if (image.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Please upload an image smaller than 10 MB." },
        { status: 400 }
      );
    }

    const bytes = Buffer.from(await image.arrayBuffer());
    const base64Image = bytes.toString("base64");

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
You are LabelLens AI, a friendly consumer product label assistant.

Analyze the uploaded product label and explain it to an ordinary consumer.

Use simple English, short sentences and clear headings.

Follow this exact format:

## 1. Product Overview
- Product name:
- Brand:
- Product type:
- A simple one or two sentence description.

## 2. Quick Summary
Explain in 2-3 sentences what a consumer should know about this product.

## 3. Good Things About This Product
Mention useful nutrients or positive features that are actually supported by the label.
Explain why each may be useful to the body in simple words.
Do not invent benefits.

## 4. Things to Be Careful About
Highlight relevant concerns such as high sugar, sodium, saturated fat,
declared allergens or other ingredients that deserve attention.
Explain why they may matter, without exaggerating risks.

## 5. Ingredients Explained
Choose the most important ingredients.
For each, explain:
- What it is.
- Why it is commonly used in food.
- Any well-established benefits or possible concerns.
Explain that effects can depend on the amount consumed and individual circumstances.

## 6. Nutrition Explained
Explain the visible calories, sugar, carbohydrates, fat, protein and other
important nutrition values in everyday language.
Include serving size and daily value context when visible.
Never invent missing values.

## 7. Who Should Pay Attention?
Mention relevant label-based considerations for people who may need to
check ingredients or nutrition carefully.
Do not diagnose or assume that someone has a medical condition.

## 8. Final Takeaway
Give a balanced conclusion:
- Main positive points.
- Main concerns.
- What consumers should check before choosing this product.

IMPORTANT RULES:
- Read only information that is visible in the image.
- Never invent product details, ingredients or nutrition values.
- If something cannot be read, say "Not clearly visible on the label".
- Distinguish label facts from general scientific information.
- Explain possible effects cautiously. Do not claim that an ingredient
  causes or prevents a disease without strong scientific evidence.
- Do not give medical diagnoses or treatment advice.
- Do not guarantee that a product is safe or healthy.
- Keep the complete answer concise, helpful and easy to understand.
- Avoid repeating the same information in different sections.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: [
        {
          inlineData: {
            mimeType: image.type,
            data: base64Image,
          },
        },
        { text: prompt },
      ],
      config: {
        maxOutputTokens: 1400,
      },
    });

    const analysis = response.text;

    if (!analysis) {
      return NextResponse.json(
        { error: "Gemini could not generate an analysis. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      analysis,
    });
  } catch (error) {
    console.error("Gemini analysis error:", error);

    return NextResponse.json(
      { error: "Analysis failed. Please try again with a clear image." },
      { status: 500 }
    );
  }
}