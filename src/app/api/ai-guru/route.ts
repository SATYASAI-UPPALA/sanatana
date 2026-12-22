import { NextResponse } from "next/server";
import { queryAiGuru } from "@/lib/ai-guru-engine";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      question?: string;
      language?: string;
      lastTopic?: string;
    };
    const question = String(body.question ?? "").trim();
    if (!question) {
      return NextResponse.json({ error: "Please enter a question." }, { status: 400 });
    }
    if (question.length > 500) {
      return NextResponse.json(
        { error: "Question is too long (max 500 characters)." },
        { status: 400 }
      );
    }

    const result = queryAiGuru(question, body.language || "en", body.lastTopic);
    return NextResponse.json(result);
  } catch (err) {
    console.error("AI Guru API error:", err);
    return NextResponse.json(
      { error: "Failed to process question. Please try again." },
      { status: 500 }
    );
  }
}
