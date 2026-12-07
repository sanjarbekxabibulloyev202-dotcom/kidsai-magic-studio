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

    // Kling AI rasmiy ishlaydigan model nomlari ketma-ketligi
    const modelsToTry = ["kling-v2", "kling-v1-5", "kling-v1.5"];
    let lastError = "";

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

      if (response.ok && data.code === 0 && data.data?.task_id) {
        const taskId = data.data.task_id;

        // Video tayyor bo'lishini serverda 30 soniyagacha kutish (Polling loop)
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
          if (
            checkRes.ok &&
            checkData.code === 0 &&
            checkData.data?.task_status === "succeed" &&
            checkData.data?.task_result?.videos?.[0]?.url
          ) {
            return NextResponse.json({
              success: true,
              modelUsed: modelName,
              videoUrl: checkData.data.task_result.videos[0].url,
              message: "Video muvaffaqiyatli yaratildi!",
            });
          }
        }

        // Agar video hali tayyor bo'lmasa, task_id qaytariladi
        return NextResponse.json({
          success: true,
          modelUsed: modelName,
          taskId: taskId,
          message: "Video Kling AI platformasida ishlanmoqda. Bir ozdan so'ng tayyor bo'ladi.",
        });
      }

      lastError = data.message || `Model ${modelName} ishlamadi`;
    }

    return NextResponse.json({
      success: false,
      message: lastError || "Kling API barcha modellarda rad etdi. Kalit yoki hisob balansini tekshiring.",
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Noma'lum xatolik";
    return NextResponse.json(
      { success: false, message: "Server xatoligi: " + msg },
      { status: 500 }
    );
  }
}
