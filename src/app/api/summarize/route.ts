import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const cache = new Map<string, string>();

// ব্যাকঅফ সহ রিট্রাই করার হেল্পার ফাংশন
async function generateWithRetry(
  model: any,
  prompt: string,
  retries = 3,
  delay = 1000,
) {
  for (let i = 0; i < retries; i++) {
    try {
      return await model.generateContent(prompt);
    } catch (error: any) {
      // যদি 503 বা 429 (Rate Limit) এরর হয় এবং রিট্রাই বাকি থাকে
      if ((error.status === 503 || error.status === 429) && i < retries - 1) {
        console.warn(
          `Gemini API busy. Retrying in ${delay}ms... (Attempt ${i + 1}/${retries})`,
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
        delay *= 2; // প্রতিবার ওয়েটিং টাইম দ্বিগুণ হবে (Exponential Backoff)
        continue;
      }
      throw error; // অন্য কোনো এরর হলে বা রিট্রাই শেষ হলে এরর থ্রো করবে
    }
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { text } = body;

    if (!text) {
      return NextResponse.json(
        { summary: "No Text Provided" },
        { status: 400 },
      );
    }

    // যদি আগে summary generate হয়ে থাকে (ক্যাশিং)
    if (cache.has(text)) {
      return NextResponse.json({ summary: cache.get(text) });
    }

    const genAI = new GoogleGenerativeAI(
      process.env.Next_PUBLIC_GEMINI_API_KEY!,
    );
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // রিট্রাই মেকানিজম সহ কল করা হলো
    const result = await generateWithRetry(
      model,
      `Summarize this news article in 3 sentences:\n${text}`,
    );

    const summary = result.response.text();

    // cache এ save
    cache.set(text, summary);

    return NextResponse.json({ summary });
  } catch (error: any) {
    console.error("Summarize API Error:", error);

    // ইউজারকে সঠিক স্ট্যাটাস কোড দেওয়া ভালো
    const statusCode = error.status || 500;
    return NextResponse.json(
      {
        summary:
          "Failed to generate summary due to high server demand. Please try again.",
      },
      { status: statusCode },
    );
  }
}
