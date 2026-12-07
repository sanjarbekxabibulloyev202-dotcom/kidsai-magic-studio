"use client";

import React, { useState } from "react";

type Lang = "uz" | "en";

interface StoryPreset {
  id: number;
  titleUz: string;
  titleEn: string;
  sceneUz: string;
  sceneEn: string;
  promptEn: string;
}

const STORY_PRESETS: StoryPreset[] = [
  {
    id: 1,
    titleUz: "Kichik Ayiqchaning Sehrli O'rmoni",
    titleEn: "Little Bear's Magic Forest",
    sceneUz: "Yorqin quyosh nuri tushib turgan yashil o'rmonda kichik ayiqcha kamalak sari yo'l oladi.",
    sceneEn: "A cute baby bear sets off toward a rainbow in a sun-drenched green forest.",
    promptEn:
      "3d pixar style bright colorful scene for children's cartoon toon flix, cute baby bear with a tiny cap in a magical rainbow green forest, warm sunlight, cinematic lighting, 8k",
  },
  {
    id: 2,
    titleUz: "Yulduzlar Sari Kosmik Sayohat",
    titleEn: "Space Journey to the Stars",
    sceneUz: "Kichik kosmonavt bolakay rang-barang sayyoralar orasida quvnoq sayohat qiladi.",
    sceneEn: "A cheerful young explorer travels past colorful planets in friendly space.",
    promptEn:
      "3d animated children's story scene, friendly kid astronaut floating past colorful cute planets and smiling stars, vibrant blue and purple sky, pixar style, 8k",
  },
  {
    id: 3,
    titleUz: "Dengiz Tubidagi Qiziqarli Sarguzasht",
    titleEn: "Underwater Coral Adventure",
    sceneUz: "Marjon riflari orasida oltin baliqcha va quvnoq dengiz jonzotlari do'stlashadi.",
    sceneEn: "A golden fish and friendly sea creatures explore bright coral reefs together.",
    promptEn:
      "3d pixar style underwater children's animation, cute golden fish swimming near glowing colorful coral reef, sunbeams through clear ocean water, high detail, 8k",
  },
  {
    id: 4,
    titleUz: "Bulutlar Ustidagi Sehrli Qal'a",
    titleEn: "Castle Above the Clouds",
    sceneUz: "Oq bulutlar ustida joylashgan ertaknamo qal'ada quvnoq do'stlar uchrashadi.",
    sceneEn: "Friendly animal companions meet at a whimsical castle floating on soft clouds.",
    promptEn:
      "3d cartoon children's storybook illustration, magical castle on fluffy white clouds at golden hour, cute animal friends, warm pastel colors, pixar style, 8k",
  },
];

export default function Home() {
  const [lang, setLang] = useState<Lang>("uz");
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [userCredits, setUserCredits] = useState<number>(50);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  const [topic, setTopic] = useState<string>("");
  const [selectedPreset, setSelectedPreset] = useState<StoryPreset>(STORY_PRESETS[0]);
  const [generatedStory, setGeneratedStory] = useState<string | null>(null);
  const [generatedPrompt, setGeneratedPrompt] = useState<string>(STORY_PRESETS[0].promptEn);
  const [copied, setCopied] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleCreateStoryAndPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (userCredits < 2) {
      setStatusMessage(
        lang === "uz"
          ? "Kredit yetarli emas (2 Kredit kerak). '+ Kredit Olish' tugmasidan balansni to'ldiring."
          : "Not enough credits (2 Credits required). Top up via '+ Get Credits'."
      );
      return;
    }

    const cleanTopic = topic.trim() || (lang === "uz" ? selectedPreset.titleUz : selectedPreset.titleEn);
    setUserCredits((prev) => Math.max(0, prev - 2));

    if (lang === "uz") {
      setGeneratedStory(
        `«${cleanTopic}» mavzusida ertak ssenariysi tayyor: Bosh qahramon yangi do'stlari bilan qiyinchiliklarni birgalikda yengib, muhim saboq oladi. Video montaj uchun kadrlar ketma-ketligi va sahna tavsifi yaratildi.`
      );
      setGeneratedPrompt(
        `3d pixar style bright colorful children's animation scene inspired by "${cleanTopic}", cute expressive characters, magical environment, soft cinematic lighting, ultra detailed, 8k`
      );
    } else {
      setGeneratedStory(
        `Story outline ready for "${cleanTopic}": The main character teams up with new friends to solve a fun challenge and learns a positive lesson. Ready for scene breakdown and video editing.`
      );
      setGeneratedPrompt(
        `3d pixar style bright colorful children's animation scene inspired by "${cleanTopic}", cute expressive characters, magical environment, soft cinematic lighting, ultra detailed, 8k`
      );
    }
    setCopied(false);
  };

  const handleSelectPreset = (preset: StoryPreset) => {
    setSelectedPreset(preset);
    setTopic(lang === "uz" ? preset.titleUz : preset.titleEn);
    setGeneratedStory(lang === "uz" ? preset.sceneUz : preset.sceneEn);
    setGeneratedPrompt(preset.promptEn);
    setStatusMessage(null);
    setCopied(false);
  };

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between font-sans relative overflow-hidden">
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl pointer-events-none"></div>

      {/* HEADER */}
      <header className="w-full px-6 py-4 flex items-center justify-between border-b border-white/10 backdrop-blur-md bg-slate-900/60 z-20 gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-xl font-bold">
            🪄
          </div>
          <div>
            <h1 className="text-xl font-extrabold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              KidsAI Magic Studio
            </h1>
            <p className="text-xs text-slate-400">
              {lang === "uz"
                ? "Bolalar Ertaklari, Sahnalar va Kredit Tizimi"
                : "Children's Stories, Scene Prompts & Credits"}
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
      <main className="max-w-5xl mx-auto px-6 py-10 flex-1 flex flex-col items-center z-10 w-full">
        <div className="text-center max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-4">
            <span>
              {lang === "uz"
                ? "✨ O'zbek & Ingliz tillarida • Ssenariy va Rasm Prompt Studiyasi"
                : "✨ Bilingual UZ & EN • Story & Scene Prompt Studio"}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-3 bg-gradient-to-r from-white via-slate-200 to-purple-200 bg-clip-text text-transparent leading-tight">
            {lang === "uz"
              ? "Bolalar Uchun 3D Hikoya va Sahna Promptlari!"
              : "3D Children's Stories & Scene Prompts!"}
          </h2>

          <p className="text-slate-400 text-sm sm:text-base">
            {lang === "uz"
              ? "Mavzu kiriting yoki tayyor shablonlardan tanlang — har bir yaratish 2 Kredit sarflaydi."
              : "Enter a topic or pick a preset — each generation uses 2 Credits."}
          </p>
        </div>

        {/* TAYYOR SHABLONLAR */}
        <div className="w-full max-w-3xl grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {STORY_PRESETS.map((preset) => {
            const active = selectedPreset.id === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className={`p-4 rounded-2xl border text-left transition ${
                  active
                    ? "bg-purple-950/50 border-purple-400/70"
                    : "bg-slate-900/80 border-white/10 hover:border-purple-500/40"
                }`}
              >
                <p className="text-xs font-extrabold text-purple-300">
                  #{preset.id} • {lang === "uz" ? preset.titleUz : preset.titleEn}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  {lang === "uz" ? preset.sceneUz : preset.sceneEn}
                </p>
              </button>
            );
          })}
        </div>

        {/* FORMA */}
        <form onSubmit={handleCreateStoryAndPrompt} className="w-full max-w-2xl mb-6">
          <div className="relative flex items-center bg-slate-900/90 border-2 border-purple-500/40 focus-within:border-purple-400 rounded-2xl p-2 shadow-2xl">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder={
                lang === "uz"
                  ? "Masalan: Kichik ayiqchaning o'rmondagi sayohati..."
                  : "Example: Little bear's adventure in the magic forest..."
              }
              className="w-full bg-transparent px-4 py-3 text-white placeholder-slate-500 focus:outline-none text-sm sm:text-base"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold px-5 py-3 rounded-xl transition flex items-center gap-2 shrink-0 text-sm"
            >
              <span>{lang === "uz" ? "Yaratish" : "Generate"}</span>
              <span className="text-xs bg-black/30 px-2 py-0.5 rounded-full text-amber-300">
                2⚡
              </span>
            </button>
          </div>
        </form>

        {statusMessage && (
          <div className="w-full max-w-2xl mb-5 p-3.5 rounded-2xl bg-rose-950/60 border border-rose-500/40 text-xs text-rose-200 text-center">
            {statusMessage}
          </div>
        )}

        {/* NATIJA KARTASI */}
        {(generatedStory || generatedPrompt) && (
          <div className="w-full max-w-2xl bg-slate-900/90 border border-purple-500/30 rounded-3xl p-6 space-y-4 shadow-2xl">
            {generatedStory && (
              <div>
                <p className="text-xs font-extrabold text-purple-300 uppercase mb-1">
                  {lang === "uz" ? "Ssenariy / Tavsif" : "Story Outline"}
                </p>
                <p className="text-sm text-slate-200 leading-relaxed">{generatedStory}</p>
              </div>
            )}

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-emerald-300">
                  {lang === "uz" ? "3D Rasm / Video Prompt (EN)" : "3D Image / Video Prompt"}
                </span>
                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1 rounded-lg font-bold"
                >
                  {copied
                    ? lang === "uz"
                      ? "Nusxalandi ✓"
                      : "Copied ✓"
                    : lang === "uz"
                    ? "Nusxalash"
                    : "Copy"}
                </button>
              </div>
              <p className="text-xs text-slate-300 font-mono leading-relaxed break-words">
                {generatedPrompt}
              </p>
            </div>
          </div>
        )}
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
                <p className="text-xs text-slate-400">
                  {lang === "uz"
                    ? "Qulay usulni tanlang — Asakabank orqali yoki Telegram bot orqali."
                    : "Choose Asakabank checkout or Telegram bot."}
                </p>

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
