import { NextRequest, NextResponse } from "next/server";

const SUPPORTED_MODELS = ["kling-v2", "kling-v1-5"];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const topic = String(body?.topic || "").trim() || "Cute baby bear adventure";
    const ratio = body?.ratio === "16:9" ? "16:9" : "9:16";
    const requestedModel =
      typeof body?.model_name === "string" && body.model_name.trim()
        ? body.model_name.trim()
        : "kling-v2";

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

    const modelsToTry = Array.from(
      new Set([requestedModel, ...SUPPORTED_MODELS])
    );

    let lastMessage = "Kling API so'rovni qabul qilmadi.";
    let lastPayload: unknown = null;

    for (const modelName of modelsToTry) {
      const response = await fetch("https://api.klingai.com/v1/videos/text2video", {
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
      });

      const data = await response.json();
      lastPayload = data;

      if (response.ok && data?.code === 0 && data?.data?.task_id) {
        const taskId = data.data.task_id;

        for (let i = 0; i < 6; i++) {
          await new Promise((resolve) => setTimeout(resolve, 4000));

          const checkRes = await fetch(
            `https://api.klingai.com/v1/videos/text2video/${taskId}`,
            {
              headers: {
                Authorization: `Bearer ${apiKey}`,
              },
            }
          );

          const checkData = await checkRes.json();
          const readyUrl = checkData?.data?.task_result?.videos?.[0]?.url || null;

          if (checkRes.ok && checkData?.code === 0 && readyUrl) {
            return NextResponse.json({
              success: true,
              modelUsed: modelName,
              taskId,
              videoUrl: readyUrl,
              message: "Video muvaffaqiyatli yaratildi!",
            });
          }
        }

        return NextResponse.json({
          success: true,
          modelUsed: modelName,
          taskId,
          videoUrl: data?.data?.video_url || null,
          message: `Vazifa qabul qilindi (Task ID: ${taskId}). Video Kling AI serverida tayyorlanmoqda.`,
        });
      }

      lastMessage =
        typeof data?.message === "string" && data.message.trim()
          ? data.message
          : lastMessage;

      const msgLower = lastMessage.toLowerCase();
      const shouldTryNext =
        msgLower.includes("discontinued") ||
        msgLower.includes("not supported") ||
        msgLower.includes("model_name");

      if (!shouldTryNext) {
        return NextResponse.json({
          success: false,
          modelUsed: modelName,
          message: lastMessage,
          data: lastPayload,
        });
      }
    }

    return NextResponse.json({
      success: false,
      modelUsed: modelsToTry[modelsToTry.length - 1],
      message: lastMessage,
      data: lastPayload,
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Noma'lum xatolik";
    return NextResponse.json(
      { success: false, message: "Server xatoligi: " + msg },
      { status: 500 }
    );
  }
}
