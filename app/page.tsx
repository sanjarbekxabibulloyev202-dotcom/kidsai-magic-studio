"use client";

import React, { useState } from "react";

type Lang = "uz" | "en";
type AspectRatio = "9:16" | "16:9";

export default function Home() {
  const [lang, setLang] = useState<Lang>("uz");
  const [activeTab, setActiveTab] = useState<"buy" | "settings" | null>(null);
  const [userCredits, setUserCredits] = useState<number>(50);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);

  const [topic, setTopic] = useState<string>("Kichik ayiqchaning kosmik sayohati");
  const [platform, setPlatform] = useState<"TikTok" | "Instagram" | "YouTube">("TikTok");
  const [ratio, setRatio] = useState<AspectRatio>("9:16");
  const [modelName, setModelName] = useState<string>("kling-v1-6");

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
          ? "Kredit yetarli emas (2 Kredit kerak). '+ Kredit Olish' orqali balansni to'ldiring!"
          : "Not enough credits (2 Credits required). Top up via '+ Get Credits'!"
      );
      return;
    }

    setIsGenerating(true);
    setStatusText(
      lang === "uz"
        ? `Kling AI (${modelName}) serverida 3D video tayyorlanmoqda...`
        : `Generating 3D video on Kling AI (${modelName})...`
    );

    try {
      const res = await fetch("/api/generate-video", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: topic.trim() || "Cute baby bear adventure",
          platform,
          ratio,
          model_name: modelName,
        }),
      });

      const data = await res.json();
      setUserCredits((prev) => Math.max(0, prev - 2));

      if (data.success && data.videoUrl) {
        setGeneratedVideoUrl(data.videoUrl);
        setStatusText(
          lang === "uz"
            ? "Video muvaffaqiyatli yaratildi!"
            : "Video generated successfully!"
        );
      } else if (data.taskId) {
        setStatusText(
          lang === "uz"
            ? `Vazifa qabul qilindi (${modelName}, Task ID: ${data.taskId}).`
            : `Task queued (${modelName}, Task ID: ${data.taskId}).`
        );
      } else {
        setStatusText(
          lang === "uz"
            ? `API Xabar (${modelName}): ${data.message || "Javob olindi."}`
            : `API Message (${modelName}): ${data.message || "Response received."}`
        );
      }
    } catch {
      setStatusText(
        lang === "uz"
          ? "Ulanishda xatolik yuz berdi. Vercel-da KLING_API_KEY saqlanganini tekshiring."
          : "Connection error. Check KLING_API_KEY in Vercel."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between font-sans relative overflow-hidden">
      <style>{`
        @keyframes gridMove3D {
          0% { transform: perspective(700px) rotateX(62deg) translateY(0px); }
          100% { transform: perspective(700px) rotateX(62deg) translateY(48px); }
        }
        @keyframes orbit3D {
          0% { transform: translate3d(0, 0, 0) rotateX(18deg) rotateY(0deg); }
          50% { transform: translate3d(16px, -18px, 40px) rotateX(32deg) rotateY(180deg); }
          100% { transform: translate3d(0, 0, 0) rotateX(18deg) rotateY(360deg); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.35; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.08); }
        }
        .bg-3d-grid {
          position: absolute;
          inset: -25% -15% 0 -15%;
          background-image:
            linear-gradient(to right, rgba(168, 85, 247, 0.16) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(56, 189, 248, 0.14) 1px, transparent 1px);
          background-size: 48px 48px;
          animation: gridMove3D 5s linear infinite;
          transform-origin: center top;
          pointer-events: none;
        }
        .shape-3d {
          position: absolute;
          border-radius: 28px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          background: linear-gradient(135deg, rgba(168, 85, 247, 0.22), rgba(56, 189, 248, 0.12));
          backdrop-filter: blur(8px);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
          animation: orbit3D 14s ease-in-out infinite;
          pointer-events: none;
        }
        .glow-orb {
          position: absolute;
          border-radius: 9999px;
          filter: blur(90px);
          animation: pulseGlow 7s ease-in-out infinite;
          pointer-events: none;
        }
      `}</style>

      {/* HARAKATLANUVCHI 3D FON */}
      <div className="bg-3d-grid z-0" />
      <div className="glow-orb w-96 h-96 bg-purple-600/40 -top-24 -left-24 z-0" />
      <div className="glow-orb w-96 h-96 bg-cyan-500/30 bottom-10 -right-24 z-0" />
      <div
        className="shape-3d w-28 h-28 top-28 left-[10%] z-0"
        style={{ animationDelay: "0s" }}
      />
      <div
        className="shape-3d w-20 h-20 top-48 right-[12%] z-0"
        style={{ animationDelay: "-4s" }}
      />
      <div
        className="shape-3d w-24 h-24 bottom-32 left-[18%] z-0"
        style={{ animationDelay: "-8s" }}
      />

      {/* HEADER */}
      <header className="w-full px-6 py-4 flex items-center justify-between border-b border-white/10 backdrop-blur-md bg-slate-900/65 z-20 gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-xl font-bold shadow-lg">
            🎬
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-300 bg-clip-text text-transparent">
              KidsAI Magic Studio
            </h1>
            <p className="text-xs text-slate-400">
              {lang === "uz"
                ? "Shorts, Reels va TikTok uchun 3D Video Studiya"
                : "3D Video Studio for Shorts, Reels & TikTok"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center bg-slate-800/90 p-1 rounded-xl border border-white/10">
            <button
              type="button"
              onClick={() => setLang("uz")}
              className={`px-2.5 py-1 rounded-lg text-xs font-extrabold ${
                lang === "uz" ? "bg-purple-600 text-white" : "text-slate-400"
              }`}
            >
              UZ
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2.5 py-1 rounded-lg text-xs font-extrabold ${
                lang === "en" ? "bg-purple-600 text-white" : "text-slate-400"
              }`}
            >
              EN
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-full border border-purple-500/30">
            <span className="text-amber-400 text-sm font-semibold">
              ⚡ {lang === "uz" ? "Balans:" : "Balance:"}
            </span>
            <span className="text-white font-bold text-sm">
              {userCredits} {lang === "uz" ? "Kredit" : "Credits"}
            </span>
          </div>

          {!isLoggedIn ? (
            <button
              type="button"
              onClick={() => setIsLoggedIn(true)}
              className="bg-white text-slate-900 hover:bg-slate-100 px-4 py-2 rounded-xl font-bold text-sm shadow-md"
            >
              {lang === "uz" ? "Google bilan kirish" : "Sign in with Google"}
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-purple-600 flex items-center justify-center font-bold text-white border-2 border-purple-400">
                SX
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("settings")}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition border border-white/10"
                title={lang === "uz" ? "Sozlamalar" : "Settings"}
              >
                ⚙️
              </button>
            </div>
          )}
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-3xl mx-auto w-full py-10 px-6 space-y-6 flex-1 flex flex-col items-center justify-center z-10">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-200 text-xs font-semibold">
            <span>
              {lang === "uz"
                ? "✨ 3D Harakatlanuvchi Muhit • MP4 Video Generatsiya"
                : "✨ Animated 3D Environment • MP4 Video Generation"}
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight bg-gradient-to-r from-white via-purple-100 to-cyan-200 bg-clip-text text-transparent">
            {lang === "uz"
              ? "3D Video Generatori"
              : "3D Video Generator"}
          </h2>
          <p className="text-slate-300 text-sm">
            {lang === "uz"
              ? "Shorts, Reels va TikTok uchun to'g'ridan-to'g'ri MP4 video yaratish"
              : "Direct MP4 video generation for Shorts, Reels & TikTok"}
          </p>
        </div>

        {/* PLATFORM + MODEL */}
        <div className="w-full flex flex-wrap items-center justify-between gap-3 bg-slate-900/75 backdrop-blur-md border border-white/10 p-3.5 rounded-2xl">
          <div className="flex gap-2 flex-wrap">
            {(["TikTok", "Instagram", "YouTube"] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => {
                  setPlatform(p);
                  setRatio(p === "YouTube" ? "16:9" : "9:16");
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                  platform === p
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md"
                    : "bg-slate-800/90 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {p} ({p === "YouTube" ? "16:9" : "9:16"})
              </button>
            ))}
          </div>

          <select
            value={modelName}
            onChange={(e) => setModelName(e.target.value)}
            aria-label="Kling Model"
            className="bg-slate-800/90 border border-white/10 rounded-xl px-3 py-2 text-xs font-bold text-cyan-200 focus:outline-none focus:border-purple-400"
          >
            <option value="kling-v1-6">kling-v1-6</option>
            <option value="kling-v2-master">kling-v2-master</option>
            <option value="kling-v1-5">kling-v1-5</option>
          </select>
        </div>

        {/* FORM */}
        <form onSubmit={handleGenerate} className="w-full flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder={
              lang === "uz" ? "Video mavzusini yozing..." : "Enter video topic..."
            }
            className="flex-1 bg-slate-900/80 backdrop-blur-md border border-purple-500/35 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-purple-400"
          />
          <button
            type="submit"
            disabled={isGenerating}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-50 px-6 py-3.5 rounded-xl text-sm font-bold shadow-lg shrink-0"
          >
            {isGenerating
              ? lang === "uz"
                ? "Yaratilmoqda..."
                : "Generating..."
              : lang === "uz"
              ? "MP4 Video Yaratish (2⚡)"
              : "Generate MP4 (2⚡)"}
          </button>
        </form>

        {statusText && (
          <div className="p-4 rounded-2xl bg-slate-900/85 backdrop-blur-md border border-purple-500/35 text-xs text-purple-100 text-center w-full shadow-lg">
            {statusText}
          </div>
        )}

        {generatedVideoUrl && (
          <div className="w-full bg-slate-900/85 backdrop-blur-md p-5 rounded-3xl border border-emerald-500/40 space-y-4 shadow-2xl flex flex-col items-center">
            <h3 className="text-emerald-400 font-bold text-sm">
              {lang === "uz" ? "✅ Tayyor MP4 Video:" : "✅ Ready MP4 Video:"}
            </h3>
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
              ⬇️ {lang === "uz" ? "MP4 Videoni Yuklab Olish" : "Download MP4 Video"}
            </a>
          </div>
        )}
      </main>

      {/* MODALS */}
      {activeTab && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-purple-500/40 rounded-3xl p-6 max-w-lg w-full shadow-2xl relative my-auto">
            <button
              type="button"
              onClick={() => setActiveTab(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center"
            >
              ✕
            </button>

            {activeTab === "buy" && (
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-emerald-400">
                  💎 {lang === "uz" ? "Kredit Balansini To'ldirish" : "Top Up Credit Balance"}
                </h3>
                <a
                  href="https://kidsai-magic-studio.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="flex justify-between items-center p-4 bg-emerald-600/20 border border-emerald-500/40 rounded-2xl"
                >
                  <div>
                    <p className="font-bold text-sm text-emerald-300">
                      🇺🇿 Asakabank Checkout (So&apos;m)
                    </p>
                    <p className="text-xs text-slate-400">Uzcard / Humo orqali to&apos;lov</p>
                  </div>
                  <span className="text-xs bg-emerald-500 text-slate-950 font-extrabold px-3 py-1.5 rounded-xl">
                    {lang === "uz" ? "To'lash" : "Pay Now"}
                  </span>
                </a>

                <a
                  href="https://t.me/KidsAiMagicStudioBot"
                  target="_blank"
                  rel="noreferrer"
                  className="flex justify-between items-center p-4 bg-blue-600/20 border border-blue-500/40 rounded-2xl"
                >
                  <div>
                    <p className="font-bold text-sm text-blue-300">
                      🤖 @KidsAiMagicStudioBot (Telegram)
                    </p>
                    <p className="text-xs text-slate-400">Bot orqali kredit va yordam</p>
                  </div>
                  <span className="text-xs bg-blue-500 text-white font-extrabold px-3 py-1.5 rounded-xl">
                    {lang === "uz" ? "Botga o'tish" : "Open Bot"}
                  </span>
                </a>
              </div>
            )}

            {activeTab === "settings" && (
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-slate-200">
                  ⚙️ {lang === "uz" ? "Sozlamalar & Profil" : "Settings & Profile"}
                </h3>
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
                  <p className="text-xs text-slate-400">
                    {lang === "uz" ? "Foydalanuvchi:" : "User:"}
                  </p>
                  <p className="font-bold text-sm">Sanjarbek Xabibullayev</p>
                  <p className="text-xs text-amber-400 font-bold pt-1">
                    ⚡ {userCredits} {lang === "uz" ? "Kredit" : "Credits"}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="w-full px-6 py-3 border-t border-white/10 backdrop-blur-lg bg-slate-900/75 z-30 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 sm:gap-4 bg-slate-950/80 px-4 py-2 rounded-2xl border border-white/10 mx-auto sm:mx-0 shadow-lg">
          <button
            type="button"
            onClick={() => setActiveTab("buy")}
            className="p-2.5 hover:bg-emerald-500/20 rounded-xl transition flex flex-col items-center gap-1"
          >
            <span className="text-lg">💳</span>
            <span className="text-[10px] text-emerald-300 font-bold">
              {lang === "uz" ? "To'lov" : "Payment"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("settings")}
            className="p-2.5 hover:bg-purple-500/20 rounded-xl transition flex flex-col items-center gap-1"
          >
            <span className="text-lg">⚙️</span>
            <span className="text-[10px] text-purple-300 font-bold">
              {lang === "uz" ? "Sozlamalar" : "Settings"}
            </span>
          </button>

          <a
            href="https://t.me/KidsAiMagicStudioBot"
            target="_blank"
            rel="noreferrer"
            className="p-2.5 hover:bg-blue-500/20 rounded-xl transition flex flex-col items-center gap-1"
          >
            <span className="text-lg">🤖</span>
            <span className="text-[10px] text-blue-300 font-bold">Telegram Bot</span>
          </a>
        </div>

        <div className="flex items-center gap-3 mx-auto sm:mx-0">
          <div className="text-right">
            <p className="text-[10px] text-slate-400 uppercase">
              {lang === "uz" ? "Mavjud Balans" : "Available Balance"}
            </p>
            <p className="text-sm font-extrabold text-amber-400">
              {userCredits} {lang === "uz" ? "Kredit" : "Credits"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab("buy")}
            className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold px-4 py-2.5 rounded-xl text-xs transition shadow-lg"
          >
            {lang === "uz" ? "+ Kredit Olish" : "+ Get Credits"}
          </button>
        </div>
      </footer>
    </div>
  );
}
