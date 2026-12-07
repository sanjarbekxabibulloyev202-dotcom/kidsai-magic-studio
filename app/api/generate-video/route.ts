import { NextRequest, NextResponse } from "next/server";

interface ShotItem {
  shotNumber: number;
  duration: string;
  visualUz: string;
  visualEn: string;
  voiceoverUz: string;
  voiceoverEn: string;
  aiPrompt: string;
}

function buildFallbackShots(
  topic: string,
  ratio: "9:16" | "16:9"
): ShotItem[] {
  const ratioTag =
    ratio === "9:16"
      ? "vertical 9:16 framing for tiktok reels youtube shorts"
      : "wide 16:9 cinematic framing for youtube";

  return [
    {
      shotNumber: 1,
      duration: "0:00 - 0:04",
      visualUz: `Diqqatni tortadigan kirish kadri: "${topic}" mavzusidagi bosh qahramon yorqin muhitda paydo bo'ladi.`,
      visualEn: `Strong hook shot: main character for "${topic}" enters a vibrant, eye-catching scene.`,
      voiceoverUz: `Ko'pchilik buni bilmaydi, lekin "${topic}" ortida qiziqarli sir bor...`,
      voiceoverEn: `Most people miss this, but "${topic}" has a surprising twist...`,
      aiPrompt: `3d pixar style high detail animation, ${topic}, expressive character hook moment, dramatic lighting, ${ratioTag}, 8k`,
    },
    {
      shotNumber: 2,
      duration: "0:04 - 0:09",
      visualUz: `Harakat rivoji: qahramon yangi muhitda harakatlanadi, kamera dinamik siljiydi.`,
      visualEn: `Action progression: character moves through the environment with smooth camera motion.`,
      voiceoverUz: `Birinchi qadamda eng muhim detalga e'tibor qaratish kerak.`,
      voiceoverEn: `The first step is focusing on the most important detail.`,
      aiPrompt: `3d animated cinematic shot, ${topic} action sequence, dynamic camera movement, rich colors, ${ratioTag}, 8k`,
    },
    {
      shotNumber: 3,
      duration: "0:09 - 0:15",
      visualUz: `Kulminatsiya: kutilmagan burilish yoki yorqin effekt bilan asosiy g'oya ko'rsatiladi.`,
      visualEn: `Climax moment: key highlight or surprise visual is revealed clearly.`,
      voiceoverUz: `Aynan shu joyda hamma narsa o'zgaradi va natija ko'rinadi!`,
      voiceoverEn: `Right here everything shifts and the main result stands out!`,
      aiPrompt: `3d pixar style climax scene, ${topic} bright magical glow and dynamic energy, crisp focus, ${ratioTag}, 8k`,
    },
    {
      shotNumber: 4,
      duration: "0:15 - 0:20",
      visualUz: `Yakuniy kadr: xulosa va obuna chaqirig'i uchun toza, o'qishli fon.`,
      visualEn: `Outro frame: clean, readable background for takeaway and call to action.`,
      voiceoverUz: `Davomini ko'rish uchun sahifaga obuna bo'ling va fikringizni yozing.`,
      voiceoverEn: `Follow for more short stories and drop your thoughts in the comments.`,
      aiPrompt: `3d animated clean outro scene inspired by ${topic}, soft warm lighting, uncluttered focal space, ${ratioTag}, 8k`,
    },
  ];
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const topic = String(body?.topic || "").trim() || "Qiziqarli qisqa video";
    const platform = String(body?.platform || "TikTok");
    const ratio: "9:16" | "16:9" = body?.ratio === "16:9" ? "16:9" : "9:16";

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        shots: buildFallbackShots(topic, ratio),
        source: "fallback-no-key",
      });
    }

    const prompt = `Create a 4-shot short video production plan for ${platform} (${ratio} aspect ratio) about: "${topic}".
Return STRICTLY valid JSON (no markdown, no backticks) in this exact shape:
{
  "shots": [
    {
      "shotNumber": 1,
      "duration": "0:00 - 0:04",
      "visualUz": "...",
      "visualEn": "...",
      "voiceoverUz": "...",
      "voiceoverEn": "...",
      "aiPrompt": "..."
    }
  ]
}
Make sure "aiPrompt" is detailed English suitable for 3D/AI video/image generation and includes "${ratio}".`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.7,
          },
        }),
      }
    );

    if (!response.ok) {
      return NextResponse.json({
        shots: buildFallbackShots(topic, ratio),
        source: "fallback-api-error",
      });
    }

    const data = await response.json();
    const rawText =
      data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    const cleaned = rawText
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    const parsed = JSON.parse(cleaned);
    if (Array.isArray(parsed?.shots) && parsed.shots.length > 0) {
      return NextResponse.json({
        shots: parsed.shots,
        source: "gemini",
      });
    }

    return NextResponse.json({
      shots: buildFallbackShots(topic, ratio),
      source: "fallback-parse",
    });
  } catch {
    return NextResponse.json({
      shots: buildFallbackShots("Qiziqarli qisqa video", "9:16"),
      source: "fallback-catch",
    });
  }
}
