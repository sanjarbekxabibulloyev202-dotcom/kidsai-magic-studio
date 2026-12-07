"use client";

import React, { useRef, useState } from "react";

interface StoryAudio {
  id: string;
  title: string;
  category: string;
  duration: string;
  text: string;
}

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const AUDIO_STORIES: StoryAudio[] = [
  {
    id: "1",
    title: "Yulduzlar Sari Parvoz",
    category: "Bolalar qo'shig'i / Ertak",
    duration: "01:45",
    text: "Yulduzlar bilan birga, parvoz etamiz ko'kka. Sehrli osmonda bizni kutmoqda mo'jiza.",
  },
  {
    id: "2",
    title: "Shirin Uyqu Allasi",
    category: "Alla qo'shig'i",
    duration: "02:30",
    text: "Allayo-allo, oy chiqdi yorqin. Shirin tushlar ko'rib, uxlab qolgin tinch.",
  },
  {
    id: "3",
    title: "Kichik Ayiqchaning Sehrli O'rmon Sarguzashtlari",
    category: "Sarguzasht ertak",
    duration: "02:10",
    text: "Kichkina ayiqcha yashil o'rmonda quyoncha va kamalakni topib, quvnoq o'yin boshladi.",
  },
];

const LESSON_BANKS: Record<string, QuizQuestion[]> = {
  matematika: [
    {
      question: "O'rmonda 4 ta quyoncha sabzi yeyotgan edi. Ularga yana 3 ta quyoncha qo'shildi. Jami nechta quyoncha bo'ldi?",
      options: ["6 ta", "7 ta", "8 ta"],
      correctIndex: 1,
      explanation: "4 + 3 = 7 ta quyoncha bo'ladi!",
    },
    {
      question: "Ayiqchada 10 ta asal idishi bor edi, 4 tasini do'stlariga berdi. Nechta qoldi?",
      options: ["5 ta", "6 ta", "7 ta"],
      correctIndex: 1,
      explanation: "10 - 4 = 6 ta asal idishi qoldi.",
    },
  ],
  ingliz: [
    {
      question: "Ingliz tilida 'Quyon' (Rabbit) qaysi rasmga mos keladi?",
      options: ["🐇 Rabbit", "🐻 Bear", "🦊 Fox"],
      correctIndex: 0,
      explanation: "'Rabbit' — quyon degani.",
    },
    {
      question: "'Star' so'zining o'zbekcha ma'nosi nima?",
      options: ["Quyosh", "Yulduz", "Bulut"],
      correctIndex: 1,
      explanation: "'Star' — yulduz degani.",
    },
  ],
  tabiat: [
    {
      question: "Kamalakda nechta asosiy rang bo'ladi?",
      options: ["5 ta", "7 ta", "9 ta"],
      correctIndex: 1,
      explanation: "Kamalakda 7 ta rang bor.",
    },
    {
      question: "Qaysi hayvon qishda uzoq uyquga ketadi?",
      options: ["Ayiq", "Ot", "Tovuq"],
      correctIndex: 0,
      explanation: "Ayiq qishda uxlab dam oladi.",
    },
  ],
};

// O'zbekcha so'zlarni aniq inglizcha promptga o'girish
function translateUzbekToEnglishPrompt(input: string, mode: "avatar" | "scene"): string {
  const dictionary: Array<[RegExp, string]> = [
    [/\bayiqcha\b|\bayiq\b/gi, "cute brown teddy bear"],
    [/\bquyoncha\b|\bquyon\b/gi, "cute white rabbit"],
    [/\bmushukcha\b|\bmushuk\b/gi, "cute kitten"],
    [/\bkuchukcha\b|\bkuchuk\b|\bit\b/gi, "cute puppy"],
    [/\bsher\b/gi, "cute baby lion"],
    [/\btulki\b/gi, "cute orange fox"],
    [/\bbo'ri\b|\bbori\b/gi, "cute wolf cub"],
    [/\bot\b|\botcha\b/gi, "cute pony"],
    [/\bfil\b/gi, "cute baby elephant"],
    [/\bqush\b|\bqushcha\b/gi, "cute little bird"],
    [/\bsabzi\b/gi, "eating a fresh carrot"],
    [/\basal\b/gi, "honey pot"],
    [/\bo'rmon\b|\bormon\b/gi, "magical green forest"],
    [/\byulduz\b|\byulduzlar\b/gi, "glowing stars and night sky"],
    [/\boy\b/gi, "smiling crescent moon"],
    [/\bkamalak\b/gi, "colorful rainbow"],
    [/\bqizcha\b|\bqiz\b/gi, "cute little girl"],
    [/\bbolakay\b|\bbola\b/gi, "cute little boy"],
  ];

  let translated = input.toLowerCase();
  for (const [pattern, replacement] of dictionary) {
    translated = translated.replace(pattern, replacement);
  }

  if (mode === "avatar") {
    return `3d pixar style cute character avatar portrait, centered head and shoulders, ${translated}, clean soft background, big friendly eyes, high quality render`;
  }

  return `3d pixar style children storybook illustration, ${translated}, vibrant colors, warm lighting, high detail`;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [userCredits, setUserCredits] = useState<number>(50);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  // 1. AI Studio & Avatar state
  const [studioMode, setStudioMode] = useState<"avatar" | "scene">("avatar");
  const [promptText, setPromptText] = useState<string>("");
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [usedEnglishPrompt, setUsedEnglishPrompt] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [studioError, setStudioError] = useState<string | null>(null);

  // 2. Ta'lim Hub state
  const [lessonTopic, setLessonTopic] = useState<string>("matematika");
  const [customQuizPrompt, setCustomQuizPrompt] = useState<string>("");
  const [activeQuiz, setActiveQuiz] = useState<QuizQuestion | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [eduError, setEduError] = useState<string | null>(null);

  // 3. Sertifikat Maker state
  const [childName, setChildName] = useState<string>("");
  const [achievementTitle, setAchievementTitle] = useState<string>(
    "AI Ertak va Bilimlar Chempioni"
  );
  const [generatedCert, setGeneratedCert] = useState<{
    name: string;
    achievement: string;
    date: string;
  } | null>(null);
  const [certError, setCertError] = useState<string | null>(null);

  // 4. Audio & Allalar state
  const [stories, setStories] = useState<StoryAudio[]>(AUDIO_STORIES);
  const [selectedStory, setSelectedStory] = useState<StoryAudio>(AUDIO_STORIES[0]);
  const [customAudioPrompt, setCustomAudioPrompt] = useState<string>("");
  const [isPlayingMelody, setIsPlayingMelody] = useState<boolean>(false);
  const [audioNotice, setAudioNotice] = useState<string | null>(null);
  const [audioError, setAudioError] = useState<string | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const melodyTimerRef = useRef<number | null>(null);

  const handleGoogleLogin = () => {
    setIsLoggedIn(true);
  };

  const spendCredits = (cost: number, setErr: (msg: string | null) => void) => {
    setErr(null);
    if (userCredits < cost) {
      setErr(
        `Kredit yetarli emas (${cost} kredit kerak). Pastki o'ngdagi '+ Kredit Olish' orqali balansni to'ldiring.`
      );
      return false;
    }
    setUserCredits((prev) => Math.max(0, prev - cost));
    return true;
  };

  // 1. Avatar / Rasm generatsiya
  const handleGenerateImage = () => {
    setStudioError(null);
    const cleanPrompt = promptText.trim();
    if (!cleanPrompt) {
      setStudioError("Iltimos, avatar yoki rasm uchun so'z yozing (masalan: ayiq).");
      return;
    }
    if (!spendCredits(5, setStudioError)) return;

    setIsGenerating(true);
    const englishPrompt = translateUzbekToEnglishPrompt(cleanPrompt, studioMode);
    setUsedEnglishPrompt(englishPrompt);

    const encoded = encodeURIComponent(englishPrompt);
    const randomSeed = Math.floor(Math.random() * 100000);
    const imageUrl = `https://image.pollinations.ai/prompt/${encoded}?width=768&height=768&seed=${randomSeed}&nologo=true`;

    const img = new Image();
    img.onload = () => {
      setGeneratedImageUrl(imageUrl);
      setIsGenerating(false);
    };
    img.onerror = () => {
      setGeneratedImageUrl(imageUrl);
      setIsGenerating(false);
    };
    img.src = imageUrl;
  };

  // 2. Interaktiv dars / topishmoq yaratish
  const handleStartLesson = () => {
    setEduError(null);
    setSelectedAnswer(null);
    if (!spendCredits(3, setEduError)) return;

    const cleanCustom = customQuizPrompt.trim();
    if (cleanCustom) {
      setActiveQuiz({
        question: `"${cleanCustom}" mavzusida savol: Bolalar uchun eng muhim qoida qaysi?`,
        options: [
          "Do'stona va qiziquvchan bo'lish",
          "Shoshilib xato qilish",
          "Yordam so'ramaslik",
        ],
        correctIndex: 0,
        explanation: `"${cleanCustom}" bo'yicha qiziquvchanlik va do'stlik eng yaxshi natija beradi!`,
      });
      return;
    }

    const pool = LESSON_BANKS[lessonTopic] || LESSON_BANKS.matematika;
    const randomItem = pool[Math.floor(Math.random() * pool.length)];
    setActiveQuiz(randomItem);
  };

  // 3. Nomli sertifikat yaratish
  const handleCreateCertificate = () => {
    setCertError(null);
    const cleanName = childName.trim();
    if (!cleanName) {
      setCertError("Iltimos, farzandingiz ismini kiriting.");
      return;
    }
    if (!spendCredits(2, setCertError)) return;

    const today = new Date().toLocaleDateString("uz-UZ");
    setGeneratedCert({
      name: cleanName,
      achievement: achievementTitle.trim() || "AI Ertak va Bilimlar Chempioni",
      date: today,
    });
  };

  // 4. Mayin alla / ertak ohangi (Web Audio API)
  const stopAudioPlayback = () => {
    if (melodyTimerRef.current !== null) {
      window.clearInterval(melodyTimerRef.current);
      melodyTimerRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingMelody(false);
  };

  const playGentleLullabyMelody = (story: StoryAudio) => {
    stopAudioPlayback();
    setSelectedStory(story);
    setAudioNotice(
      "Qurilmada tabiiy o'zbekcha ovoz (TTS) cheklanganligi sababli mayin alla/ertak ohangi yoqildi va matn quyida ko'rsatildi."
    );

    try {
      const AudioContextClass =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      // Mayin pentatonik notalar (Hz)
      const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66];
      let step = 0;

      const playTone = (freq: number) => {
        if (!audioCtxRef.current) return;
        const now = audioCtxRef.current.currentTime;
        const osc = audioCtxRef.current.createOscillator();
        const gain = audioCtxRef.current.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.06, now + 0.15);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);

        osc.connect(gain);
        gain.connect(audioCtxRef.current.destination);

        osc.start(now);
        osc.stop(now + 1.15);
      };

      playTone(notes[0]);
      setIsPlayingMelody(true);

      melodyTimerRef.current = window.setInterval(() => {
        step = (step + 1) % notes.length;
        playTone(notes[step]);
      }, 950);
    } catch {
      setIsPlayingMelody(false);
    }
  };

  const handleGenerateCustomAudio = () => {
    setAudioError(null);
    const cleanTopic = customAudioPrompt.trim();
    if (!cleanTopic) {
      setAudioError("Ertak yoki alla mavzusini yozing (masalan: oy va yulduzlar allasi).");
      return;
    }
    if (!spendCredits(4, setAudioError)) return;

    const newStory: StoryAudio = {
      id: String(Date.now()),
      title: cleanTopic,
      category: "AI Ertak / Alla Matni",
      duration: "01:30",
      text: `Sehrli kechada "${cleanTopic}" haqida chiroyli ertak boshlanadi. Yulduzlar porlab, barcha bolalarga quvonch va shirin tushlar ulashadi.`,
    };

    setStories((prev) => [newStory, ...prev]);
    playGentleLullabyMelody(newStory);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between selection:bg-purple-500 selection:text-white font-sans relative overflow-hidden">
      {/* Background Decorative Glows */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl pointer-events-none"></div>

      {/* TOP HEADER */}
      <header className="w-full px-6 py-4 flex items-center justify-between border-b border-white/10 backdrop-blur-md bg-slate-900/60 z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-xl font-bold shadow-lg shadow-purple-500/30">
            🪄
          </div>
          <div>
            <h1 className="text-xl font-extrabold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              KidsAI Magic Studio
            </h1>
            <p className="text-xs text-slate-400">Bolalar uchun AI Ertak va Multfilmlar Portali</p>
          </div>
        </div>

        {/* TOP RIGHT: CREDITS & GOOGLE LOGIN */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-full border border-purple-500/30 shadow-inner">
            <span className="text-amber-400 text-sm font-semibold">⚡ Balans:</span>
            <span className="text-white font-bold text-base">{userCredits} Kredit</span>
          </div>

          {!isLoggedIn ? (
            <button
              onClick={handleGoogleLogin}
              className="flex items-center gap-2 bg-white text-slate-900 hover:bg-slate-100 px-4 py-2 rounded-xl font-bold text-sm transition-all duration-200 shadow-md hover:scale-105"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              Google bilan kirish
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-purple-600 flex items-center justify-center font-bold text-white border-2 border-purple-400">
                SX
              </div>
              <button
                onClick={() => setActiveTab("settings")}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                title="Sozlamalar"
              >
                ⚙️
              </button>
            </div>
          )}
        </div>
      </header>

      {/* MAIN HERO CONTENT */}
      <main className="max-w-6xl mx-auto px-6 py-12 flex-1 flex flex-col items-center justify-center text-center z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-6">
          <span>✨ Sehrli Sun'iy Intelekt Olamiga Xush Kelibsiz</span>
        </div>

        <h2 className="text-4xl sm:text-6xl font-black tracking-tight mb-6 bg-gradient-to-r from-white via-slate-200 to-purple-200 bg-clip-text text-transparent max-w-3xl leading-tight">
          Farzandingiz uchun ertak va multfilmlarni AI bilan yarating!
        </h2>

        <p className="text-slate-400 text-base sm:text-lg max-w-2xl mb-10">
          Quyidagi 4 ta bo'limdan birini tanlang yoki pastki menyu ikonkalarini bosib darhol foydalaning.
        </p>

        {/* QUICK ACCESS CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-5xl">
          <div
            onClick={() => setActiveTab("studio")}
            className="group p-6 rounded-3xl bg-gradient-to-b from-purple-900/40 to-slate-900/80 border border-purple-500/20 hover:border-purple-500/60 transition-all duration-300 cursor-pointer text-left hover:-translate-y-1 shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
              🎨
            </div>
            <h3 className="text-lg font-bold text-white mb-1">AI Studio & Avatar</h3>
            <p className="text-xs text-slate-400">3D va sehrli rasm hamda avatarlar yaratish</p>
          </div>

          <div
            onClick={() => setActiveTab("education")}
            className="group p-6 rounded-3xl bg-gradient-to-b from-blue-900/40 to-slate-900/80 border border-blue-500/20 hover:border-blue-500/60 transition-all duration-300 cursor-pointer text-left hover:-translate-y-1 shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
              🎓
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Ta'lim Hub</h3>
            <p className="text-xs text-slate-400">Interaktiv topishmoqlar va ta'limiy darslar</p>
          </div>

          <div
            onClick={() => setActiveTab("certificate")}
            className="group p-6 rounded-3xl bg-gradient-to-b from-pink-900/40 to-slate-900/80 border border-pink-500/20 hover:border-pink-500/60 transition-all duration-300 cursor-pointer text-left hover:-translate-y-1 shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-pink-500/20 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
              📜
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Sertifikat Maker</h3>
            <p className="text-xs text-slate-400">Nomli rag'batlantiruvchi sehrli diplomlar</p>
          </div>

          <div
            onClick={() => setActiveTab("audio")}
            className="group p-6 rounded-3xl bg-gradient-to-b from-amber-900/40 to-slate-900/80 border border-amber-500/20 hover:border-amber-500/60 transition-all duration-300 cursor-pointer text-left hover:-translate-y-1 shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
              🎵
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Audio & Allalar</h3>
            <p className="text-xs text-slate-400">Ertak/alla matnlari va mayin ohangli pleer</p>
          </div>
        </div>
      </main>

      {/* POPUP / MODAL WINDOWS */}
      {activeTab && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-purple-500/40 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative my-auto max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => {
                stopAudioPlayback();
                setActiveTab(null);
              }}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center"
            >
              ✕
            </button>

            {/* 1. AI STUDIO & AVATAR */}
            {activeTab === "studio" && (
              <div>
                <h3 className="text-2xl font-bold text-purple-400 mb-2">🎨 AI Studio & Avatar Generator</h3>
                <p className="text-slate-300 text-sm mb-3">
                  Rejimni tanlang va qahramonni yozing (masalan: <span className="text-purple-300 font-semibold">ayiq</span>).
                </p>

                <div className="flex gap-2 mb-3">
                  <button
                    onClick={() => setStudioMode("avatar")}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition ${
                      studioMode === "avatar"
                        ? "bg-purple-600 border-purple-400 text-white"
                        : "bg-slate-950 border-slate-700 text-slate-300"
                    }`}
                  >
                    🧸 Avatar (Portret)
                  </button>
                  <button
                    onClick={() => setStudioMode("scene")}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition ${
                      studioMode === "scene"
                        ? "bg-pink-600 border-pink-400 text-white"
                        : "bg-slate-950 border-slate-700 text-slate-300"
                    }`}
                  >
                    🌄 Ertak Sahna Rasmi
                  </button>
                </div>

                <textarea
                  value={promptText}
                  onChange={(e) => setPromptText(e.target.value)}
                  className="w-full h-24 bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm mb-3 text-white"
                  placeholder="Masalan: ayiq yoki quyoncha sabzi yeyayotgani..."
                />

                {studioError && (
                  <p className="text-rose-400 text-xs mb-3 font-medium">{studioError}</p>
                )}

                <button
                  onClick={handleGenerateImage}
                  disabled={isGenerating}
                  className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 disabled:opacity-60 rounded-xl font-bold hover:opacity-90 transition"
                >
                  {isGenerating
                    ? "⏳ Yaratilmoqda..."
                    : studioMode === "avatar"
                    ? "Avatar Yaratish (5 Kredit)"
                    : "Rasm Generatsiya Qilish (5 Kredit)"}
                </button>

                {generatedImageUrl && (
                  <div className="mt-4 p-3 bg-slate-950 rounded-2xl border border-purple-500/30">
                    <img
                      src={generatedImageUrl}
                      alt={promptText || "Yaratilgan avatar/rasm"}
                      className="w-full h-64 object-cover rounded-xl mb-2"
                    />
                    <p className="text-xs text-white font-semibold">So'rov: {promptText}</p>
                    {usedEnglishPrompt && (
                      <p className="text-[11px] text-slate-400 mt-1 break-words">
                        AI prompt: {usedEnglishPrompt}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* 2. TA'LIM HUB */}
            {activeTab === "education" && (
              <div>
                <h3 className="text-2xl font-bold text-blue-400 mb-2">🎓 Ta'lim Hub (Interaktiv)</h3>
                <p className="text-slate-300 text-sm mb-4">
                  Fan yo'nalishini tanlang yoki mavzu yozib interaktiv savol-javob boshlang.
                </p>

                <div className="flex gap-2 mb-3 flex-wrap">
                  {[
                    { key: "matematika", label: "🔢 Matematika" },
                    { key: "ingliz", label: "🔤 Ingliz tili" },
                    { key: "tabiat", label: "🌿 Tabiat" },
                  ].map((item) => (
                    <button
                      key={item.key}
                      onClick={() => setLessonTopic(item.key)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                        lessonTopic === item.key
                          ? "bg-blue-600 border-blue-400 text-white"
                          : "bg-slate-950 border-slate-700 text-slate-300 hover:border-slate-500"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={customQuizPrompt}
                  onChange={(e) => setCustomQuizPrompt(e.target.value)}
                  placeholder="Ixtiyoriy mavzu (masalan: sayyoralar yoki hayvonlar)..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm mb-3 text-white"
                />

                {eduError && (
                  <p className="text-rose-400 text-xs mb-3 font-medium">{eduError}</p>
                )}

                <button
                  onClick={handleStartLesson}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-sm transition mb-4"
                >
                  Interaktiv Savol Yaratish (3 Kredit)
                </button>

                {activeQuiz && (
                  <div className="p-4 bg-slate-950 rounded-2xl border border-blue-500/30 space-y-3">
                    <p className="text-sm font-bold text-white">{activeQuiz.question}</p>
                    <div className="space-y-2">
                      {activeQuiz.options.map((opt, idx) => (
                        <button
                          key={opt}
                          onClick={() => setSelectedAnswer(idx)}
                          className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold border transition ${
                            selectedAnswer === idx
                              ? idx === activeQuiz.correctIndex
                                ? "bg-emerald-600/30 border-emerald-400 text-emerald-200"
                                : "bg-rose-600/30 border-rose-400 text-rose-200"
                              : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {selectedAnswer !== null && (
                      <p className="text-xs text-blue-300 font-medium pt-1">
                        {selectedAnswer === activeQuiz.correctIndex ? "✅ To'g'ri! " : "💡 Javob: "}
                        {activeQuiz.explanation}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* 3. SERTIFIKAT MAKER */}
            {activeTab === "certificate" && (
              <div>
                <h3 className="text-2xl font-bold text-pink-400 mb-2">📜 Nomli Sertifikat Maker</h3>
                <p className="text-slate-300 text-sm mb-4">
                  Farzandingiz ismini va yutug'ini kiriting — tayyor sertifikat yaratiladi.
                </p>

                <input
                  type="text"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder="Farzandingiz ismi (masalan: Saodatjon)"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm mb-3 text-white"
                />

                <input
                  type="text"
                  value={achievementTitle}
                  onChange={(e) => setAchievementTitle(e.target.value)}
                  placeholder="Yutuq nomi"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm mb-3 text-white"
                />

                {certError && (
                  <p className="text-rose-400 text-xs mb-3 font-medium">{certError}</p>
                )}

                <button
                  onClick={handleCreateCertificate}
                  className="w-full py-3 bg-pink-600 hover:bg-pink-500 rounded-xl font-bold text-sm transition mb-4"
                >
                  Sertifikat Yaratish (2 Kredit)
                </button>

                {generatedCert && (
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-500/20 via-pink-500/20 to-purple-600/20 border-2 border-amber-400/50 text-center space-y-2">
                    <p className="text-[11px] uppercase tracking-widest text-amber-300 font-bold">
                      ✨ KidsAI Magic Studio Sertifikati ✨
                    </p>
                    <p className="text-xl font-black text-white">{generatedCert.name}</p>
                    <p className="text-xs text-slate-200">{generatedCert.achievement} uchun taqdirlanadi</p>
                    <p className="text-[11px] text-slate-400 pt-1">Sana: {generatedCert.date}</p>
                  </div>
                )}
              </div>
            )}

            {/* 4. AUDIO & ALLALAR */}
            {activeTab === "audio" && (
              <div>
                <h3 className="text-2xl font-bold text-amber-400 mb-2">🎵 AI Audioteka & Allalar</h3>
                <p className="text-slate-300 text-sm mb-3">
                  Tayyor ertak/allani tanlang yoki yangi mavzu yarating.
                </p>

                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={customAudioPrompt}
                    onChange={(e) => setCustomAudioPrompt(e.target.value)}
                    placeholder="Yangi ertak/alla mavzusi..."
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                  />
                  <button
                    onClick={handleGenerateCustomAudio}
                    className="px-3 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs transition shrink-0"
                  >
                    + Yaratish (4 Kr)
                  </button>
                </div>

                {audioError && (
                  <p className="text-rose-400 text-xs mb-3 font-medium">{audioError}</p>
                )}

                {audioNotice && (
                  <p className="text-[11px] text-amber-200/90 bg-amber-500/10 border border-amber-500/20 rounded-xl p-2.5 mb-3">
                    {audioNotice}
                  </p>
                )}

                <div className="space-y-2 mb-4 max-h-40 overflow-y-auto pr-1">
                  {stories.map((story) => (
                    <div
                      key={story.id}
                      onClick={() => playGentleLullabyMelody(story)}
                      className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between transition ${
                        selectedStory.id === story.id
                          ? "bg-amber-500/20 border-amber-400/60"
                          : "bg-slate-950 border-slate-800 hover:border-slate-700"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-bold text-white">{story.title}</p>
                        <p className="text-xs text-slate-400">
                          {story.category} • {story.duration}
                        </p>
                      </div>
                      <span className="text-lg">🎵</span>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-slate-950 rounded-2xl border border-amber-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold text-amber-300">{selectedStory.title}</span>
                    <span className="text-xs text-slate-400">{selectedStory.duration}</span>
                  </div>
                  <p className="text-xs text-slate-200 mb-3 leading-relaxed">{selectedStory.text}</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => playGentleLullabyMelody(selectedStory)}
                      className="flex-1 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs transition"
                    >
                      {isPlayingMelody ? "🎶 Mayin Ohang Yangramoqda..." : "▶️ Mayin Ohangni Yoqish"}
                    </button>
                    <button
                      onClick={stopAudioPlayback}
                      className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl text-xs transition"
                    >
                      ⏹ To'xtatish
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SOZLAMALAR */}
            {activeTab === "settings" && (
              <div>
                <h3 className="text-2xl font-bold text-slate-200 mb-2">⚙️ Sozlamalar & Profil</h3>
                <p className="text-slate-400 text-sm mb-4">Kreditlaringiz va hisob sozlamalari.</p>
                <div className="bg-slate-950 p-4 rounded-xl mb-4 border border-slate-800">
                  <p className="text-xs text-slate-400">Joriy foydalanuvchi:</p>
                  <p className="font-bold text-sm">Sanjarbek Xabibullayev</p>
                  <p className="text-xs text-purple-400 mt-2">Kredit Balansi: {userCredits} Kredit</p>
                </div>
              </div>
            )}

            {/* KREDIT OLISH */}
            {activeTab === "buy" && (
              <div>
                <h3 className="text-2xl font-bold text-emerald-400 mb-2">💎 Kredit Balansini To'ldirish</h3>
                <p className="text-slate-300 text-sm mb-4">O'zingizga qulay to'lov usulini tanlang:</p>

                <div className="space-y-3">
                  <a
                    href="https://kidsai-magic-studio.vercel.app"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-4 bg-emerald-600/20 border border-emerald-500/40 rounded-2xl hover:bg-emerald-600/30 transition"
                  >
                    <div>
                      <p className="font-bold text-sm text-emerald-300">🇺🇿 Asakabank Checkout (So'm)</p>
                      <p className="text-xs text-slate-400">Uzcard / Humo orqali to'lov</p>
                    </div>
                    <span className="text-xs bg-emerald-500 text-slate-950 font-extrabold px-2 py-1 rounded">
                      Xarid qilish
                    </span>
                  </a>

                  <a
                    href="https://t.me/KidsAiMagicStudioBot"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-4 bg-blue-600/20 border border-blue-500/40 rounded-2xl hover:bg-blue-600/30 transition"
                  >
                    <div>
                      <p className="font-bold text-sm text-blue-300">💳 Visa $10 USD (Telegram Bot)</p>
                      <p className="text-xs text-slate-400">50 Kredit avtomatik qo'shiladi</p>
                    </div>
                    <span className="text-xs bg-blue-500 text-white font-extrabold px-2 py-1 rounded">
                      Botga o'tish
                    </span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* BOTTOM FIXED DOCK BAR & BALANCE */}
      <footer className="w-full px-6 py-3 border-t border-white/10 backdrop-blur-lg bg-slate-900/80 z-30 flex flex-wrap items-center justify-between gap-4">
        {/* LEFT / CENTER: BOTTOM NAVIGATION ICONS */}
        <div className="flex items-center gap-2 sm:gap-4 bg-slate-950/80 px-4 py-2 rounded-2xl border border-white/10 mx-auto sm:mx-0 shadow-lg">
          <button
            onClick={() => setActiveTab("studio")}
            className="p-3 hover:bg-purple-500/20 rounded-xl transition flex flex-col items-center gap-1 group"
            title="AI Studio"
          >
            <span className="text-xl group-hover:scale-125 transition-transform">🎨</span>
            <span className="text-[10px] text-slate-400 font-medium">Studio</span>
          </button>

          <button
            onClick={() => setActiveTab("education")}
            className="p-3 hover:bg-blue-500/20 rounded-xl transition flex flex-col items-center gap-1 group"
            title="Ta'lim Hub"
          >
            <span className="text-xl group-hover:scale-125 transition-transform">🎓</span>
            <span className="text-[10px] text-slate-400 font-medium">Ta'lim</span>
          </button>

          <button
            onClick={() => setActiveTab("certificate")}
            className="p-3 hover:bg-pink-500/20 rounded-xl transition flex flex-col items-center gap-1 group"
            title="Sertifikat Maker"
          >
            <span className="text-xl group-hover:scale-125 transition-transform">📜</span>
            <span className="text-[10px] text-slate-400 font-medium">Sertifikat</span>
          </button>

          <button
            onClick={() => setActiveTab("audio")}
            className="p-3 hover:bg-amber-500/20 rounded-xl transition flex flex-col items-center gap-1 group"
            title="Audio & Allalar"
          >
            <span className="text-xl group-hover:scale-125 transition-transform">🎵</span>
            <span className="text-[10px] text-slate-400 font-medium">Audio</span>
          </button>
        </div>

        {/* RIGHT: BOTTOM BALANCE & BUY CREDITS BUTTON */}
        <div className="flex items-center gap-3 mx-auto sm:mx-0">
          <div className="text-right">
            <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Mavjud Balans</p>
            <p className="text-sm font-extrabold text-amber-400">{userCredits} Kredit</p>
          </div>
          <button
            onClick={() => setActiveTab("buy")}
            className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold px-4 py-2.5 rounded-xl text-xs transition shadow-lg shadow-emerald-500/20 hover:scale-105"
          >
            + Kredit Olish
          </button>
        </div>
      </footer>
    </div>
  );
}
