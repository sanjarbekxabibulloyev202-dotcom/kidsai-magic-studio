import { NextRequest, NextResponse } from "next/server";

const MODEL_CANDIDATES = [
  "kling-v2-1",
  "kling-v2-5-turbo",
  "kling-v2",
  "kling-v1-6",
];

function extractVideoUrl(payload: Record<string, unknown> | null): string | null {
  if (!payload || typeof payload !== "object") return null;
  const data = payload.data as Record<string, unknown> | undefined;
  if (!data) return null;

  if (typeof data.video_url === "string" && data.video_url) {
    return data.video_url;
  }

  const taskResult = data.task_result as Record<string, unknown> | undefined;
  const videos = taskResult?.videos as Array<Record<string, unknown>> | undefined;
  if (Array.isArray(videos) && typeof videos[0]?.url === "string") {
    return videos[0].url;
  }

  return null;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const topic =
      String(body?.topic || "").trim() || "Cute baby bear space adventure";
    const ratio = body?.ratio === "16:9" ? "16:9" : "9:16";
    const preferred =
      typeof body?.model_name === "string" && body.model_name.trim()
        ? body.model_name.trim()
        : "";

    const apiKey = process.env.KLING_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          message: "KLING_API_KEY Vercel Environment Variables ga kiritilmagan.",
        },
        { status: 500 }
      );
    }

    const modelsToTry = Array.from(
      new Set([preferred, ...MODEL_CANDIDATES].filter(Boolean))
    );

    let lastMessage = "Kling API modelni qabul qilmadi.";
    let lastRaw: unknown = null;

    for (const modelName of modelsToTry) {
      const response = await fetch(
        "https://api.klingai.com/v1/videos/text2video",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model_name: modelName,
            prompt: `3d pixar style animated video, ${topic}, high detail, vibrant colors, ${ratio} cinematic framing, 8k`,
            aspect_ratio: ratio,
            duration: "5",
          }),
        }
      );

      const data = await response.json();
      lastRaw = data;

      const msg =
        typeof data?.message === "string" && data.message.trim()
          ? data.message.trim()
          : `Model ${modelName} javobi`;

      if (response.ok && data?.code === 0) {
        const taskId = data?.data?.task_id || null;
        let videoUrl = extractVideoUrl(data);

        if (taskId && !videoUrl) {
          for (let attempt = 0; attempt < 5; attempt++) {
            await new Promise((r) => setTimeout(r, 3500));
            const statusRes = await fetch(
              `https://api.klingai.com/v1/videos/text2video/${taskId}`,
              {
                headers: { Authorization: `Bearer ${apiKey}` },
              }
            );
            const statusData = await statusRes.json();
            videoUrl = extractVideoUrl(statusData);
            if (videoUrl) break;
          }
        }

        return NextResponse.json({
          success: true,
          modelUsed: modelName,
          taskId,
          videoUrl,
          message: videoUrl
            ? "Video tayyor va Kutubxonaga saqlandi!"
            : `Vazifa qabul qilindi (${modelName}, Task: ${taskId}).`,
        });
      }

      lastMessage = msg;

      const lower = msg.toLowerCase();
      const canRetryModel =
        lower.includes("discontinued") ||
        lower.includes("not supported") ||
        lower.includes("model_name") ||
        lower.includes("invalid model");

      if (!canRetryModel) {
        return NextResponse.json({
          success: false,
          modelUsed: modelName,
          message: msg,
          data: lastRaw,
        });
      }
    }

    return NextResponse.json({
      success: false,
      modelUsed: modelsToTry[modelsToTry.length - 1],
      message: lastMessage,
      data: lastRaw,
    });
  } catch (error: unknown) {
    const errText =
      error instanceof Error ? error.message : "Noma'lum server xatoligi";
    return NextResponse.json(
      { success: false, message: `Server xatoligi: ${errText}` },
      { status: 500 }
    );
  }
}
