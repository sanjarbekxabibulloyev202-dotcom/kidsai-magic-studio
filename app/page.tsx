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
      questionUz:
        "O'rmonda 4 ta quyoncha sabzi yeyotgan edi. Ularga yana 3 ta quyoncha qo'shildi. Jami nechta?",
      questionEn: "4 bunnies were eating carrots. 3 more joined. How many in total?",
      optionsUz: ["6 ta", "7 ta", "8 ta"],
      optionsEn: ["6", "7", "8"],
      correctIndex: 1,
      explanationUz: "4 + 3 = 7 ta quyoncha!",
      explanationEn: "4 + 3 = 7 bunnies!",
    },
    {
      questionUz: "Ayiqchada 10 ta asal bor edi, 4 tasini berdi. Nechta qoldi?",
      questionEn: "Bear had 10 honey pots and gave 4 away. How many remain?",
      optionsUz: ["5 ta", "6 ta", "7 ta"],
      optionsEn: ["5", "6", "7"],
      correctIndex: 1,
      explanationUz: "10 - 4 = 6 ta asal qoldi.",
      explanationEn: "10 - 4 = 6 honey pots left.",
    },
    {
      questionUz: "Har bir qo'lda 5 tadan barmoq bor. 2 ta qo'lda nechta barmoq bor?",
      questionEn: "Each hand has 5 fingers. How many fingers on 2 hands?",
      optionsUz: ["8 ta", "10 ta", "12 ta"],
      optionsEn: ["8", "10", "12"],
      correctIndex: 1,
      explanationUz: "5 + 5 = 10 ta barmoq.",
      explanationEn: "5 + 5 = 10 fingers.",
    },
  ],
  ingliz: [
    {
      questionUz: "Ingliz tilida 'Quyon' qaysi so'z?",
      questionEn: "Which word means 'Quyon' (bunnies) in English?",
      optionsUz: ["🐇 Rabbit", "🐻 Bear", "🦊 Fox"],
      optionsEn: ["🐇 Rabbit", "🐻 Bear", "🦊 Fox"],
      correctIndex: 0,
      explanationUz: "'Rabbit' — quyon degani.",
      explanationEn: "'Rabbit' means quyon.",
    },
    {
      questionUz: "'Apple' so'zining ma'nosi nima?",
      questionEn: "What does 'Apple' mean?",
      optionsUz: ["🍎 Olma", "🍌 Banan", "🍇 Uzum"],
      optionsEn: ["🍎 Olma", "🍌 Banan", "🍇 Uzum"],
      correctIndex: 0,
      explanationUz: "'Apple' — olma.",
      explanationEn: "'Apple' is a red or green fruit.",
    },
    {
      questionUz: "'Sun' so'zi nimani anglatadi?",
      questionEn: "What does 'Sun' mean?",
      optionsUz: ["🌙 Oy", "☀️ Quyosh", "⭐ Yulduz"],
      optionsEn: ["🌙 Oy", "☀️ Quyosh", "⭐ Yulduz"],
      correctIndex: 1,
      explanationUz: "'Sun' — quyosh.",
      explanationEn: "'Sun' shines brightly in the sky.",
    },
  ],
  tabiat: [
    {
      questionUz: "Kamalakda nechta asosiy rang bo'ladi?",
      questionEn: "How many main colors are in a rainbow?",
      optionsUz: ["5 ta", "7 ta", "9 ta"],
      optionsEn: ["5", "7", "9"],
      correctIndex: 1,
      explanationUz: "Kamalakda 7 ta rang bor.",
      explanationEn: "A rainbow has 7 colors.",
    },
    {
      questionUz: "Qaysi hayvon qishda uzoq uyquga ketadi?",
      questionEn: "Which animal sleeps for a long time in winter?",
      optionsUz: ["🐻 Ayiq", "🐴 Ot", "🐔 Tovuq"],
      optionsEn: ["🐻 Ayiq", "🐴 Ot", "🐔 Tovuq"],
      correctIndex: 0,
      explanationUz: "Ayiq qishda uyquga ketadi.",
      explanationEn: "Bears sleep through winter.",
    },
  ],
};

function buildCustomQuizSet(rawTopic: string): QuizQuestion[] {
  const clean = rawTopic.trim();
  const lower = clean.toLowerCase();

  if (/sayyora|kosmos|planet|space|mars|yulduz/i.test(lower)) {
    return [
      {
        questionUz: `"${clean}" mavzusida: Biz yashaydigan sayyora qaysi?`,
        questionEn: `On "${clean}": Which planet do we live on?`,
        optionsUz: ["🌍 Yer sayyorasi", "🔴 Mars", "🪐 Saturn"],
        optionsEn: ["🌍 Planet Earth", "🔴 Mars", "🪐 Saturn"],
        correctIndex: 0,
        explanationUz: "Biz yashaydigan sayyora — Yer.",
        explanationEn: "We live on Planet Earth.",
      },
      {
        questionUz: `"${clean}" mavzusida: Kosmonavtlar qayerga uchadi?`,
        questionEn: `On "${clean}": Where do astronauts travel?`,
        optionsUz: ["🚀 Kosmosga", "🌊 Dengiz tubiga", "🕳️ Yer ostiga"],
        optionsEn: ["🚀 To space", "🌊 Ocean floor", "🕳️ Underground"],
        correctIndex: 0,
        explanationUz: "Kosmonavtlar raketada kosmosga uchadi.",
        explanationEn: "Astronauts fly into space on rockets.",
      },
    ];
  }

  return [
    {
      questionUz: `"${clean}" mavzusida: "${clean}" haqida bilish nima uchun foydali?`,
      questionEn: `On "${clean}": Why is learning about "${clean}" helpful?`,
      optionsUz: [
        "Dunyoqarash va bilimni kengaytiradi",
        "Vaqtni sarflaydi",
        "Hech qanday foydasi yo'q",
      ],
      optionsEn: [
        "Broadens mind and knowledge",
        "Wastes time",
        "Has no benefit",
      ],
      correctIndex: 0,
      explanationUz: `"${clean}" mavzusini o'rganish yangi bilimlarni beradi.`,
      explanationEn: `Learning "${clean}" develops new skills.`,
    },
    {
      questionUz: `"${clean}" mavzusida savol berish bizga nima beradi?`,
      questionEn: `What does asking questions about "${clean}" give us?`,
      optionsUz: ["Aniq javob va bilimlarni olamiz", "Faqat adashamiz", "Hech narsa"],
      optionsEn: ["Clear answers and wisdom", "Only confusion", "Nothing"],
      correctIndex: 0,
      explanationUz: "Savol berish har doim bilimlarni oshiradi.",
      explanationEn: "Asking questions builds understanding.",
    },
  ];
}

const SAMPLE_YOUTUBE_IDS = [
  "dQw4w9WgXcQ",
  "tgbNymZ7vqY",
  "C0DPdy98e4c",
  "3JZ_D3ELwOQ",
  "L_LUpnjgPso",
  "fJ9rUzIMcZQ",
  "kffacxfA7G4",
  "hT_nvWreIhg",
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
  const emojis = ["🐻", "🐰", "🚀", "🦄", "🐱", "🐼", "🦖", "🌈", "🎈", "🐵"];
  const uzSubjects = [
    "Quvnoq Ayiqcha",
    "Sakrashni Sevuvchi Quyoncha",
    "Kichik Raketa",
    "Sehrli Ponich",
    "Kulgi Ustasi Mushukcha",
    "Bambukxo'r Panda",
    "Kulgili Dinozavrcha",
    "Kamalak Qidiruvchi",
    "Havo Sharli Sayohat",
    "Sho'x Maymuncha",
  ];
  const enSubjects = [
    "Cheerful Little Bear",
    "Hoppy Bunny",
    "Tiny Space Rocket",
    "Magic Pony",
    "Funny Kitten",
    "Bamboo Panda",
    "Silly Baby Dino",
    "Rainbow Seeker",
    "Balloon Voyage",
    "Playful Monkey",
  ];

  const sIdx = idx % uzSubjects.length;
  const tIdx = idx % 3;
  const mins = 3 + (idx % 9);
  const secs = (idx * 7) % 60;
  const duration = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

  return {
    id: num,
    titleUz: `${uzSubjects[sIdx]} — ${num}-qism`,
    titleEn: `${enSubjects[sIdx]} — Ep. ${num}`,
    tagUz: tagsUz[tIdx],
    tagEn: tagsEn[tIdx],
    duration,
    emoji: emojis[idx % emojis.length],
    synopsisUz: `${uzSubjects[sIdx]} kulgili sarguzashtga tushib, yangi do'stlar va qiziqarli sir topadi.`,
    synopsisEn: `${enSubjects[sIdx]} goes on a funny adventure and discovers a cheerful surprise.`,
    embedId: SAMPLE_YOUTUBE_IDS[idx % SAMPLE_YOUTUBE_IDS.length],
  };
});

function makePrompt(raw: string, mode: "avatar" | "scene"): string {
  const map: Array<[RegExp, string]> = [
    [/\bayiq(cha)?\b/gi, "brown bear"],
    [/\bquyon(cha)?\b/gi, "white rabbit"],
    [/\bmushuk(cha)?\b/gi, "kitten"],
    [/\bkuchuk(cha)?\b/gi, "puppy"],
    [/\bolma\b/gi, "red apple"],
    [/\braketa\b/gi, "space rocket"],
    [/\bmashina\b/gi, "toy car"],
  ];
  let out = raw.trim().toLowerCase();
  for (const [re, val] of map) out = out.replace(re, val);
  return mode === "avatar"
    ? `${out}, cute 3d cartoon avatar style`
    : `${out}, cute 3d children illustration`;
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("uz");
  const [tab, setTab] = useState<string | null>(null);
  const [credits, setCredits] = useState<number>(50);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  // Studio / Rasm & Avatar generator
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
    theme: CertTheme;
  } | null>(null);

  // Audio
  const [selectedStory, setSelectedStory] = useState<StoryAudio>(STORIES[0]);
  const [playing, setPlaying] = useState<boolean>(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  // Cartoons
  const [unlockedCartoonIds, setUnlockedCartoonIds] = useState<number[]>([
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  ]);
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
    const encodedPrompt = encodeURIComponent(makePrompt(clean, mode));
    const randomSeed = Math.floor(Math.random() * 99999);

    // Kuchaytirilgan AI generator API URL
    const generatedUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=640&height=640&seed=${randomSeed}&nologo=true`;

    setImgUrl(generatedUrl);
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
        (lang === "uz" ? "AI Ertak va Bilimlar Chempioni" : "AI Story & Knowledge Champion"),
      date: new Date().toLocaleDateString(lang === "uz" ? "uz-UZ" : "en-US"),
      theme,
    });
  };

  const downloadCertificatePng = () => {
    if (!cert || typeof document === "undefined") return;
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const palette =
      cert.theme === "magic"
        ? { bg1: "#3b0764", bg2: "#0f172a", border: "#f472b6", accent: "#f9a8d4" }
        : cert.theme === "sky"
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
    ctx.font = "26px sans-serif";
    ctx.fillText(
      lang === "uz" ? "Faxriy yorliq va sertifikat egasi:" : "Proudly presented to:",
      600,
      250
    );

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 64px sans-serif";
    ctx.fillText(cert.name, 600, 355);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "28px sans-serif";
    ctx.fillText(
      lang === "uz"
        ? `uchun faxr bilan taqdirlanadi: "${cert.achievement}"`
        : `for outstanding achievement: "${cert.achievement}"`,
      600,
      465
    );

    ctx.fillStyle = "#94a3b8";
    ctx.font = "22px sans-serif";
    ctx.fillText(`KidsAI Magic Studio • ${lang === "uz" ? "Sana" : "Date"}: ${cert.date}`, 600, 675);

    const link = document.createElement("a");
    link.download = `${cert.name.toLowerCase().replace(/\s+/g, "-")}-sertifikat.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const handleOpenCartoon = (item: CartoonItem) => {
    setCartoonNotice(null);
    const isFree = item.id <= 10 || unlockedCartoonIds.includes(item.id);
    if (!isFree) {
      if (credits < 3) {
        setCartoonNotice(
          lang === "uz"
            ? "11-multfilmdan boshlab 3 Kredit kerak! Balansingiz yetarli emas."
            : "Cartoons from #11 require 3 Credits! Not enough balance."
        );
        return;
      }
      setCredits((c) => c - 3);
      setUnlockedCartoonIds((prev) => [...prev, item.id]);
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

      {/* MAIN */}
      <main className="max-w-6xl mx-auto px-6 py-10 flex-1 flex flex-col items-center justify-center text-center z-10">
        <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-4 bg-gradient-to-r from-white via-slate-200 to-purple-200 bg-clip-text text-transparent max-w-3xl leading-tight">
          {lang === "uz"
            ? "Farzandingiz uchun AI Studio, Ta'lim, Sertifikat va 120+ Multfilm!"
            : "AI Studio, Learning, Certificates & 120+ Cartoons for Kids!"}
        </h2>

        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mb-8">
          {lang === "uz"
            ? "1-dan 10-multfilmga qadar TEKIN, 11-multfilmdan boshlab esa kredit evaziga tomosha qiling."
            : "Cartoons #1 to #10 are FREE; from #11 onward watch with credits."}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 w-full max-w-6xl">
          <button
            onClick={() => setTab("studio")}
            className="p-5 rounded-3xl bg-slate-900/90 border border-purple-500/30 hover:border-purple-400 text-left transition shadow-xl"
          >
            <div className="text-2xl mb-2">🎨</div>
            <div className="font-bold text-base">
              {lang === "uz" ? "AI Studio & Avatar" : "AI Studio & Avatar"}
            </div>
            <div className="text-xs text-slate-400 mt-1">
              {lang === "uz" ? "Avatar va rasmlar" : "Avatars & scenes"}
            </div>
          </button>

          <button
            onClick={() => setTab("education")}
            className="p-5 rounded-3xl bg-slate-900/90 border border-blue-500/30 hover:border-blue-400 text-left transition shadow-xl"
          >
            <div className="text-2xl mb-2">🎓</div>
            <div className="font-bold text-base">
              {lang === "uz" ? "Ta'lim Hub" : "Learning Hub"}
            </div>
            <div className="text-xs text-slate-400 mt-1">
              {lang === "uz" ? "Ko'p savolli testlar" : "Multi-question quizzes"}
            </div>
          </button>

          <button
            onClick={() => setTab("certificate")}
            className="p-5 rounded-3xl bg-slate-900/90 border border-pink-500/30 hover:border-pink-400 text-left transition shadow-xl"
          >
            <div className="text-2xl mb-2">📜</div>
            <div className="font-bold text-base">
              {lang === "uz" ? "Sertifikat Maker" : "Certificate Maker"}
            </div>
            <div className="text-xs text-slate-400 mt-1">
              {lang === "uz" ? "PNG rasm qilib saqlash" : "Save directly as PNG"}
            </div>
          </button>

          <button
            onClick={() => setTab("audio")}
            className="p-5 rounded-3xl bg-slate-900/90 border border-amber-500/30 hover:border-amber-400 text-left transition shadow-xl"
          >
            <div className="text-2xl mb-2">🎵</div>
            <div className="font-bold text-base">
              {lang === "uz" ? "Audio & Allalar" : "Audio & Lullabies"}
            </div>
            <div className="text-xs text-slate-400 mt-1">
              {lang === "uz" ? "Ertak va kuy pleeri" : "Stories & melodies"}
            </div>
          </button>

          <button
            onClick={() => setTab("cartoons")}
            className="p-5 rounded-3xl bg-gradient-to-br from-emerald-900/50 to-slate-900 border border-emerald-400/50 hover:border-emerald-300 text-left transition shadow-xl"
          >
            <div className="text-2xl mb-2">🎬</div>
            <div className="font-bold text-base text-emerald-300">
              {lang === "uz" ? "Multfilmlar (120)" : "Cartoons (120)"}
            </div>
            <div className="text-xs text-slate-300 mt-1">
              {lang === "uz" ? "1–10 tekin • 11+ kredit" : "1–10 free • 11+ credit"}
            </div>
          </button>
        </div>
      </main>

      {/* MODALS */}
      {tab && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-purple-500/40 rounded-3xl p-6 max-w-2xl w-full shadow-2xl relative my-auto max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => {
                stopAudio();
                setActiveCartoon(null);
                setTab(null);
              }}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center"
            >
              ✕
            </button>

            {/* 1. STUDIO (RASM & AVATAR GENERATOR) */}
            {tab === "studio" && (
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-purple-400">
                  🎨 {lang === "uz" ? "AI Studio & Avatar" : "AI Studio & Avatar"}
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setMode("avatar")}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border ${
                      mode === "avatar"
                        ? "bg-purple-600 border-purple-400"
                        : "bg-slate-950 border-slate-700"
                    }`}
                  >
                    🧸 Avatar
                  </button>
                  <button
                    onClick={() => setMode("scene")}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border ${
                      mode === "scene"
                        ? "bg-pink-600 border-pink-400"
                        : "bg-slate-950 border-slate-700"
                    }`}
                  >
                    🌄 {lang === "uz" ? "Rasm" : "Scene"}
                  </button>
                </div>
                <input
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder={lang === "uz" ? "Masalan: ayiq, olma, raketa..." : "e.g. bear, apple..."}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm text-white"
                />
                <button
                  onClick={genImg}
                  disabled={loadingImg}
                  className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 rounded-xl font-bold text-sm shadow-lg"
                >
                  {loadingImg
                    ? "⏳ Yaratilmoqda..."
                    : lang === "uz"
                    ? "Yaratish (5 Kredit)"
                    : "Generate (5 Credits)"}
                </button>

                {imgUrl && (
                  <div className="mt-4 p-3 bg-slate-950 rounded-2xl border border-purple-500/40 text-center">
                    <img
                      src={imgUrl}
                      alt={prompt || "AI generated image"}
                      className="w-full h-72 object-cover rounded-xl mb-2 shadow-md"
                      onError={(e) => {
                        // Agar pollinations serverida muammo bo'lsa, zahira generatorga o'tish
                        (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(
                          prompt
                        )}`;
                      }}
                    />
                    <p className="text-xs text-purple-300 font-bold">
                      ✨ {lang === "uz" ? "Yaratilgan rasm" : "Generated Image"}: "{prompt}"
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* 2. EDUCATION */}
            {tab === "education" && (
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-blue-400">
                  🎓 {lang === "uz" ? "Ta'lim Hub (Ko'p Savolli)" : "Learning Hub (Multi-Question)"}
                </h3>

                <div className="flex gap-2 flex-wrap">
                  {[
                    { key: "matematika", label: lang === "uz" ? "🔢 Matematika" : "🔢 Math" },
                    { key: "ingliz", label: lang === "uz" ? "🔤 Ingliz tili" : "🔤 English" },
                    { key: "tabiat", label: lang === "uz" ? "🌿 Tabiat" : "🌿 Nature" },
                  ].map((item) => (
                    <button
                      key={item.key}
                      onClick={() => setTopic(item.key)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                        topic === item.key
                          ? "bg-blue-600 border-blue-400"
                          : "bg-slate-950 border-slate-700"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <input
                  value={customTopic}
                  onChange={(e) => setCustomTopic(e.target.value)}
                  placeholder={
                    lang === "uz"
                      ? "Istalgan mavzu yoki savol yozing (masalan: sayyoralar, hayvonlar, mevalar)..."
                      : "Type any topic or question (e.g. planets, animals, fruits)..."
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
                    <div className="flex items-center justify-between text-xs text-blue-300 font-bold">
                      <span>
                        {lang === "uz"
                          ? `Savol ${quizIdx + 1} / ${quizList.length}`
                          : `Question ${quizIdx + 1} / ${quizList.length}`}
                      </span>
                      <span>
                        {customTopic.trim() ? customTopic.trim() : topic.toUpperCase()}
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
                            onClick={() => setChosenOpt(idx)}
                            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold border transition ${
                              chosenOpt === idx
                                ? idx === currentQuiz.correctIndex
                                  ? "bg-emerald-600/30 border-emerald-400 text-emerald-200"
                                  : "bg-rose-600/30 border-rose-400 text-rose-200"
                                : "bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-600"
                            }`}
                          >
                            {opt}
                          </button>
                        )
                      )}
                    </div>

                    {chosenOpt !== null && (
                      <div className="pt-2 space-y-2">
                        <p className="text-xs text-blue-300 font-medium">
                          {chosenOpt === currentQuiz.correctIndex
                            ? lang === "uz"
                              ? "✅ To'g'ri! "
                              : "✅ Correct! "
                            : lang === "uz"
                            ? "💡 Javob: "
                            : "💡 Answer: "}
                          {lang === "uz" ? currentQuiz.explanationUz : currentQuiz.explanationEn}
                        </p>

                        {quizIdx < quizList.length - 1 ? (
                          <button
                            onClick={() => {
                              setQuizIdx((i) => i + 1);
                              setChosenOpt(null);
                            }}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-xl text-xs font-bold"
                          >
                            {lang === "uz" ? "Keyingi savol ➡️" : "Next question ➡️"}
                          </button>
                        ) : (
                          <p className="text-xs text-emerald-300 font-bold">
                            {lang === "uz"
                              ? "🎉 Barcha savollar yakunlandi! Yana boshlash uchun tugmani bosing."
                              : "🎉 All questions completed! Click start to play again."}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* 3. CERTIFICATE */}
            {tab === "certificate" && (
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-pink-400">
                  📜 {lang === "uz" ? "Nomli Sertifikat Maker" : "Certificate Maker"}
                </h3>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { key: "gold" as CertTheme, label: lang === "uz" ? "🌟 Oltin" : "🌟 Gold" },
                    { key: "magic" as CertTheme, label: lang === "uz" ? "🦄 Sehrli" : "🦄 Magic" },
                    { key: "sky" as CertTheme, label: lang === "uz" ? "🚀 Osmon" : "🚀 Sky" },
                  ].map((item) => (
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
                  placeholder={lang === "uz" ? "Farzandingiz ismi" : "Child's name"}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm text-white"
                />

                <input
                  value={achievement}
                  onChange={(e) => setAchievement(e.target.value)}
                  placeholder={
                    lang === "uz"
                      ? "Yutuq nomi (masalan: Mental arifmetika chempioni)"
                      : "Achievement (e.g. Math Champion)"
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm text-white"
                />

                <button
                  onClick={genCert}
                  className="w-full py-3 bg-pink-600 hover:bg-pink-500 rounded-xl font-bold text-sm"
                >
                  {lang === "uz" ? "Sertifikat Yaratish (2 Kredit)" : "Create Certificate (2 Credits)"}
                </button>

                {cert && (
                  <div className="space-y-3">
                    <div className="p-6 rounded-3xl border-2 border-amber-400 bg-gradient-to-br from-amber-950/90 to-slate-950 text-center space-y-2">
                      <div className="text-xs text-amber-300 font-bold uppercase">
                        ✨ KidsAI Magic Studio ✨
                      </div>
                      <div className="text-2xl font-black text-white">{cert.name}</div>
                      <div className="text-xs text-slate-200">“{cert.achievement}”</div>
                      <div className="text-[11px] text-slate-400">{cert.date}</div>
                    </div>

                    <button
                      onClick={downloadCertificatePng}
                      className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl text-xs font-extrabold"
                    >
                      {lang === "uz"
                        ? "⬇️ Sertifikatni Rasm (PNG) Qilib Saqlash"
                        : "⬇️ Save Certificate as Image (PNG)"}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* 4. AUDIO */}
            {tab === "audio" && (
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-amber-400">
                  🎵 {lang === "uz" ? "Audio & Allalar" : "Audio & Lullabies"}
                </h3>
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
                <div className="p-3 bg-slate-950 rounded-xl border border-white/10 space-y-2">
                  <p className="text-xs text-slate-200">
                    {lang === "uz" ? selectedStory.textUz : selectedStory.textEn}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => playStory(selectedStory)}
                      className="flex-1 py-2 bg-amber-500 text-slate-950 rounded-xl text-xs font-bold"
                    >
                      {playing
                        ? lang === "uz"
                          ? "🎶 Yangramoqda..."
                          : "🎶 Playing..."
                        : lang === "uz"
                        ? "▶️ Ohang"
                        : "▶️ Melody"}
                    </button>
                    <button
                      onClick={stopAudio}
                      className="px-3 py-2 bg-slate-800 rounded-xl text-xs font-bold"
                    >
                      ⏹
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 5. MULTFILMLAR (SAYTNING O'ZIDA VIDEOPLEER) */}
            {tab === "cartoons" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-2xl font-bold text-emerald-400">
                    🎬 {lang === "uz" ? "Multfilmlar (120 ta)" : "Cartoons (120)"}
                  </h3>
                  <span className="text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-3 py-1 rounded-full font-bold">
                    {lang === "uz" ? "1–10 Tekin • 11+ (3 Kr)" : "1–10 Free • 11+ (3 Cr)"}
                  </span>
                </div>

                {cartoonNotice && (
                  <p className="text-xs text-rose-300 bg-rose-950/50 border border-rose-500/40 rounded-xl p-2.5">
                    {cartoonNotice}
                  </p>
                )}

                {/* SAYTNING O'ZID
