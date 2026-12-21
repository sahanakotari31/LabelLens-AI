import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { product1, product2 } = await request.json();

    if (
      !product1?.fileName ||
      !product1?.analysis ||
      !product2?.fileName ||
      !product2?.analysis
    ) {
      return NextResponse.json(
        { error: "Please select two valid scanned products." },
        { status: 400 }
      );
    }

    if (product1.fileName === product2.fileName &&
        product1.analysis === product2.analysis) {
      return NextResponse.json(
        { error: "Please select two different products." },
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
You are LabelLens AI, an expert consumer product comparison assistant.

Compare the following two products using ONLY the supplied AI analysis reports.

PRODUCT 1: ${product1.fileName}

${product1.analysis}

PRODUCT 2: ${product2.fileName}

${product2.analysis}

Create a detailed comparison using these sections:

## 1. Product Overview
Briefly introduce both products.

## 2. Ingredients Comparison
Compare the ingredients mentioned in both reports.
Identify similarities and differences.
Do not invent missing ingredients.

## 3. Nutrition Comparison
Compare available nutritional information.
Only include values explicitly mentioned in the reports.
If information is missing, clearly say "Not available in the analysis."

## 4. Positive Points
Explain the positive points identified for each product.

## 5. Things to Be Careful About
Mention potential concerns identified in each report.
Do not exaggerate risks.

## 6. Key Similarities
List the important similarities between the products.

## 7. Key Differences
Explain the most important differences.

## 8. Final Comparison Summary
Give a balanced summary to help consumers make an informed choice.

IMPORTANT RULES:
- Use simple, beginner-friendly English.
- Never invent ingredients or nutrition values.
- Do not assume that one product is healthier or safer without sufficient evidence.
- Distinguish unavailable information from zero values.
- Do not diagnose diseases or make medical claims.
- Base all product-specific conclusions only on the supplied reports.
- Make the comparison clear and easy to read.
`,
      config: {
        maxOutputTokens: 1800,
      },
    });

    return NextResponse.json({
      success: true,
      comparison: response.text || "No comparison was generated.",
    });
  } catch (error) {
    console.error("Product comparison error:", error);

    return NextResponse.json(
      { error: "Unable to compare products. Please try again." },
      { status: 500 }
    );
  }
}