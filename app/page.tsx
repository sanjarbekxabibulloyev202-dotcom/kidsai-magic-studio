"use client";

import React, { useRef, useState } from "react";

type Lang = "uz" | "en";
type CertTheme = "gold" | "magic" | "sky";

interface SongTrack {
  id: string;
  title: string;
  styleLabel: string;
  duration: string;
  lyricsEn: string;
  notes: number[];
  tempoMs: number;
  waveType: OscillatorType;
}

interface QuizQuestion {
  questionUz: string;
  questionEn: string;
  optionsUz: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationUz: string;
  explanationEn: string;
}

const DEFAULT_SONGS: SongTrack[] = [
  {
    id: "1",
    title: "Twinkle Star Rocket",
    styleLabel: "Upbeat Kids Pop (EN)",
    duration: "01:45",
    lyricsEn:
      "Up so high among the stars,\nZooming past the moon and Mars!\nSing a happy, shiny song,\nLittle dreamers come along!",
    notes: [392.0, 440.0, 523.25, 587.33, 659.25, 587.33, 523.25, 440.0],
    tempoMs: 520,
    waveType: "triangle",
  },
  {
    id: "2",
    title: "Moonlight Sleep Lullaby",
    styleLabel: "Soft Lullaby (EN)",
    duration: "02:20",
    lyricsEn:
      "Softly now the moon is bright,\nWhispering goodnight, goodnight.\nClose your eyes and drift away,\nSweetest dreams until new day.",
    notes: [261.63, 220.0, 246.94, 196.0, 220.0, 196.0, 174.61, 196.0],
    tempoMs: 980,
    waveType: "sine",
  },
  {
    id: "3",
    title: "Happy Bear & Friends",
    styleLabel: "Playful Adventure (EN)",
    duration: "02:05",
    lyricsEn:
      "Clap your hands and jump around,\nLaughing is the sweetest sound!\nIn the sunny meadow green,\nBest adventures ever seen!",
    notes: [329.63, 392.0, 440.0, 523.25, 493.88, 523.25, 440.0, 392.0],
    tempoMs: 580,
    waveType: "triangle",
  },
];

function buildEnglishSongFromPrompt(rawTopic: string): SongTrack {
  const topic = rawTopic.trim() || "Magic Adventure";
  const lower = topic.toLowerCase();
  const isSleepy = /sleep|lullaby|night|moon|dream|alla|uyqu/i.test(lower);

  const lyricsEn = isSleepy
    ? `Gentle breeze on "${topic}" night,\nSilver moon is shining bright.\nRest your head and breathe so slow,\nPeaceful dreams begin to grow.`
    : `Let's sing out loud for "${topic}" today,\nBright and joyful, hip hooray!\nStep by step and full of cheer,\nMagic wonders all are here!`;

  const notes = isSleepy
    ? [261.63, 220.0, 246.94, 196.0, 220.0, 196.0, 174.61, 196.0]
    : [349.23, 392.0, 440.0, 523.25, 587.33, 523.25, 440.0, 392.0];

  return {
    id: String(Date.now()),
    title: `${topic} (English AI Song)`,
    styleLabel: isSleepy ? "Calm English Lullaby" : "Energetic English Kids Song",
    duration: "01:50",
    lyricsEn,
    notes,
    tempoMs: isSleepy ? 950 : 540,
    waveType: isSleepy ? "sine" : "triangle",
  };
}

function generateCustomTestsForQuery(rawInput: string, count: number): QuizQuestion[] {
  const query = rawInput.trim() || "General Knowledge";
  const safeCount = Math.min(20, Math.max(10, count));

  const templates: Array<{
    qUz: (s: string, n: number) => string;
    qEn: (s: string, n: number) => string;
    optUz: (s: string, n: number) => string[];
    optEn: (s: string, n: number) => string[];
    expUz: (s: string, n: number) => string;
    expEn: (s: string, n: number) => string;
  }> = [
    {
      qUz: (s, n) => `${n}-savol ("${s}"): Ushbu savol/mavzuda eng aniq va to'g'ri yondashuv qaysi?`,
      qEn: (s, n) => `Q${n} ("${s}"): Which approach is most accurate for this topic/question?`,
      optUz: (s) => [
        `"${s}" bo'yicha aniq dalil va misol keltirish`,
        `"${s}" ni taxmin bilan o'tkazib yuborish`,
        "Savolni o'qimasdan javob berish",
      ],
      optEn: (s) => [
        `Giving clear facts and examples on "${s}"`,
        `Guessing "${s}" without checking`,
        "Answering without reading",
      ],
      expUz: (s) => `"${s}" mavzusida aniq misol va mantiq eng to'g'ri natija beradi.`,
      expEn: (s) => `Clear logic and examples on "${s}" give the best answer.`,
    },
    {
      qUz: (s, n) => `${n}-savol ("${s}"): "${s}" haqida bilimlarni amalda sinashning eng yaxshi yo'li nima?`,
      qEn: (s, n) => `Q${n} ("${s}"): What is the best way to test "${s}" in practice?`,
      optUz: (s) => [
        `"${s}" yuzasidan bosqichma-bosqich mashq qilish`,
        "Faqat yodlab, ma'nosini tushunmaslik",
        "Mashqni umuman bajarmaslik",
      ],
      optEn: (s) => [
        `Practicing "${s}" step by step`,
        "Memorizing without understanding",
        "Skipping practice altogether",
      ],
      expUz: (s) => `"${s}" ni bosqichma-bosqich mashq qilish bilimni mustahkamlaydi.`,
      expEn: (s) => `Step-by-step practice on "${s}" builds lasting skill.`,
    },
    {
      qUz: (s, n) => `${n}-savol ("${s}"): "${s}" yuzasidan xatoni topishda nimaga e'tibor qaratiladi?`,
      qEn: (s, n) => `Q${n} ("${s}"): What matters most when spotting mistakes in "${s}"?`,
      optUz: (s) => [
        `"${s}" shartini qayta tekshirish va sababini aniqlash`,
        "Xatoni yashirib qo'yish",
        "Hamma variantni birdan bosish",
      ],
      optEn: (s) => [
        `Re-checking "${s}" details and root cause`,
        "Hiding the mistake",
        "Clicking randomly",
      ],
      expUz: (s) => `"${s}" shartini tekshirish xatolarning oldini oladi.`,
      expEn: (s) => `Checking "${s}" details prevents mistakes.`,
    },
    {
      qUz: (s, n) => `${n}-savol ("${s}"): "${s}" ni boshqalarga sodda tushuntirish qanday bo'ladi?`,
      qEn: (s, n) => `Q${n} ("${s}"): How do you explain "${s}" simply to others?`,
      optUz: (s) => [
        `"${s}" ni oddiy so'zlar va hayotiy misol bilan tushuntirish`,
        "Murakkab atamalar bilan chalkashtirish",
        "Javob bermaslik",
      ],
      optEn: (s) => [
        `Using plain words and real examples for "${s}"`,
        "Using confusing jargon only",
        "Refusing to explain",
      ],
      expUz: (s) => `"${s}" ni sodda misol bilan tushuntirish mavzuni chuqur o'zlashtirishni ko'rsatadi.`,
      expEn: (s) => `Simple examples for "${s}" show true mastery.`,
    },
  ];

  const results: QuizQuestion[] = [];
  for (let i = 0; i < safeCount; i++) {
    const tpl = templates[i % templates.length];
    const num = i + 1;
    results.push({
      questionUz: tpl.qUz(query, num),
      questionEn: tpl.qEn(query, num),
      optionsUz: tpl.optUz(query, num),
      optionsEn: tpl.optEn(query, num),
      correctIndex: 0,
      explanationUz: tpl.expUz(query, num),
      explanationEn: tpl.expEn(query, num),
    });
  }
  return results;
}

function buildUniversalPrompt(input: string, mode: "avatar" | "scene"): string {
  const dictionary: Array<[RegExp, string]> = [
    [/\bayiq(cha)?\b/gi, "brown bear"],
    [/\bquyon(cha)?\b/gi, "white rabbit"],
    [/\bmushuk(cha)?\b/gi, "kitten"],
    [/\bkuchuk(cha)?\b/gi, "puppy"],
    [/\bolma\b/gi, "red apple"],
    [/\braketa\b/gi, "space rocket"],
    [/\bmashina\b/gi, "toy car"],
    [/\byulduz(lar)?\b/gi, "stars"],
    [/\boy\b/gi, "moon"],
  ];

  let subject = input.trim().toLowerCase();
  for (const [pattern, replacement] of dictionary) {
    subject = subject.replace(pattern, replacement);
  }

  return mode === "avatar"
    ? `${subject}, cute 3d cartoon character avatar, clean bright background`
    : `${subject}, cute 3d children storybook illustration, vibrant colors`;
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("uz");
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [userCredits, setUserCredits] = useState<number>(50);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  // Studio (Avatar & Rasm)
  const [studioMode, setStudioMode] = useState<"avatar" | "scene">("avatar");
  const [promptText, setPromptText] = useState<string>("");
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  // Ta'lim Hub (10–20 ta test)
  const [customQuizQuery, setCustomQuizQuery] = useState<string>("");
  const [testCount, setTestCount] = useState<number>(10);
  const [quizList, setQuizList] = useState<QuizQuestion[]>([]);
  const [quizIdx, setQuizIdx] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  // Sertifikat Maker + PNG yuklash
  const [childName, setChildName] = useState<string>("");
  const [achievementTitle, setAchievementTitle] = useState<string>("");
  const [certTheme, setCertTheme] = useState<CertTheme>("gold");
  const [generatedCert, setGeneratedCert] = useState<{
    name: string;
    achievement: string;
    date: string;
    theme: CertTheme;
  } | null>(null);

  // Ingliz tilidagi AI Qo'shiq / Alla yaratish
  const [songs, setSongs] = useState<SongTrack[]>(DEFAULT_SONGS);
  const [selectedSong, setSelectedSong] = useState<SongTrack>(DEFAULT_SONGS[0]);
  const [songTopicPrompt, setSongTopicPrompt] = useState<string>("");
  const [isPlayingSong, setIsPlayingSong] = useState<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const melodyTimerRef = useRef<number | null>(null);

  const stopSongPlayback = () => {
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
    setIsPlayingSong(false);
  };

  const playSongMelody = (track: SongTrack) => {
    stopSongPlayback();
    setSelectedSong(track);
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      const notes = track.notes;
      let step = 0;

      const playTone = (freq: number) => {
        if (!audioCtxRef.current) return;
        const now = audioCtxRef.current.currentTime;
        const osc = audioCtxRef.current.createOscillator();
        const gain = audioCtxRef.current.createGain();

        osc.type = track.waveType;
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.06, now + 0.12);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + track.tempoMs / 1000 + 0.08);

        osc.connect(gain);
        gain.connect(audioCtxRef.current.destination);

        osc.start(now);
        osc.stop(now + track.tempoMs / 1000 + 0.1);
      };

      playTone(notes[0]);
      setIsPlayingSong(true);

      melodyTimerRef.current = window.setInterval(() => {
        step = (step + 1) % notes.length;
        playTone(notes[step]);
      }, track.tempoMs);
    } catch {
      setIsPlayingSong(false);
    }
  };

  const speakEnglishLyrics = (track: SongTrack) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(track.lyricsEn.replace(/\n+/g, ". "));
    utter.lang = "en-US";
    utter.rate = 0.92;
    utter.pitch = 1.15;
    window.speechSynthesis.speak(utter);
  };

  const handleCreateEnglishSong = () => {
    if (!songTopicPrompt.trim() || userCredits < 4) return;
    setUserCredits((c) => Math.max(0, c - 4));
    const newSong = buildEnglishSongFromPrompt(songTopicPrompt);
    setSongs((prev) => [newSong, ...prev]);
    setSongTopicPrompt("");
    playSongMelody(newSong);
  };

  const handleGenerateImage = () => {
    if (!promptText.trim() || userCredits < 5) return;
    setUserCredits((c) => Math.max(0, c - 5));
    setIsGenerating(true);
    const englishPrompt = buildUniversalPrompt(promptText, studioMode);
    const seed = Math.floor(Math.random() * 100000);
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(
      englishPrompt
    )}?width=640&height=640&seed=${seed}&nologo=true`;
    setGeneratedImageUrl(url);
    setIsGenerating(false);
  };

  const handleStartCustomQuiz = () => {
    if (userCredits < 3) return;
    setUserCredits((c) => Math.max(0, c - 3));
    const list = generateCustomTestsForQuery(customQuizQuery, testCount);
    setQuizList(list);
    setQuizIdx(0);
    setSelectedAnswer(null);
  };

  const currentQuiz = quizList[quizIdx] || null;

  const handleCreateCertificate = () => {
    if (!childName.trim() || userCredits < 2) return;
    setUserCredits((c) => Math.max(0, c - 2));
    setGeneratedCert({
      name: childName.trim(),
      achievement:
        achievementTitle.trim() ||
        (lang === "uz" ? "AI Ertak va Bilimlar Chempioni" : "AI Story & Knowledge Champion"),
      date: new Date().toLocaleDateString(lang === "uz" ? "uz-UZ" : "en-US"),
      theme: certTheme,
    });
  };

  const downloadCertificatePng = () => {
    if (!generatedCert || typeof document === "undefined") return;
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const palette =
      generatedCert.theme === "magic"
        ? { bg1: "#3b0764", bg2: "#0f172a", border: "#f472b6", accent: "#f9a8d4" }
        : generatedCert.theme === "sky"
        ? { bg1: "#0c4a6e", bg2: "#0f172a", border: "#38bdf8", accent: "#7dd3fc" }
        : { bg1: "#451a03", bg2: "#0f172a", border: "#fbbf24", accent: "#fde68a" };

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, palette.bg1);
    grad.addColorStop(1, palette.bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 10;
    ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

    ctx.fillStyle = palette.accent;
    ctx.font = "bold 28px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("✨ KIDSAI MAGIC STUDIO RASMIY SERTIFIKATI ✨", 600, 150);

    ctx.fillStyle = "#e2e8f0";
    ctx.font = "25px sans-serif";
    ctx.fillText(
      lang === "uz" ? "Faxriy yorliq va sertifikat egasi:" : "Proudly presented to:",
      600,
      250
    );

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 62px sans-serif";
    ctx.fillText(generatedCert.name, 600, 355);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "28px sans-serif";
    ctx.fillText(`“${generatedCert.achievement}”`, 600, 460);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "22px sans-serif";
    ctx.fillText(
      `KidsAI Magic Studio • ${lang === "uz" ? "Sana" : "Date"}: ${generatedCert.date}`,
      600,
      675
    );

    const link = document.createElement("a");
    link.download = `${generatedCert.name.toLowerCase().replace(/\s+/g, "-")}-certificate.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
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
                ? "Bolalar uchun AI Ertak va Multfilmlar Portali"
                : "AI Fairy Tales & Cartoons Portal for Kids"}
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

      {/* HERO MAIN */}
      <main className="max-w-6xl mx-auto px-6 py-12 flex-1 flex flex-col items-center justify-center text-center z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-6">
          <span>
            {lang === "uz"
              ? "✨ Sehrli Sun'iy Intelekt Olamiga Xush Kelibsiz"
              : "✨ Welcome to the Magical AI World"}
          </span>
        </div>

        <h2 className="text-4xl sm:text-6xl font-black tracking-tight mb-6 bg-gradient-to-r from-white via-slate-200 to-purple-200 bg-clip-text text-transparent max-w-3xl leading-tight">
          {lang === "uz"
            ? "Farzandingiz uchun ertak, qo'shiq va testlarni AI bilan yarating!"
            : "Create fairy tales, English AI songs, and quizzes for kids!"}
        </h2>

        <p className="text-slate-400 text-base sm:text-lg max-w-2xl mb-10">
          {lang === "uz"
            ? "Quyidagi 4 ta bo'limdan birini tanlang yoki pastki menyu ikonkalarini bosib darhol foydalaning."
            : "Choose one of the 4 sections below or tap the bottom dock icons to start right away."}
        </p>

        {/* 4 ASOSIY BO'LIM KARTALARI */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-5xl">
          <div
            onClick={() => setActiveTab("studio")}
            className="p-6 rounded-3xl bg-gradient-to-b from-purple-900/40 to-slate-900/80 border border-purple-500/20 hover:border-purple-500/60 transition cursor-pointer text-left shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center text-2xl mb-4">
              🎨
            </div>
            <h3 className="text-lg font-bold text-white mb-1">
              {lang === "uz" ? "AI Studio & Avatar" : "AI Studio & Avatar"}
            </h3>
            <p className="text-xs text-slate-400">
              {lang === "uz" ? "3D va sehrli rasm hamda avatarlar" : "3D & magical images and avatars"}
            </p>
          </div>

          <div
            onClick={() => setActiveTab("education")}
            className="p-6 rounded-3xl bg-gradient-to-b from-blue-900/40 to-slate-900/80 border border-blue-500/20 hover:border-blue-500/60 transition cursor-pointer text-left shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center text-2xl mb-4">
              🎓
            </div>
            <h3 className="text-lg font-bold text-white mb-1">
              {lang === "uz" ? "Ta'lim Hub (10–20 Test)" : "Learning Hub (10–20 Tests)"}
            </h3>
            <p className="text-xs text-slate-400">
              {lang === "uz" ? "Istalgan savolga 10–20 ta test" : "10–20 tests for any topic/question"}
            </p>
          </div>

          <div
            onClick={() => setActiveTab("certificate")}
            className="p-6 rounded-3xl bg-gradient-to-b from-pink-900/40 to-slate-900/80 border border-pink-500/20 hover:border-pink-500/60 transition cursor-pointer text-left shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-pink-500/20 flex items-center justify-center text-2xl mb-4">
              📜
            </div>
            <h3 className="text-lg font-bold text-white mb-1">
              {lang === "uz" ? "Sertifikat Maker" : "Certificate Maker"}
            </h3>
            <p className="text-xs text-slate-400">
              {lang === "uz" ? "Diplomni PNG rasm qilib yuklash" : "Download diploma directly as PNG"}
            </p>
          </div>

          <div
            onClick={() => setActiveTab("audio")}
            className="p-6 rounded-3xl bg-gradient-to-b from-amber-900/40 to-slate-900/80 border border-amber-500/20 hover:border-amber-500/60 transition cursor-pointer text-left shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 flex items-center justify-center text-2xl mb-4">
              🎵
            </div>
            <h3 className="text-lg font-bold text-white mb-1">
              {lang === "uz" ? "Qo'shiq & Alla AI (EN)" : "AI Song & Lullaby (EN)"}
            </h3>
            <p className="text-xs text-slate-400">
              {lang === "uz" ? "Inglizcha matn, ohang va ovoz" : "English lyrics, melody & voice"}
            </p>
          </div>
        </div>
      </main>

      {/* MODALS */}
      {activeTab && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-purple-500/40 rounded-3xl p-6 max-w-lg w-full shadow-2xl relative my-auto max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => {
                stopSongPlayback();
                setActiveTab(null);
              }}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center"
            >
              ✕
            </button>

            {/* 1. STUDIO (AVATAR & RASM) */}
            {activeTab === "studio" && (
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-purple-400">
                  🎨 {lang === "uz" ? "AI Studio & Avatar Generator" : "AI Studio & Avatar Generator"}
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setStudioMode("avatar")}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border ${
                      studioMode === "avatar"
                        ? "bg-purple-600 border-purple-400 text-white"
                        : "bg-slate-950 border-slate-700 text-slate-300"
                    }`}
                  >
                    🧸 Avatar
                  </button>
                  <button
                    onClick={() => setStudioMode("scene")}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border ${
                      studioMode === "scene"
                        ? "bg-pink-600 border-pink-400 text-white"
                        : "bg-slate-950 border-slate-700 text-slate-300"
                    }`}
                  >
                    🌄 {lang === "uz" ? "Rasm" : "Scene"}
                  </button>
                </div>

                <textarea
                  value={promptText}
                  onChange={(e) => setPromptText(e.target.value)}
                  className="w-full h-24 bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm text-white"
                  placeholder={
                    lang === "uz"
                      ? "Masalan: ayiqcha, raketa, olma, mushukcha..."
                      : "Example: bear, rocket, apple, kitten..."
                  }
                />

                <button
                  onClick={handleGenerateImage}
                  disabled={isGenerating}
                  className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-bold text-sm"
                >
                  {isGenerating
                    ? "⏳ Yaratilmoqda..."
                    : lang === "uz"
                    ? "Yaratish (5 Kredit)"
                    : "Generate (5 Credits)"}
                </button>

                {generatedImageUrl && (
                  <div className="mt-3 p-3 bg-slate-950 rounded-2xl border border-purple-500/30 text-center">
                    <img
                      src={generatedImageUrl}
                      alt={promptText}
                      className="w-full h-64 object-cover rounded-xl mb-2"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(
                          promptText
                        )}`;
                      }}
                    />
                    <p className="text-xs text-purple-300 font-bold">✨ "{promptText}"</p>
                  </div>
                )}
              </div>
            )}

            {/* 2. TA'LIM HUB (FOYDALANUVCHI YOZGAN SAVOLGA 10–20 TA TEST) */}
            {activeTab === "education" && (
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-blue-400">
                  🎓 {lang === "uz" ? "Ta'lim Hub (10–20 Test)" : "Learning Hub (10–20 Tests)"}
                </h3>
                <p className="text-xs text-slate-300">
                  {lang === "uz"
                    ? "Xohlagan savol yoki mavzuni yozing va 10, 15 yoki 20 ta test sonini tanlang."
                    : "Type any question or topic and choose 10, 15, or 20 test questions."}
                </p>

                <input
                  type="text"
                  value={customQuizQuery}
                  onChange={(e) => setCustomQuizQuery(e.target.value)}
                  placeholder={
                    lang === "uz"
                      ? "Xohlagan savol yoki mavzuni yozing..."
                      : "Type any question or topic..."
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm text-white"
                />

                <div className="flex gap-2">
                  {[10, 15, 20].map((num) => (
                    <button
                      key={num}
                      onClick={() => setTestCount(num)}
                      className={`flex-1 py-2 rounded-xl text-xs font-extrabold border ${
                        testCount === num
                          ? "bg-blue-600 border-blue-400 text-white"
                          : "bg-slate-950 border-slate-700 text-slate-300"
                      }`}
                    >
                      {num} {lang === "uz" ? "ta test" : "tests"}
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleStartCustomQuiz}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-sm"
                >
                  {lang === "uz"
                    ? `${testCount} ta Test Yaratish (3 Kredit)`
                    : `Create ${testCount} Tests (3 Credits)`}
                </button>

                {currentQuiz && (
                  <div className="p-4 bg-slate-950 rounded-2xl border border-blue-500/30 space-y-3">
                    <div className="flex items-center justify-between text-xs text-blue-300 font-bold">
                      <span>
                        {lang === "uz"
                          ? `Test ${quizIdx + 1} / ${quizList.length}`
                          : `Test ${quizIdx + 1} / ${quizList.length}`}
                      </span>
                      <span className="truncate max-w-[180px]">
                        {customQuizQuery.trim() || "General"}
                      </span>
                    </div>

                    <p className="text-sm font-bold text-white">
                      {lang === "uz" ? currentQuiz.questionUz : currentQuiz.questionEn}
                    </p>

                    <div className="space-y-2">
                      {(lang === "uz" ? currentQuiz.optionsUz : currentQuiz.optionsEn).map(
                        (opt, idx) => (
                          <button
                            key={opt}
                            onClick={() => setSelectedAnswer(idx)}
                            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold border ${
                              selectedAnswer === idx
                                ? idx === currentQuiz.correctIndex
                                  ? "bg-emerald-600/30 border-emerald-400 text-emerald-200"
                                  : "bg-rose-600/30 border-rose-400 text-rose-200"
                                : "bg-slate-900 border-slate-800 text-slate-200"
                            }`}
                          >
                            {opt}
                          </button>
                        )
                      )}
                    </div>

                    {selectedAnswer !== null && (
                      <div className="pt-1 space-y-2">
                        <p className="text-xs text-blue-300 font-medium">
                          {selectedAnswer === currentQuiz.correctIndex
                            ? lang === "uz"
                              ? "✅ To'g'ri! "
                              : "✅ Correct! "
                            : lang === "uz"
                            ? "💡 Javob: "
                            : "💡 Answer: "}
                          {lang === "uz" ? currentQuiz.explanationUz : currentQuiz.explanationEn}
                        </p>

                        {quizIdx < quizList.length - 1 && (
                          <button
                            onClick={() => {
                              setQuizIdx((i) => i + 1);
                              setSelectedAnswer(null);
                            }}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-xl text-xs font-bold"
                          >
                            {lang === "uz" ? "Keyingi test ➡️" : "Next test ➡️"}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* 3. SERTIFIKAT MAKER + PNG SAQLASH */}
            {activeTab === "certificate" && (
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-pink-400">
                  📜 {lang === "uz" ? "Nomli Sertifikat Maker" : "Personalized Certificate Maker"}
                </h3>

                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { key: "gold", label: lang === "uz" ? "🌟 Oltin" : "🌟 Gold" },
                      { key: "magic", label: lang === "uz" ? "🦄 Sehrli" : "🦄 Magic" },
                      { key: "sky", label: lang === "uz" ? "🚀 Osmon" : "🚀 Sky" },
                    ] as Array<{ key: CertTheme; label: string }>
                  ).map((item) => (
                    <button
                      key={item.key}
                      onClick={() => setCertTheme(item.key)}
                      className={`py-2 rounded-xl text-xs font-bold border ${
                        certTheme === item.key
                          ? "bg-pink-600 border-pink-300 text-white"
                          : "bg-slate-950 border-slate-700 text-slate-300"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder={lang === "uz" ? "Farzandingiz ismi" : "Child's name"}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm text-white"
                />

                <input
                  type="text"
                  value={achievementTitle}
                  onChange={(e) => setAchievementTitle(e.target.value)}
                  placeholder={lang === "uz" ? "Yutuq nomi" : "Achievement title"}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm text-white"
                />

                <button
                  onClick={handleCreateCertificate}
                  className="w-full py-3 bg-pink-600 hover:bg-pink-500 rounded-xl font-bold text-sm"
                >
                  {lang === "uz" ? "Sertifikat Yaratish (2 Kredit)" : "Create Certificate (2 Credits)"}
                </button>

                {generatedCert && (
                  <div className="space-y-3">
                    <div className="p-6 rounded-3xl border-2 border-amber-400 bg-gradient-to-br from-amber-950/90 to-slate-950 text-center space-y-2">
                      <div className="text-xs text-amber-300 font-extrabold uppercase">
                        ✨ KidsAI Magic Studio ✨
                      </div>
                      <div className="text-2xl font-black text-white">{generatedCert.name}</div>
                      <div className="text-xs text-slate-200">“{generatedCert.achievement}”</div>
                      <div className="text-[11px] text-slate-400">{generatedCert.date}</div>
                    </div>

                    <button
                      onClick={downloadCertificatePng}
                      className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl text-xs font-extrabold"
                    >
                      {lang === "uz"
                        ? "⬇️ Sertifikatni PNG Rasm Qilib Saqlash"
                        : "⬇️ Save Certificate as PNG Image"}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* 4. INGLIZ TILIDA KUCHLI AI QO'SHIQ / ALLA YARATISH */}
            {activeTab === "audio" && (
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-amber-400">
                  🎵 {lang === "uz" ? "AI Qo'shiq & Alla (English)" : "AI Song & Lullaby (English)"}
                </h3>
                <p className="text-xs text-slate-300">
                  {lang === "uz"
                    ? "Mavzu yozing — ingliz tilida qo'shiq matni, ohangli kuy va ovozli ijro yaratiladi."
                    : "Enter a topic to generate English lyrics, synthesized melody, and voice playback."}
                </p>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={songTopicPrompt}
                    onChange={(e) => setSongTopicPrompt(e.target.value)}
                    placeholder={
                      lang === "uz"
                        ? "Mavzu (masalan: space rocket, bedtime moon)..."
                        : "Topic (e.g. space rocket, bedtime moon)..."
                    }
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                  />
                  <button
                    onClick={handleCreateEnglishSong}
                    className="px-3 py-2 bg-amber-500 text-slate-950 font-bold rounded-xl text-xs shrink-0"
                  >
                    {lang === "uz" ? "+ Yaratish (4 Kr)" : "+ Create (4 Cr)"}
                  </button>
                </div>

                <div className="space-y-2 max-h-36 overflow-y-auto">
                  {songs.map((track) => (
                    <button
                      key={track.id}
                      onClick={() => playSongMelody(track)}
                      className={`w-full text-left p-3 rounded-xl border flex justify-between items-center ${
                        selectedSong.id === track.id
                          ? "bg-amber-500/20 border-amber-400"
                          : "bg-slate-950 border-slate-800"
                      }`}
                    >
                      <div>
                        <p className="text-xs font-bold text-white">{track.title}</p>
                        <p className="text-[11px] text-slate-400">
                          {track.styleLabel} • {track.duration}
                        </p>
                      </div>
                      <span>🎶</span>
                    </button>
                  ))}
                </div>

                <div className="p-4 bg-slate-950 rounded-2xl border border-amber-500/30 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-extrabold text-amber-300">
                      {selectedSong.title}
                    </span>
                    <span className="text-[11px] text-slate-400">{selectedSong.duration}</span>
                  </div>

                  <pre className="whitespace-pre-wrap font-sans text-xs text-slate-200 bg-slate-900/90 p-3 rounded-xl border border-white/5">
                    {selectedSong.lyricsEn}
                  </pre>

                  <div className="flex gap-2 flex-wrap">
                    <button
                      onClick={() => playSongMelody(selectedSong)}
                      className="flex-1 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold rounded-xl text-xs"
                    >
                      {isPlayingSong
                        ? lang === "uz"
                          ? "🎶 Kuy Yangramoqda..."
                          : "🎶 Melody Playing..."
                        : lang === "uz"
                        ? "▶️ Kuy va Ritm"
                        : "▶️ Melody & Beat"}
                    </button>

                    <button
                      onClick={() => speakEnglishLyrics(selectedSong)}
                      className="px-3 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl text-xs"
                    >
                      🗣️ EN Voice
                    </button>

                    <button
                      onClick={stopSongPlayback}
                      className="px-3 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl text-xs"
                    >
                      ⏹
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SOZLAMALAR */}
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

            {/* KREDIT OLISH */}
            {activeTab === "buy" && (
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-emerald-400">
                  💎 {lang === "uz" ? "Kredit Balansini To'ldirish" : "Top Up Credit Balance"}
                </h3>
                <a
                  href="https://kidsai-magic-studio.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="flex justify-between p-4 bg-emerald-600/20 border border-emerald-500/40 rounded-2xl"
                >
                  <div>
                    <p className="font-bold text-sm text-emerald-300">
                      🇺🇿 Asakabank Checkout (So'm)
                    </p>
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
                  className="flex justify-between p-4 bg-blue-600/20 border border-blue-500/40 rounded-2xl"
                >
                  <div>
                    <p className="font-bold text-sm text-blue-300">
                      💳 Visa $10 USD (Telegram Bot)
                    </p>
                    <p className="text-xs text-slate-400">50 Kredit avtomatik qo'shiladi</p>
                  </div>
                  <span className="text-xs bg-blue-500 text-white font-extrabold px-2 py-1 rounded">
                    Botga o'tish
                  </span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* FOOTER DOCK */}
      <footer className="w-full px-6 py-3 border-t border-white/10 backdrop-blur-lg bg-slate-900/80 z-30 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 sm:gap-4 bg-slate-950/80 px-4 py-2 rounded-2xl border border-white/10 mx-auto sm:mx-0 shadow-lg">
          <button
            onClick={() => setActiveTab("studio")}
            className="p-3 hover:bg-purple-500/20 rounded-xl transition flex flex-col items-center gap-1"
          >
            <span className="text-xl">🎨</span>
            <span className="text-[10px] text-slate-400 font-medium">
              {lang === "uz" ? "Studio" : "Studio"}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("education")}
            className="p-3 hover:bg-blue-500/20 rounded-xl transition flex flex-col items-center gap-1"
          >
            <span className="text-xl">🎓</span>
            <span className="text-[10px] text-slate-400 font-medium">
              {lang === "uz" ? "Ta'lim" : "Learn"}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("certificate")}
            className="p-3 hover:bg-pink-500/20 rounded-xl transition flex flex-col items-center gap-1"
          >
            <span className="text-xl">📜</span>
            <span className="text-[10px] text-slate-400 font-medium">
              {lang === "uz" ? "Sertifikat" : "Certificate"}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("audio")}
            className="p-3 hover:bg-amber-500/20 rounded-xl transition flex flex-col items-center gap-1"
          >
            <span className="text-xl">🎵</span>
            <span className="text-[10px] text-slate-400 font-medium">
              {lang === "uz" ? "Qo'shiq AI" : "Song AI"}
            </span>
          </button>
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
