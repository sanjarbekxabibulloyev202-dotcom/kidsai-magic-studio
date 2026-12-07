TypeScript
"use client";

import React, { useRef, useState } from "react";

type Lang = "uz" | "en";
type CertTheme = "gold" | "magic" | "sky";

interface StoryAudio {
  id: string;
  titleUz: string;
  titleEn: string;
  duration: string;
  textUz: string;
  textEn: string;
  notes: number[];
  tempo: number;
  wave: OscillatorType;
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

interface CartoonItem {
  id: number;
  titleUz: string;
  titleEn: string;
  tagUz: "Kulgili" | "Sarguzasht" | "Sehrli";
  tagEn: "Funny" | "Adventure" | "Magic";
  duration: string;
  emoji: string;
  synopsisUz: string;
  synopsisEn: string;
  embedId: string;
}

const STORIES: StoryAudio[] = [
  {
    id: "1",
    titleUz: "Yulduzlar Sari Parvoz",
    titleEn: "Flight to the Stars",
    duration: "01:45",
    textUz: "Yulduzlar bilan birga parvoz etamiz ko'kka.",
    textEn: "Together with the stars we soar into the sky.",
    notes: [392, 440, 523.25, 587.33, 659.25, 523.25],
    tempo: 650,
    wave: "triangle",
  },
  {
    id: "2",
    titleUz: "Shirin Uyqu Allasi",
    titleEn: "Sweet Sleep Lullaby",
    duration: "02:30",
    textUz: "Allayo-allo, oy chiqdi yorqin, uxla tinch.",
    textEn: "Hush-a-bye, bright moon above, sleep in peace.",
    notes: [261.63, 220, 246.94, 196, 220, 196],
    tempo: 1100,
    wave: "sine",
  },
  {
    id: "3",
    titleUz: "O'rmon Sarguzashtlari",
    titleEn: "Forest Adventures",
    duration: "02:10",
    textUz: "Kichkina qahramon yashil o'rmonda do'stlar topdi.",
    textEn: "Little hero found friends in the green forest.",
    notes: [329.63, 392, 440, 493.88, 523.25, 440],
    tempo: 750,
    wave: "triangle",
  },
];

const LESSON_BANKS: Record<string, QuizQuestion[]> = {
  matematika: [
    {
      questionUz: "4 ta quyonchaga 3 ta quyoncha qo'shildi. Jami nechta?",
      questionEn: "4 bunnies joined by 3 more. Total count?",
      optionsUz: ["6 ta", "7 ta", "8 ta"],
      optionsEn: ["6", "7", "8"],
      correctIndex: 1,
      explanationUz: "4 + 3 = 7 ta quyoncha!",
      explanationEn: "4 + 3 = 7 bunnies!",
    },
    {
      questionUz: "10 ta asaldan 4 tasi berildi. Nechta qoldi?",
      questionEn: "Had 10 honey pots, gave 4 away. Remaining?",
      optionsUz: ["5 ta", "6 ta", "7 ta"],
      optionsEn: ["5", "6", "7"],
      correctIndex: 1,
      explanationUz: "10 - 4 = 6 ta qoladi.",
      explanationEn: "10 - 4 = 6 remaining.",
    },
  ],
  ingliz: [
    {
      questionUz: "Ingliz tilida 'Quyon' qaysi so'z?",
      questionEn: "Which word means 'Quyon'?",
      optionsUz: ["🐇 Rabbit", "🐻 Bear", "🦊 Fox"],
      optionsEn: ["🐇 Rabbit", "🐻 Bear", "🦊 Fox"],
      correctIndex: 0,
      explanationUz: "'Rabbit' — quyon degani.",
      explanationEn: "'Rabbit' means quyon.",
    },
  ],
  tabiat: [
    {
      questionUz: "Kamalakda nechta rang bor?",
      questionEn: "How many colors in a rainbow?",
      optionsUz: ["5 ta", "7 ta", "9 ta"],
      optionsEn: ["5", "7", "9"],
      correctIndex: 1,
      explanationUz: "Kamalakda 7 ta rang bor.",
      explanationEn: "7 colors in a rainbow.",
    },
  ],
};

function buildCustomQuizSet(rawTopic: string): QuizQuestion[] {
  const clean = rawTopic.trim();
  return [
    {
      questionUz: `"${clean}" haqida 1-savol: Eng to'g'ri odat qaysi?`,
      questionEn: `Question 1 on "${clean}": Best habit?`,
      optionsUz: ["O'rganish va izlanish", "Shoshilish", "Indamay o'tirish"],
      optionsEn: ["Learning and exploring", "Rushing", "Staying quiet"],
      correctIndex: 0,
      explanationUz: `"${clean}" bo'yicha izlanish eng foydali!`,
      explanationEn: `Exploring "${clean}" is most helpful!`,
    },
    {
      questionUz: `"${clean}" haqida 2-savol: Savol berish nimaga olib keladi?`,
      questionEn: `Question 2 on "${clean}": What does asking questions lead to?`,
      optionsUz: ["Yangi bilimga", "Vaqt yo'qotishga", "Hech narsaga"],
      optionsEn: ["New knowledge", "Wasting time", "Nothing"],
      correctIndex: 0,
      explanationUz: "Savollar bilimlarni oshiradi.",
      explanationEn: "Questions build knowledge.",
    },
    {
      questionUz: `"${clean}" haqida 3-savol: Bilimni oshirish yo'li qaysi?`,
      questionEn: `Question 3 on "${clean}": Best way to practice?`,
      optionsUz: ["Muntazam mashq qilish", "Bir marta o'qish", "Tashlab qo'yish"],
      optionsEn: ["Regular practice", "Read once", "Give up"],
      correctIndex: 0,
      explanationUz: "Muntazam takrorlash natija beradi.",
      explanationEn: "Regular review gives best results.",
    },
  ];
}

// Har bir qahramon nomi bo'yicha alohida video va tavsif
const CARTOON_SERIES = [
  {
    uzName: "Quvnoq Ayiqcha",
    enName: "Cheerful Little Bear",
    emoji: "🐻",
    embedId: "3JZ_D3ELwOQ",
    uzDesc: "Kichik ayiqcha asal qidirib, quvnoq do'stlari bilan kulgili sarguzashtga tushadi.",
    enDesc: "Little bear searches for sweet honey and goes on a cheerful adventure.",
  },
  {
    uzName: "Sakrovchi Quyoncha",
    enName: "Hoppy Little Bunny",
    emoji: "🐰",
    embedId: "kffacxfA7G4",
    uzDesc: "Tezkor quyoncha yashil o'tloqda sakrab, yangi o'yinlar va topishmoqlar o'ylab topadi.",
    enDesc: "Hoppy bunny jumps across green meadows and invents playful games.",
  },
  {
    uzName: "Kichik Raketa",
    enName: "Tiny Space Rocket",
    emoji: "🚀",
    embedId: "hT_nvWreIhg",
    uzDesc: "Kichkina raketa yulduzlar va sayyoralar orasida sehrli sayohat qiladi.",
    enDesc: "Tiny rocket travels through stars and colorful planets.",
  },
  {
    uzName: "Sehrli Ponich",
    enName: "Magic Little Pony",
    emoji: "🦄",
    embedId: "fJ9rUzIMcZQ",
    uzDesc: "Sehrli ponich kamalak ko'prigidan o'tib, do'stlariga yordam beradi.",
    enDesc: "Magic pony crosses a rainbow bridge to help forest friends.",
  },
  {
    uzName: "Mushukcha Sarguzashti",
    enName: "Kitten Adventure",
    emoji: "🐱",
    embedId: "tgbNymZ7vqY",
    uzDesc: "Sho'x mushukcha koptok va kichik do'stlari bilan kulgili voqealarga duch keladi.",
    enDesc: "Playful kitten has funny moments with toys and little friends.",
  },
];

const CARTOONS: CartoonItem[] = Array.from({ length: 120 }, (_, idx) => {
  const num = idx + 1;
  const tagsUz: Array<"Kulgili" | "Sarguzasht" | "Sehrli"> = [
    "Kulgili",
    "Sarguzasht",
    "Sehrli",
  ];
  const tagsEn: Array<"Funny" | "Adventure" | "Magic"> = [
    "Funny",
    "Adventure",
    "Magic",
  ];
  const series = CARTOON_SERIES[idx % CARTOON_SERIES.length];
  const tagIdx = idx % 3;

  return {
    id: num,
    titleUz: `${series.uzName} — ${num}-qism`,
    titleEn: `${series.enName} — Ep. ${num}`,
    tagUz: tagsUz[tagIdx],
    tagEn: tagsEn[tagIdx],
    duration: `0${3 + (idx % 5)}:30`,
    emoji: series.emoji,
    synopsisUz: series.uzDesc,
    synopsisEn: series.enDesc,
    embedId: series.embedId,
  };
});

export default function Home() {
  const [lang, setLang] = useState<Lang>("uz");
  const [tab, setTab] = useState<string | null>(null);
  const [credits, setCredits] = useState<number>(50);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  // Studio / AI Image Generator
  const [mode, setMode] = useState<"avatar" | "scene">("avatar");
  const [prompt, setPrompt] = useState<string>("");
  const [imgUrl, setImgUrl] = useState<string | null>(null);
  const [loadingImg, setLoadingImg] = useState<boolean>(false);

  // Education
  const [topic, setTopic] = useState<string>("matematika");
  const [customTopic, setCustomTopic] = useState<string>("");
  const [quizList, setQuizList] = useState<QuizQuestion[]>([]);
  const [quizIdx, setQuizIdx] = useState<number>(0);
  const [chosenOpt, setChosenOpt] = useState<number | null>(null);

  // Certificate
  const [childName, setChildName] = useState<string>("");
  const [achievement, setAchievement] = useState<string>("");
  const [theme, setTheme] = useState<CertTheme>("gold");
  const [cert, setCert] = useState<{
    name: string;
    achievement: string;
    date: string;
  } | null>(null);

  // Audio
  const [selectedStory, setSelectedStory] = useState<StoryAudio>(STORIES[0]);
  const [playing, setPlaying] = useState<boolean>(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  // Cartoons
  const [unlockedIds, setUnlockedIds] = useState<number[]>([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  const [activeCartoon, setActiveCartoon] = useState<CartoonItem | null>(null);
  const [cartoonFilter, setCartoonFilter] = useState<string>("all");
  const [cartoonSearch, setCartoonSearch] = useState<string>("");
  const [cartoonNotice, setCartoonNotice] = useState<string | null>(null);

  const stopAudio = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
    }
    setPlaying(false);
  };

  const playStory = (s: StoryAudio) => {
    stopAudio();
    setSelectedStory(s);
    try {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AC();
      ctxRef.current = ctx;
      let i = 0;
      const tone = (hz: number) => {
        if (!ctxRef.current) return;
        const now = ctxRef.current.currentTime;
        const osc = ctxRef.current.createOscillator();
        const gain = ctxRef.current.createGain();
        osc.type = s.wave;
        osc.frequency.setValueAtTime(hz, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.06, now + 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, now + s.tempo / 1000);
        osc.connect(gain);
        gain.connect(ctxRef.current.destination);
        osc.start(now);
        osc.stop(now + s.tempo / 1000 + 0.05);
      };
      tone(s.notes[0]);
      setPlaying(true);
      timerRef.current = window.setInterval(() => {
        i = (i + 1) % s.notes.length;
        tone(s.notes[i]);
      }, s.tempo);
    } catch {
      setPlaying(false);
    }
  };

  const genImg = () => {
    if (!prompt.trim() || credits < 5) return;
    setCredits((c) => c - 5);
    setLoadingImg(true);

    const clean = prompt.trim();
    const encoded = encodeURIComponent(
      mode === "avatar"
        ? `${clean}, cute 3d cartoon avatar style`
        : `${clean}, cute 3d children illustration`
    );
    const url = `https://image.pollinations.ai/prompt/${encoded}?width=640&height=640&seed=${Math.floor(
      Math.random() * 99999
    )}&nologo=true`;

    setImgUrl(url);
    setLoadingImg(false);
  };

  const startQuizSeries = () => {
    if (credits < 3) return;
    setCredits((c) => c - 3);
    const list = customTopic.trim()
      ? buildCustomQuizSet(customTopic)
      : LESSON_BANKS[topic] || LESSON_BANKS.matematika;
    setQuizList(list);
    setQuizIdx(0);
    setChosenOpt(null);
  };

  const currentQuiz = quizList[quizIdx] || null;

  const genCert = () => {
    if (!childName.trim() || credits < 2) return;
    setCredits((c) => c - 2);
    setCert({
      name: childName.trim(),
      achievement:
        achievement.trim() ||
        (lang === "uz" ? "AI Ertak va Bilimlar Chempioni" : "AI Story Champion"),
      date: new Date().toLocaleDateString(lang === "uz" ? "uz-UZ" : "en-US"),
    });
  };

  const downloadCertificatePng = () => {
    if (!cert || typeof document === "undefined") return;
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#451a03");
    grad.addColorStop(1, "#0f172a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 10;
    ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

    ctx.fillStyle = "#fde68a";
    ctx.font = "bold 30px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("✨ KIDSAI MAGIC STUDIO SERTIFIKATI ✨", 600, 150);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 60px sans-serif";
    ctx.fillText(cert.name, 600, 340);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "26px sans-serif";
    ctx.fillText(`“${cert.achievement}”`, 600, 440);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "22px sans-serif";
    ctx.fillText(`KidsAI Magic Studio • Sana: ${cert.date}`, 600, 670);

    const link = document.createElement("a");
    link.download = `${cert.name.toLowerCase().replace(/\s+/g, "-")}-sertifikat.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const handleOpenCartoon = (item: CartoonItem) => {
    setCartoonNotice(null);
    const isFree = item.id <= 10 || unlockedIds.includes(item.id);
    if (!isFree) {
      if (credits < 3) {
        setCartoonNotice(
          lang === "uz"
            ? "11-multfilmdan boshlab 3 Kredit kerak! Balansingiz yetarli emas."
            : "Cartoons from #11 require 3 Credits!"
        );
        return;
      }
      setCredits((c) => c - 3);
      setUnlockedIds((prev) => [...prev, item.id]);
    }
    setActiveCartoon(item);
  };

  const filteredCartoons = CARTOONS.filter((c) => {
    const tagVal = lang === "uz" ? c.tagUz : c.tagEn;
    const matchFilter = cartoonFilter === "all" || tagVal === cartoonFilter;
    const q = cartoonSearch.trim().toLowerCase();
    const titleVal = (lang === "uz" ? c.titleUz : c.titleEn).toLowerCase();
    const matchSearch = !q || titleVal.includes(q) || String(c.id) === q;
    return matchFilter && matchSearch;
  });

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
                ? "Bolalar uchun AI Ertak, Ta'lim va Multfilmlar"
                : "AI Tales, Learning & Cartoons for Kids"}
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
              {credits} {lang === "uz" ? "Kredit" : "Credits"}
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
                onClick={() => setTab("settings")}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
              >
                ⚙️
              </button>
            </div>
          )}
        </div>
      </header>

      {/* HERO MAIN */}
      <main className="max-w-6xl mx-auto px-6 py-10 flex-1 flex flex-col items-center justify-center text-center z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-5">
          <span>
            {lang === "uz"
              ? "✨ Sehrli Sun'iy Intelekt Olamiga Xush Kelibsiz"
              : "✨ Welcome to the Magical AI World"}
          </span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-4 bg-gradient-to-r from-white via-slate-200 to-purple-200 bg-clip-text text-transparent max-w-3xl leading-tight">
          {lang === "uz"
            ? "Farzandingiz uchun AI Studio, Ta'lim, Sertifikat va Multfilmlar!"
            : "AI Studio, Learning, Certificates & Cartoons for Kids!"}
        </h2>

        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mb-8">
          {lang === "uz"
            ? "1–10-multfilmlar TEKIN, 11-multfilmdan boshlab kredit evaziga. Quyidagi bo'limlardan birini tanlang."
            : "Cartoons #1–#10 are FREE, #11+ with credits. Choose any section below."}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 w-full max-w-6xl">
          <div
            onClick={() => setTab("studio")}
            className="p-5 rounded-3xl bg-gradient-to-b from-purple-900/40 to-slate-900/80 border border-purple-500/20 hover:border-purple-500/60 transition cursor-pointer text-left shadow-xl"
          >
            <div className="w-11 h-11 rounded-2xl bg-purple-500/20 flex items-center justify-center text-2xl mb-3">
              🎨
            </div>
            <h3 className="text-base font-bold text-white mb-1">
              {lang === "uz" ? "AI Studio & Avatar" : "AI Studio & Avatar"}
            </h3>
            <p className="text-xs text-slate-400">
              {lang === "uz" ? "Avatar va sehrli rasmlar" : "Avatars & magic scenes"}
            </p>
          </div>

          <div
            onClick={() => setTab("education")}
            className="p-5 rounded-3xl bg-gradient-to-b from-blue-900/40 to-slate-900/80 border border-blue-500/20 hover:border-blue-500/60 transition cursor-pointer text-left shadow-xl"
          >
            <div className="w-11 h-11 rounded-2xl bg-blue-500/20 flex items-center justify-center text-2xl mb-3">
              🎓
            </div>
            <h3 className="text-base font-bold text-white mb-1">
              {lang === "uz" ? "Ta'lim Hub" : "Learning Hub"}
            </h3>
            <p className="text-xs text-slate-400">
              {lang === "uz" ? "Ko'p savolli testlar" : "Multi-question lessons"}
            </p>
          </div>

          <div
            onClick={() => setTab("cert")}
            className="p-5 rounded-3xl bg-gradient-to-b from-pink-900/40 to-slate-900/80 border border-pink-500/20 hover:border-pink-500/60 transition cursor-pointer text-left shadow-xl"
          >
            <div className="w-11 h-11 rounded-2xl bg-pink-500/20 flex items-center justify-center text-2xl mb-3">
              📜
            </div>
            <h3 className="text-base font-bold text-white mb-1">
              {lang === "uz" ? "Sertifikat Maker" : "Certificate Maker"}
            </h3>
            <p className="text-xs text-slate-400">
              {lang === "uz" ? "PNG rasm qilib yuklash" : "Save directly as PNG"}
            </p>
          </div>

          <div
            onClick={() => setTab("audio")}
            className="p-5 rounded-3xl bg-gradient-to-b from-amber-900/40 to-slate-900/80 border border-amber-500/20 hover:border-amber-500/60 transition cursor-pointer text-left shadow-xl"
          >
            <div className="w-11 h-11 rounded-2xl bg-amber-500/20 flex items-center justify-center text-2xl mb-3">
              🎵
            </div>
            <h3 className="text-base font-bold text-white mb-1">
              {lang === "uz" ? "Audio & Allalar" : "Audio & Lullabies"}
            </h3>
            <p className="text-xs text-slate-400">
              {lang === "uz" ? "Ertak va kuy pleeri" : "Stories & melodies"}
            </p>
          </div>

          <div
            onClick={() => setTab("cartoons")}
            className="p-5 rounded-3xl bg-gradient-to-b from-emerald-900/40 to-slate-900/80 border border-emerald-500/30 hover:border-emerald-400/70 transition cursor-pointer text-left shadow-xl"
          >
            <div className="w-11 h-11 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-2xl mb-3">
              🎬
            </div>
            <h3 className="text-base font-bold text-emerald-300 mb-1">
              {lang === "uz" ? "Multfilmlar (120)" : "Cartoons (120)"}
            </h3>
            <p className="text-xs text-slate-400">
              {lang === "uz" ? "1–10 tekin • 11+ kredit" : "1–10 free • 11+ credit"}
            </p>
          </div>
        </div>
      </main>

      {/* MODALS */}
      {tab && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-purple-500/40 rounded-3xl p-6 max-w-2xl w-full relative my-auto max-h-[90vh] overflow-y-auto shadow-2xl">
            <button
              onClick={() => {
                stopAudio();
                setActiveCartoon(null);
                setTab(null);
              }}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center text-xs font-bold"
            >
              ✕
            </button>

            {/* 1. STUDIO */}
            {tab === "studio" && (
              <div className="space-y-3">
                <h2 className="text-xl font-bold text-purple-400">
                  🎨 {lang === "uz" ? "AI Studio & Avatar" : "AI Studio & Avatar"}
                </h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => setMode("avatar")}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold ${
                      mode === "avatar" ? "bg-purple-600" : "bg-slate-950"
                    }`}
                  >
                    🧸 Avatar
                  </button>
                  <button
                    onClick={() => setMode("scene")}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold ${
                      mode === "scene" ? "bg-pink-600" : "bg-slate-950"
                    }`}
                  >
                    🌄 {lang === "uz" ? "Rasm" : "Scene"}
                  </button>
                </div>
                <input
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder={lang === "uz" ? "Masalan: ayiq, olma..." : "e.g. bear, apple..."}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm text-white"
                />
                <button
                  onClick={genImg}
                  disabled={loadingImg}
                  className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-bold text-sm"
                >
                  {loadingImg
                    ? "⏳ Yaratilmoqda..."
                    : lang === "uz"
                    ? "Yaratish (5 Kredit)"
                    : "Generate (5 Credits)"}
                </button>

                {imgUrl && (
                  <div className="mt-3 p-3 bg-slate-950 rounded-2xl border border-purple-500/30 text-center">
                    <img
                      src={imgUrl}
                      alt={prompt}
                      className="w-full h-64 object-cover rounded-xl mb-2"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(
                          prompt
                        )}`;
                      }}
                    />
                    <p className="text-xs text-purple-300 font-bold">✨ "{prompt}"</p>
                  </div>
                )}
              </div>
            )}

            {/* 2. EDUCATION */}
            {tab === "education" && (
              <div className="space-y-3">
                <h2 className="text-xl font-bold text-blue-400">
                  🎓 {lang === "uz" ? "Ta'lim Hub" : "Learning Hub"}
                </h2>
                <div className="flex gap-2">
                  {["matematika", "ingliz", "tabiat"].map((item) => (
                    <button
                      key={item}
                      onClick={() => setTopic(item)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                        topic === item ? "bg-blue-600" : "bg-slate-950"
                      }`}
                    >
                      {item.toUpperCase()}
                    </button>
                  ))}
                </div>
                <input
                  value={customTopic}
                  onChange={(e) => setCustomTopic(e.target.value)}
                  placeholder={
                    lang === "uz"
                      ? "Istalgan mavzu/savol yozing (masalan: sayyoralar)..."
                      : "Enter any topic/question..."
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm text-white"
                />
                <button
                  onClick={startQuizSeries}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-sm"
                >
                  {lang === "uz"
                    ? "3 Savolli Test Boshlash (3 Kredit)"
                    : "Start 3-Question Quiz (3 Credits)"}
                </button>

                {currentQuiz && (
                  <div className="p-4 bg-slate-950 rounded-2xl border border-blue-500/30 space-y-3">
                    <div className="text-xs text-blue-300 font-bold">
                      Savol {quizIdx + 1} / {quizList.length}
                    </div>
                    <p className="text-sm font-bold text-white">
                      {lang === "uz" ? currentQuiz.questionUz : currentQuiz.questionEn}
                    </p>
                    <div className="space-y-2">
                      {(lang === "uz" ? currentQuiz.optionsUz : currentQuiz.optionsEn).map(
                        (opt, idx) => (
                          <button
                            key={opt}
                            onClick={() => setChosenOpt(idx)}
                            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold border ${
                              chosenOpt === idx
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
                    {chosenOpt !== null && (
                      <div className="pt-2">
                        <p className="text-xs text-blue-300 font-medium mb-2">
                          {chosenOpt === currentQuiz.correctIndex ? "✅ To'g'ri! " : "💡 Javob: "}
                          {lang === "uz" ? currentQuiz.explanationUz : currentQuiz.explanationEn}
                        </p>
                        {quizIdx < quizList.length - 1 ? (
                          <button
                            onClick={() => {
                              setQuizIdx((i) => i + 1);
                              setChosenOpt(null);
                            }}
                            className="px-4 py-2 bg-blue-600 rounded-xl text-xs font-bold"
                          >
                            Keyingi savol ➡️
                          </button>
                        ) : (
                          <p className="text-xs text-emerald-300 font-bold">🎉 Test yakunlandi!</p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* 3. CERTIFICATE */}
            {tab === "cert" && (
              <div className="space-y-3">
                <h2 className="text-xl font-bold text-pink-400">
                  📜 {lang === "uz" ? "Sertifikat Maker" : "Certificate Maker"}
                </h2>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { key: "gold", label: "🌟 Oltin" },
                      { key: "magic", label: "🦄 Sehrli" },
                      { key: "sky", label: "🚀 Osmon" },
                    ] as Array<{ key: CertTheme; label: string }>
                  ).map((item) => (
                    <button
                      key={item.key}
                      onClick={() => setTheme(item.key)}
                      className={`py-2 rounded-xl text-xs font-bold border ${
                        theme === item.key
                          ? "bg-pink-600 border-pink-300"
                          : "bg-slate-950 border-slate-700"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <input
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder={lang === "uz" ? "Ism kiriting" : "Child's name"}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm text-white"
                />
                <input
                  value={achievement}
                  onChange={(e) => setAchievement(e.target.value)}
                  placeholder={lang === "uz" ? "Yutuq nomi" : "Achievement title"}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm text-white"
                />
                <button
                  onClick={genCert}
                  className="w-full py-3 bg-pink-600 rounded-xl font-bold text-sm"
                >
                  {lang === "uz" ? "Sertifikat Yaratish (2 Kredit)" : "Create Certificate (2 Credits)"}
                </button>

                {cert && (
                  <div className="space-y-3">
                    <div className="p-5 rounded-2xl border-2 border-amber-400 bg-amber-950/40 text-center space-y-1">
                      <div className="text-xs text-amber-300 font-bold">✨ KIDS AI STUDIO ✨</div>
                      <div className="text-xl font-black">{cert.name}</div>
                      <div className="text-xs text-slate-300">“{cert.achievement}”</div>
                    </div>
                    <button
                      onClick={downloadCertificatePng}
                      className="w-full py-2.5 bg-emerald-500 text-slate-950 rounded-xl text-xs font-extrabold"
                    >
                      ⬇️ Sertifikatni PNG Rasm Qilib Saqlash
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* 4. AUDIO */}
            {tab === "audio" && (
              <div className="space-y-3">
                <h2 className="text-xl font-bold text-amber-400">
                  🎵 {lang === "uz" ? "Audio & Allalar" : "Audio & Lullabies"}
                </h2>
                <div className="space-y-2">
                  {STORIES.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => playStory(s)}
                      className={`w-full text-left p-3 rounded-xl border text-sm font-bold ${
                        selectedStory.id === s.id
                          ? "bg-amber-500/20 border-amber-400"
                          : "bg-slate-950 border-slate-800"
                      }`}
                    >
                      {lang === "uz" ? s.titleUz : s.titleEn} ({s.duration})
                    </button>
                  ))}
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-white/10 flex gap-2">
                  <button
                    onClick={() => playStory(selectedStory)}
                    className="flex-1 py-2 bg-amber-500 text-slate-950 rounded-xl text-xs font-bold"
                  >
                    {playing ? "🎶 Yangramoqda..." : "▶️ Ohangni Yoqish"}
                  </button>
                  <button onClick={stopAudio} className="px-3 py-2 bg-slate-800 rounded-xl text-xs">
                    ⏹
                  </button>
                </div>
              </div>
            )}

            {/* 5. CARTOONS (NOMIGA MOS VIDEO + FILTR/QIDIRUV) */}
            {tab === "cartoons" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h2 className="text-xl font-bold text-emerald-400">
                    🎬 {lang === "uz" ? "Multfilmlar (120 ta)" : "Cartoons (120)"}
                  </h2>
                  <span className="text-[11px] bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-full font-bold">
                    1–10 Tekin • 11+ (3 Kr)
                  </span>
                </div>

                {cartoonNotice && (
                  <p className="text-xs text-rose-300 bg-rose-950/50 p-2 rounded-xl">
                    {cartoonNotice}
                  </p>
                )}

                {activeCartoon && (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-400/50 space-y-2.5">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-extrabold text-emerald-300">
                        {activeCartoon.emoji}{" "}
                        {lang === "uz" ? activeCartoon.titleUz : activeCartoon.titleEn}
                      </span>
                      <button
                        onClick={() => setActiveCartoon(null)}
                        className="text-xs text-slate-400 hover:text-white bg-slate-800 px-2.5 py-1 rounded-lg"
                      >
                        {lang === "uz" ? "Yopish" : "Close"}
                      </button>
                    </div>

                    <div className="w-full aspect-video rounded-xl overflow-hidden bg-black border border-white/10">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${activeCartoon.embedId}?autoplay=1&rel=0`}
                        title={lang === "uz" ? activeCartoon.titleUz : activeCartoon.titleEn}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>

                    <p className="text-xs text-slate-300">
                      {lang === "uz" ? activeCartoon.synopsisUz : activeCartoon.synopsisEn}
                    </p>
                  </div>
                )}

                <div className="flex gap-2 flex-wrap">
                  <input
                    value={cartoonSearch}
                    onChange={(e) => setCartoonSearch(e.target.value)}
                    placeholder={
                      lang === "uz"
                        ? "Nomi bo'yicha qidirish (masalan: mushukcha, ayiqcha)..."
                        : "Search by title (e.g. kitten, bear)..."
                    }
                    className="flex-1 min-w-[180px] bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                  />
                  {[
                    { key: "all", label: lang === "uz" ? "Hammasi" : "All" },
                    {
                      key: lang === "uz" ? "Kulgili" : "Funny",
                      label: lang === "uz" ? "😂 Kulgili" : "😂 Funny",
                    },
                    {
                      key: lang === "uz" ? "Sarguzasht" : "Adventure",
                      label: lang === "uz" ? "🧭 Sarguzasht" : "🧭 Adventure",
                    },
                    {
                      key: lang === "uz" ? "Sehrli" : "Magic",
                      label: lang === "uz" ? "✨ Sehrli" : "✨ Magic",
                    },
                  ].map((f) => (
                    <button
                      key={f.key}
                      onClick={() => setCartoonFilter(f.key)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold border ${
                        cartoonFilter === f.key
                          ? "bg-emerald-600 border-emerald-400 text-white"
                          : "bg-slate-950 border-slate-800 text-slate-300"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1">
                  {filteredCartoons.map((item) => {
                    const freeOrUnlocked = item.id <= 10 || unlockedIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleOpenCartoon(item)}
                        className="p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-400/60 text-left flex justify-between items-center gap-2 transition"
                      >
                        <div>
                          <div className="text-xs font-bold text-white">
                            {item.emoji} {lang === "uz" ? item.titleUz : item.titleEn}
                          </div>
                          <div className="text-[10px] text-slate-400">
                            {lang === "uz" ? item.tagUz : item.tagEn} • {item.duration}
                          </div>
                        </div>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded shrink-0 ${
                            freeOrUnlocked
                              ? "bg-emerald-500/20 text-emerald-300"
                              : "bg-amber-500/20 text-amber-300"
                          }`}
                        >
                          {freeOrUnlocked ? "TEKIN" : "3 KR"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* BUY CREDITS */}
            {tab === "buy" && (
              <div className="space-y-3">
                <h2 className="text-xl font-bold text-emerald-400">
                  💎 {lang === "uz" ? "Kredit Balansini To'ldirish" : "Top Up Credits"}
                </h2>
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

            {/* SETTINGS */}
            {tab === "settings" && (
              <div className="space-y-2">
                <h2 className="text-xl font-bold">
                  ⚙️ {lang === "uz" ? "Sozlamalar" : "Settings"}
                </h2>
                <p className="text-sm text-slate-300">Sanjarbek Xabibullayev</p>
                <p className="text-xs text-amber-400 font-bold">
                  ⚡ {credits} {lang === "uz" ? "Kredit" : "Credits"}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* BOTTOM DOCK */}
      <footer className="w-full px-6 py-3 border-t border-white/10 backdrop-blur-lg bg-slate-900/80 z-30 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 sm:gap-4 bg-slate-950/80 px-4 py-2 rounded-2xl border border-white/10 mx-auto sm:mx-0 shadow-lg">
          <button onClick={() => setTab("studio")} className="p-2 text-center">
            <span className="text-lg block">🎨</span>
            <span className="text-[10px] text-slate-400">
              {lang === "uz" ? "Studio" : "Studio"}
            </span>
          </button>
          <button onClick={() => setTab("education")} className="p-2 text-center">
            <span className="text-lg block">🎓</span>
            <span className="text-[10px] text-slate-400">
              {lang === "uz" ? "Ta'lim" : "Learn"}
            </span>
          </button>
          <button onClick={() => setTab("cert")} className="p-2 text-center">
            <span className="text-lg block">📜</span>
            <span className="text-[10px] text-slate-400">
              {lang === "uz" ? "Sertifikat" : "Cert"}
            </span>
          </button>
          <button onClick={() => setTab("audio")} className="p-2 text-center">
            <span className="text-lg block">🎵</span>
            <span className="text-[10px] text-slate-400">
              {lang === "uz" ? "Audio" : "Audio"}
            </span>
          </button>
          <button onClick={() => setTab("cartoons")} className="p-2 text-center">
            <span className="text-lg block">🎬</span>
            <span className="text-[10px] text-emerald-400 font-bold">
              {lang === "uz" ? "Multfilm" : "Cartoons"}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-3 mx-auto sm:mx-0">
          <div className="text-right">
            <p className="text-[10px] text-slate-400 uppercase">
              {lang === "uz" ? "Mavjud Balans" : "Available Balance"}
            </p>
            <p className="text-sm font-extrabold text-amber-400">
              {credits} {lang === "uz" ? "Kredit" : "Credits"}
            </p>
          </div>
          <button
            onClick={() => setTab("buy")}
            className="bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-extrabold px-4 py-2.5 rounded-xl text-xs transition shadow-lg"
          >
            {lang === "uz" ? "+ Kredit Olish" : "+ Get Credits"}
          </button>
        </div>
      </footer>
    </div>
  );
}
