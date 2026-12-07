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
  tagUz: string;
  tagEn: string;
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
  const tagsUz = ["Kulgili", "Sarguzasht", "Sehrli"];
  const tagsEn = ["Funny", "Adventure", "Magic"];
  const emojis = ["🐻", "🐰", "🚀", "🦄", "🐱", "🐼", "🦖", "🌈", "🎈", "🐵"];
  const uzTitles = [
    "Quvnoq Ayiqcha",
    "Sakrovchi Quyoncha",
    "Kichik Raketa",
    "Sehrli Ponich",
    "Mushukcha Sarguzashti",
  ];
  const enTitles = [
    "Cheerful Bear",
    "Hoppy Bunny",
    "Tiny Rocket",
    "Magic Pony",
    "Kitten Adventure",
  ];

  const tIdx = idx % uzTitles.length;
  const tagIdx = idx % 3;

  return {
    id: num,
    titleUz: `${uzTitles[tIdx]} — ${num}-qism`,
    titleEn: `${enTitles[tIdx]} — Ep. ${num}`,
    tagUz: tagsUz[tagIdx],
    tagEn: tagsEn[tagIdx],
    duration: `0${3 + (idx % 5)}:30`,
    emoji: emojis[idx % emojis.length],
    synopsisUz: `${uzTitles[tIdx]} kulgili voqealarga tushib, do'stlari bilan birga sirli topishmoqni yechadi.`,
    synopsisEn: `${enTitles[tIdx]} goes on a funny journey with cheerful friends.`,
    embedId: SAMPLE_YOUTUBE_IDS[idx % SAMPLE_YOUTUBE_IDS.length],
  };
});

export default function Home() {
  const [lang, setLang] = useState<Lang>("uz");
  const [tab, setTab] = useState<string | null>(null);
  const [credits, setCredits] = useState<number>(50);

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

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between font-sans p-4">
      {/* HEADER */}
      <header className="flex items-center justify-between border-b border-white/10 pb-4 flex-wrap gap-3">
        <div className="font-black text-xl text-purple-400">🪄 KidsAI Magic Studio</div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLang("uz")}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
              lang === "uz" ? "bg-purple-600 text-white" : "bg-slate-800 text-slate-400"
            }`}
          >
            UZ
          </button>
          <button
            onClick={() => setLang("en")}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
              lang === "en" ? "bg-purple-600 text-white" : "bg-slate-800 text-slate-400"
            }`}
          >
            EN
          </button>
          <span className="text-sm font-bold text-amber-400">
            ⚡ {credits} {lang === "uz" ? "Kredit" : "Credits"}
          </span>
        </div>
      </header>

      {/* MAIN CARDS */}
      <main className="my-auto py-8 text-center max-w-5xl mx-auto w-full">
        <h1 className="text-3xl sm:text-5xl font-black mb-6">
          {lang === "uz"
            ? "Farzandingiz uchun AI Studio, Ta'lim, Sertifikat va Multfilmlar!"
            : "AI Studio, Learning, Certificates & Cartoons for Kids!"}
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <button
            onClick={() => setTab("studio")}
            className="p-5 rounded-2xl bg-slate-900 border border-purple-500/30 font-bold text-base hover:border-purple-400"
          >
            🎨 {lang === "uz" ? "Avatar & Rasm" : "Avatar & Image"}
          </button>
          <button
            onClick={() => setTab("education")}
            className="p-5 rounded-2xl bg-slate-900 border border-blue-500/30 font-bold text-base hover:border-blue-400"
          >
            🎓 {lang === "uz" ? "Ta'lim Hub" : "Learning Hub"}
          </button>
          <button
            onClick={() => setTab("cert")}
            className="p-5 rounded-2xl bg-slate-900 border border-pink-500/30 font-bold text-base hover:border-pink-400"
          >
            📜 {lang === "uz" ? "Sertifikat Maker" : "Certificate Maker"}
          </button>
          <button
            onClick={() => setTab("audio")}
            className="p-5 rounded-2xl bg-slate-900 border border-amber-500/30 font-bold text-base hover:border-amber-400"
          >
            🎵 {lang === "uz" ? "Audio & Allalar" : "Audio & Lullabies"}
          </button>
          <button
            onClick={() => setTab("cartoons")}
            className="p-5 rounded-2xl bg-gradient-to-br from-emerald-900/50 to-slate-900 border border-emerald-400/50 font-bold text-base text-emerald-300 hover:border-emerald-300"
          >
            🎬 {lang === "uz" ? "Multfilmlar (120)" : "Cartoons (120)"}
          </button>
        </div>
      </main>

      {/* MODALS */}
      {tab && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-purple-500/40 rounded-3xl p-6 max-w-xl w-full relative my-auto max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => {
                stopAudio();
                setActiveCartoon(null);
                setTab(null);
              }}
              className="absolute top-4 right-4 bg-slate-800 text-slate-400 hover:text-white px-3 py-1 rounded-xl text-xs font-bold"
            >
              ✕
            </button>

            {/* 1. STUDIO (RASM / AVATAR) */}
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
                  className="w-full py-3 bg-purple-600 hover:bg-purple-500 rounded-xl font-bold text-sm"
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
                <input
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder={lang === "uz" ? "Ism kiriting" : "Child's name"}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm text-white"
                />
                <input
                  value={achievement}
                  onChange={(e) => setAchievement(e.target.value)}
                  placeholder={
                    lang === "uz" ? "Yutuq nomi" : "Achievement title"
                  }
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

            {/* 5. CARTOONS (SAYTNING O'ZIDA EMBED PLEER) */}
            {tab === "cartoons" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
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

                {/* SAYTNING O'ZIDAGI VIDEOPLEER */}
                {activeCartoon && (
                  <div className="p-3 rounded-2xl bg-slate-950 border border-emerald-400/50 space-y-2">
                    <div className="flex justify-between items-center text-xs font-bold text-emerald-300">
                      <span>
                        {activeCartoon.emoji}{" "}
                        {lang === "uz" ? activeCartoon.titleUz : activeCartoon.titleEn}
                      </span>
                      <button
                        onClick={() => setActiveCartoon(null)}
                        className="text-slate-400 hover:text-white"
                      >
                        ✕
                      </button>
                    </div>

                    <div className="w-full aspect-video rounded-xl overflow-hidden bg-black">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${activeCartoon.embedId}?autoplay=1&rel=0`}
                        title={activeCartoon.titleUz}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto">
                  {CARTOONS.map((item) => {
                    const freeOrUnlocked = item.id <= 10 || unlockedIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleOpenCartoon(item)}
                        className="p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-400/60 text-left flex justify-between items-center"
                      >
                        <div>
                          <div className="text-xs font-bold text-white">
                            {item.emoji} {lang === "uz" ? item.titleUz : item.titleEn}
                          </div>
                          <div className="text-[10px] text-slate-400">{item.duration}</div>
                        </div>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded ${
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
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="text-center text-xs text-slate-500 pt-3 border-t border-white/10">
        KidsAI Magic Studio • UZ / EN
      </footer>
    </div>
  );
}
