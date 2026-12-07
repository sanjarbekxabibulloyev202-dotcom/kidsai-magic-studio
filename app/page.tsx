"use client";

import React, { useState } from "react";

type Lang = "uz" | "en";
type AspectRatio = "9:16" | "16:9";

interface VideoShot {
  shotNumber: number;
  duration: string;
  visualUz: string;
  visualEn: string;
  voiceoverUz: string;
  voiceoverEn: string;
  aiPrompt: string;
}

function buildVideoShots(
  topic: string,
  ratio: AspectRatio,
  lang: Lang
): VideoShot[] {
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

export default function Home() {
  const [lang, setLang] = useState<Lang>("uz");
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [userCredits, setUserCredits] = useState<number>(50);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  const [topic, setTopic] = useState<string>("Kichik ayiqchaning kosmik sayohati");
  const [platform, setPlatform] = useState<"YouTube" | "Instagram" | "TikTok">("TikTok");
  const [ratio, setRatio] = useState<AspectRatio>("9:16");
  const [shots, setShots] = useState<VideoShot[]>(() =>
    buildVideoShots("Kichik ayiqchaning kosmik sayohati", "9:16", "uz")
  );
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const handlePlatformChange = (nextPlatform: "YouTube" | "Instagram" | "TikTok") => {
    setPlatform(nextPlatform);
    const nextRatio: AspectRatio = nextPlatform === "YouTube" ? "16:9" : "9:16";
    setRatio(nextRatio);
    const cleanTopic = topic.trim() || "Kichik ayiqchaning kosmik sayohati";
    setShots(buildVideoShots(cleanTopic, nextRatio, lang));
  };

  const handleGenerateVideoPack = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    setCopiedIndex(null);

    if (userCredits < 2) {
      setNotice(
        lang === "uz"
          ? "Video paket yaratish uchun 2 Kredit kerak. Pastdagi '+ Kredit Olish' orqali balansni to'ldiring."
          : "Generating a video pack requires 2 Credits. Top up via '+ Get Credits' below."
      );
      return;
    }

    const cleanTopic =
      topic.trim() ||
      (lang === "uz" ? "Qiziqarli qisqa video" : "Engaging short video");

    setIsGenerating(true);
    try {
      const res = await fetch("/api/generate-video", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: cleanTopic,
          platform,
          ratio,
        }),
      });
      const data = await res.json();
      setUserCredits((prev) => Math.max(0, prev - 2));
      if (Array.isArray(data?.shots) && data.shots.length > 0) {
        setShots(data.shots);
      } else {
        setShots(buildVideoShots(cleanTopic, ratio, lang));
      }
    } catch {
      setUserCredits((prev) => Math.max(0, prev - 2));
      setShots(buildVideoShots(cleanTopic, ratio, lang));
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyPrompt = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(idx);
      setTimeout(() => setCopiedIndex(null), 1800);
    } catch {
      setCopiedIndex(null);
    }
  };

  const handleDownloadScript = () => {
    const cleanTopic = topic.trim() || "Video Script";
    const lines: string[] = [
      `Platform: ${platform} (${ratio})`,
      `Topic: ${cleanTopic}`,
      `========================================`,
      ...shots.flatMap((s) => [
        `Shot #${s.shotNumber} [${s.duration}]`,
        `Visual: ${lang === "uz" ? s.visualUz : s.visualEn}`,
        `Voiceover: ${lang === "uz" ? s.voiceoverUz : s.voiceoverEn}`,
        `AI Prompt: ${s.aiPrompt}`,
        `----------------------------------------`,
      ]),
    ];

    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${platform.toLowerCase()}-video-pack.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between font-sans relative overflow-hidden">
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl pointer-events-none"></div>

      {/* HEADER */}
      <header className="w-full px-6 py-4 flex items-center justify-between border-b border-white/10 backdrop-blur-md bg-slate-900/60 z-20 gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-xl font-bold">
            🎬
          </div>
          <div>
            <h1 className="text-xl font-extrabold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              KidsAI Magic Studio
            </h1>
            <p className="text-xs text-slate-400">
              {lang === "uz"
                ? "YouTube, Instagram & TikTok Video Ssenariy va Prompt Studiyasi"
                : "YouTube, Instagram & TikTok Video Script & Prompt Studio"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center bg-slate-800/90 p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setLang("uz")}
              className={`px-2.5 py-1 rounded-lg text-xs font-extrabold ${
                lang === "uz" ? "bg-purple-600 text-white" : "text-slate-400"
              }`}
            >
              UZ
            </button>
            <button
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
            <span className="text-white font-bold text-base">
              {userCredits} {lang === "uz" ? "Kredit" : "Credits"}
            </span>
          </div>

          {!isLoggedIn ? (
            <button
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
                onClick={() => setActiveTab("settings")}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
              >
                ⚙️
              </button>
            </div>
          )}
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-5xl mx-auto px-6 py-8 flex-1 flex flex-col items-center z-10 w-full space-y-6">
        <div className="text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-3">
            <span>
              {lang === "uz"
                ? "📱 YouTube Shorts • Instagram Reels • TikTok uchun Tayyor Kadrlar"
                : "📱 Ready Shots for YouTube Shorts • Instagram Reels • TikTok"}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-2 bg-gradient-to-r from-white via-slate-200 to-purple-200 bg-clip-text text-transparent leading-tight">
            {lang === "uz"
              ? "Qisqa Videolar Uchun Ssenariy va AI Prompt Generatori"
              : "Short-Form Video Script & AI Prompt Generator"}
          </h2>

          <p className="text-slate-400 text-sm sm:text-base">
            {lang === "uz"
              ? "Platformani tanlang, mavzu yozing — 4 ta kadr, diktor matni va AI video promptlar tayyor bo'ladi."
              : "Pick a platform and topic to get 4 timed shots, voiceover lines, and AI prompts."}
          </p>
        </div>

        {/* PLATFORM + FORMAT TANLASH */}
        <div className="w-full flex flex-wrap items-center justify-between gap-3 bg-slate-900/90 border border-white/10 p-4 rounded-2xl">
          <div className="flex items-center gap-2 flex-wrap">
            {(["TikTok", "Instagram", "YouTube"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handlePlatformChange(item)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
                  platform === item
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-bold">
              {lang === "uz" ? "Format:" : "Aspect:"}
            </span>
            <span className="text-xs font-extrabold px-3 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              {ratio} {ratio === "9:16" ? "(Reels / Shorts / TikTok)" : "(YouTube)"}
            </span>
          </div>
        </div>

        {/* MAVZU KIRITISH FORMASI */}
        <form onSubmit={handleGenerateVideoPack} className="w-full">
          <div className="flex flex-col sm:flex-row gap-2.5 bg-slate-900/90 border-2 border-purple-500/40 focus-within:border-purple-400 rounded-2xl p-2 shadow-2xl">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder={
                lang === "uz"
                  ? "Video mavzusini yozing (masalan: Mushuklar haqida kulgili 20 soniyalik video)..."
                  : "Enter video topic (e.g., Funny 20-second cat story for Reels)..."
              }
              className="flex-1 bg-transparent px-4 py-3 text-white placeholder-slate-500 focus:outline-none text-sm sm:text-base"
            />
            <button
              type="submit"
              disabled={isGenerating}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-60 text-white font-bold px-5 py-3 rounded-xl transition flex items-center justify-center gap-2 shrink-0 text-sm"
            >
              <span>
                {isGenerating
                  ? lang === "uz"
                    ? "Yaratilmoqda..."
                    : "Generating..."
                  : lang === "uz"
                  ? "Video Paket Yaratish"
                  : "Generate Video Pack"}
              </span>
              <span className="text-xs bg-black/30 px-2 py-0.5 rounded-full text-amber-300">
                2⚡
              </span>
            </button>
          </div>
        </form>

        {notice && (
          <div className="w-full p-3.5 rounded-2xl bg-rose-950/60 border border-rose-500/40 text-xs text-rose-200 text-center">
            {notice}
          </div>
        )}

        {/* YUKLAB OLISH TUGMASI */}
        <div className="w-full flex items-center justify-between gap-2 flex-wrap">
          <span className="text-xs font-extrabold text-slate-300">
            {lang === "uz"
              ? `${platform} (${ratio}) uchun ${shots.length} ta kadr tayyor`
              : `${shots.length} shots ready for ${platform} (${ratio})`}
          </span>
          <button
            type="button"
            onClick={handleDownloadScript}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-white/10 text-xs font-extrabold text-emerald-300"
          >
            ⬇️ {lang === "uz" ? "Ssenariyni (.TXT) Yuklab Olish" : "Download Script (.TXT)"}
          </button>
        </div>

        {/* KADRLAR RO'YXATI */}
        <section className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          {shots.map((shot, idx) => (
            <div
              key={shot.shotNumber}
              className="p-5 rounded-3xl bg-slate-900/90 border border-white/10 space-y-3 shadow-xl flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-purple-300">
                    {lang === "uz" ? `${shot.shotNumber}-Kadr` : `Shot #${shot.shotNumber}`} •{" "}
                    {shot.duration}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyPrompt(shot.aiPrompt, idx)}
                    className="text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-200 px-2.5 py-1 rounded-lg font-bold"
                  >
                    {copiedIndex === idx
                      ? lang === "uz"
                        ? "Nusxalandi ✓"
                        : "Copied ✓"
                      : lang === "uz"
                      ? "Promptni nusxalash"
                      : "Copy Prompt"}
                  </button>
                </div>

                <p className="text-xs text-slate-200 leading-relaxed">
                  <strong className="text-emerald-300">
                    {lang === "uz" ? "Kadr: " : "Visual: "}
                  </strong>
                  {lang === "uz" ? shot.visualUz : shot.visualEn}
                </p>

                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong className="text-amber-300">
                    {lang === "uz" ? "Matn / Ovoz: " : "Voiceover: "}
                  </strong>
                  {lang === "uz" ? shot.voiceoverUz : shot.voiceoverEn}
                </p>
              </div>

              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800">
                <p className="text-[11px] font-mono text-slate-400 break-words">
                  {shot.aiPrompt}
                </p>
              </div>
            </div>
          ))}
        </section>
      </main>

      {/* MODALS: TO'LOV VA SOZLAMALAR */}
      {activeTab && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-purple-500/40 rounded-3xl p-6 max-w-lg w-full shadow-2xl relative my-auto">
            <button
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
                      🇺🇿 Asakabank Checkout (So'm)
                    </p>
                    <p className="text-xs text-slate-400">Uzcard / Humo orqali to'lov</p>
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
              <div>
                <h3 className="text-2xl font-bold text-slate-200 mb-2">
                  ⚙️ {lang === "uz" ? "Sozlamalar & Profil" : "Settings & Profile"}
                </h3>
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
                  <p className="text-xs text-slate-400">
                    {lang === "uz" ? "Joriy foydalanuvchi:" : "Current user:"}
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
      <footer className="w-full px-6 py-3 border-t border-white/10 backdrop-blur-lg bg-slate-900/80 z-30 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 sm:gap-4 bg-slate-950/80 px-4 py-2 rounded-2xl border border-white/10 mx-auto sm:mx-0 shadow-lg">
          <button
            onClick={() => setActiveTab("buy")}
            className="p-3 hover:bg-emerald-500/20 rounded-xl transition flex flex-col items-center gap-1"
          >
            <span className="text-xl">💳</span>
            <span className="text-[10px] text-emerald-300 font-bold">
              {lang === "uz" ? "To'lov" : "Payment"}
            </span>
          </button>

          <a
            href="https://t.me/KidsAiMagicStudioBot"
            target="_blank"
            rel="noreferrer"
            className="p-3 hover:bg-blue-500/20 rounded-xl transition flex flex-col items-center gap-1"
          >
            <span className="text-xl">🤖</span>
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
