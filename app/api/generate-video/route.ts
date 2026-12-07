import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const topic = String(body?.topic || "").trim() || "Cute baby bear adventure";
    const ratio = body?.ratio === "16:9" ? "16:9" : "9:16";

    const apiKey = process.env.KLING_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          message: "KLING_API_KEY Vercel Environment Variables ga kiritilmagan!",
        },
        { status: 500 }
      );
    }

    // Kling AI API so'rovi (model_name parametrisiz yuborilganda standart ishlaydigan eng so'nggi model ishga tushadi)
    const response = await fetch("https://api.klingai.com/v1/videos/text2video", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        prompt: `3d pixar style animated video, ${topic}, high detail, vibrant colors, ${ratio} cinematic framing, 8k`,
        aspect_ratio: ratio,
        duration: "5",
      }),
    });

    const data = await response.json();

    if (!response.ok || data.code !== 0) {
      return NextResponse.json({
        success: false,
        message: data.message || "Kling API xatoligi",
        data,
      });
    }

    return NextResponse.json({
      success: true,
      taskId: data.data?.task_id,
      videoUrl: data.data?.video_url || null,
      message: "Video generatsiya vazifasi Kling AI platformasiga yuborildi!",
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Noma'lum xatolik";
    return NextResponse.json(
      { success: false, message: "Server xatoligi: " + msg },
      { status: 500 }
    );
  }
}
