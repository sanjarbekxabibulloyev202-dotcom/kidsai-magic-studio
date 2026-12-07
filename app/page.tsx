"use client";

import React, { useState } from "react";

type Lang = "uz" | "en";
type AspectRatio = "9:16" | "16:9";

export default function Home() {
  const [lang, setLang] = useState<Lang>("uz");
  const [userCredits, setUserCredits] = useState<number>(50);
  const [topic, setTopic] = useState<string>("Kichik ayiqchaning kosmik sayohati");
  const [platform, setPlatform] = useState<"TikTok" | "Instagram" | "YouTube">("TikTok");
  const [ratio, setRatio] = useState<AspectRatio>("9:16");
  
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
  const [statusText, setStatusText] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneratedVideoUrl(null);
    setStatusText(null);

    if (userCredits < 2) {
      setStatusText(
        lang === "uz"
          ? "Kredit yetarli emas (2 Kredit kerak). Balansni to'ldiring!"
          : "Not enough credits (2 Credits required)."
      );
      return;
    }

    setIsGenerating(true);
    setStatusText(
      lang === "uz"
        ? "Kling AI serverida 3D MP4 video tayyorlanmoqda... (10-30 soniya kutib turing)"
        : "Generating 3D MP4 video on Kling AI server... (wait 10-30s)"
    );

    try {
      const res = await fetch("/api/generate-video", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: topic.trim() || "Cute baby bear adventure",
          platform,
          ratio,
        }),
      });

      const data = await res.json();
      setUserCredits((prev) => Math.max(0, prev - 2));

      if (data.success && data.videoUrl) {
        setGeneratedVideoUrl(data.videoUrl);
        setStatusText(lang === "uz" ? "Video muvaffaqiyatli yaratildi! 🎉" : "Video generated successfully! 🎉");
      } else if (data.taskId) {
        setStatusText(
          lang === "uz"
            ? `Vazifa qabul qilindi (Task ID: ${data.taskId}). Kling AI videoni tayyorlamoqda...`
            : `Task queued (Task ID: ${data.taskId}). Processing on Kling AI...`
        );
      } else {
        setStatusText(
          lang === "uz"
            ? `API Xabar: ${data.message || "Videoni tayyorlashda server javobi olindi."}`
            : `API Message: ${data.message || "Server response received."}`
        );
      }
    } catch {
      setStatusText(
        lang === "uz"
          ? "Ulanishda xatolik yuz berdi. Vercel Environment Variables faylida KLING_API_KEY saqlanganini tekshiring."
          : "Connection error. Ensure KLING_API_KEY is saved in Vercel settings."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between font-sans p-6">
      <header className="max-w-4xl mx-auto w-full flex justify-between items-center pb-6 border-b border-white/10">
        <h1 className="text-xl font-black text-purple-400">🎬 KidsAI Kling Studio</h1>
        <div className="flex gap-4 items-center">
          <span className="text-amber-400 font-bold">⚡ {userCredits} Kredit</span>
          <button onClick={() => setLang(lang === "uz" ? "en" : "uz")} className="bg-slate-800 px-3 py-1 rounded-lg text-xs font-bold">
            {lang.toUpperCase()}
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto w-full py-8 space-y-6 flex-1 flex flex-col items-center">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold">Kling AI Video Generatori</h2>
          <p className="text-slate-400 text-sm">Shorts, Reels va TikTok uchun to'g'ridan-to'g'ri MP4 video yaratish</p>
        </div>

        {/* Platform tanlash */}
        <div className="flex gap-2">
          {(["TikTok", "Instagram", "YouTube"] as const).map((p) => (
            <button
              key={p}
              onClick={() => {
                setPlatform(p);
                setRatio(p === "YouTube" ? "16:9" : "9:16");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold ${
                platform === p ? "bg-purple-600 text-white" : "bg-slate-800 text-slate-400"
              }`}
            >
              {p} ({p === "YouTube" ? "16:9" : "9:16"})
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleGenerate} className="w-full flex gap-2">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Video mavzusini yozing..."
            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500"
          />
          <button
            type="submit"
            disabled={isGenerating}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-50 px-6 py-3 rounded-xl text-sm font-bold shadow-lg"
          >
            {isGenerating ? "Yaratilmoqda..." : "MP4 Video Yaratish (2⚡)"}
          </button>
        </form>

        {statusText && (
          <div className="p-4 rounded-xl bg-slate-900 border border-purple-500/30 text-xs text-purple-200 text-center w-full">
            {statusText}
          </div>
        )}

        {/* MP4 VIDEO PLEYER BLOKI */}
        {generatedVideoUrl && (
          <div className="w-full bg-slate-900 p-4 rounded-3xl border border-emerald-500/40 space-y-4 shadow-2xl flex flex-col items-center">
            <h3 className="text-emerald-400 font-bold text-sm">✅ Tayyor MP4 Video:</h3>
            <video
              src={generatedVideoUrl}
              controls
              autoPlay
              loop
              className="rounded-2xl max-h-96 w-auto border border-slate-700 shadow-md"
            />
            <a
              href={generatedVideoUrl}
              download="kling-ai-video.mp4"
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold px-6 py-2.5 rounded-xl text-xs transition"
            >
              ⬇️ MP4 Videoni Qurilmaga Yuklab Olish
            </a>
          </div>
        )}
      </main>
    </div>
  );
}
