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
  youtubeQuery: string;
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
    {
      questionUz: "Daraxtlar bizga nima beradi?",
      questionEn: "What do trees give us?",
      optionsUz: ["🍃 Toza havo va soya", "🧱 G'isht", "🔌 Sim"],
      optionsEn: ["🍃 Toza havo va soya", "🧱 G'isht", "🔌 Sim"],
      correctIndex: 0,
      explanationUz: "Daraxtlar toza havo va soya beradi.",
      explanationEn: "Trees give fresh air and shade.",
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
        questionUz: `"${clean}" mavzusida: Quyosh tizimidagi eng katta sayyora qaysi?`,
        questionEn: `On "${clean}": Which is the largest planet in our solar system?`,
        optionsUz: ["🪐 Yupiter", "🌙 Oy", "☄️ Kometa"],
        optionsEn: ["🪐 Jupiter", "🌙 Moon", "☄️ Comet"],
        correctIndex: 0,
        explanationUz: "Yupiter eng katta sayyora hisoblanadi.",
        explanationEn: "Jupiter is the largest planet.",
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

  if (/hayvon|animal|qush|mushuk|ayiq|quyon/i.test(lower)) {
    return [
      {
        questionUz: `"${clean}" mavzusida: Qaysi jonivor 'Miyov' deydi?`,
        questionEn: `On "${clean}": Which animal says 'Meow'?`,
        optionsUz: ["🐱 Mushuk", "🐶 Kuchuk", "🐮 Sigir"],
        optionsEn: ["🐱 Cat", "🐶 Dog", "🐮 Cow"],
        correctIndex: 0,
        explanationUz: "Mushuk 'miyov' deb ovoz chiqaradi.",
        explanationEn: "A cat says meow.",
      },
      {
        questionUz: `"${clean}" mavzusida: Qaysi jonivor osmonda ucha oladi?`,
        questionEn: `On "${clean}": Which creature can fly in the sky?`,
        optionsUz: ["🦅 Burgut / Qush", "🐢 Toshbaqa", "🐟 Baliq"],
        optionsEn: ["🦅 Eagle / Bird", "🐢 Turtle", "🐟 Fish"],
        correctIndex: 0,
        explanationUz: "Qushlar qanotlari yordamida uchadi.",
        explanationEn: "Birds fly using their wings.",
      },
      {
        questionUz: `"${clean}" mavzusida: Qaysi jonivor suvda yashaydi?`,
        questionEn: `On "${clean}": Which animal lives in water?`,
        optionsUz: ["🐠 Baliq", "🐪 Tuya", "🐿️ Olmaxon"],
        optionsEn: ["🐠 Fish", "🐪 Camel", "🐿️ Squirrel"],
        correctIndex: 0,
        explanationUz: "Baliqlar suvda yashaydi.",
        explanationEn: "Fish live in water.",
      },
    ];
  }

  if (/meva|sabzavot|fruit|food|ovqat/i.test(lower)) {
    return [
      {
        questionUz: `"${clean}" mavzusida: Qaysi meva odatda qizil yoki yashil bo'ladi?`,
        questionEn: `On "${clean}": Which fruit is often red or green?`,
        optionsUz: ["🍎 Olma", "🍌 Banan", "🍋 Limon"],
        optionsEn: ["🍎 Apple", "🍌 Banana", "🍋 Lemon"],
        correctIndex: 0,
        explanationUz: "Olma foydali va mazali meva.",
        explanationEn: "Apples are healthy and tasty.",
      },
      {
        questionUz: `"${clean}" mavzusida: Quyonchalar qaysi sabzavotni yaxshi ko'radi?`,
        questionEn: `On "${clean}": Which vegetable do bunnies love?`,
        optionsUz: ["🥕 Sabzi", "🧅 Piyoz", "🌶️ Achchiq qalampir"],
        optionsEn: ["🥕 Carrot", "🧅 Onion", "🌶️ Chili pepper"],
        correctIndex: 0,
        explanationUz: "Quyonchalar sabzini juda yaxshi ko'radi.",
        explanationEn: "Bunnies love carrots.",
      },
      {
        questionUz: `"${clean}" mavzusida: Ovqatlanishdan oldin nima qilish kerak?`,
        questionEn: `On "${clean}": What should we do before eating?`,
        optionsUz: ["🧼 Qo'lni yuvish", "📱 Telefon o'ynash", "👟 Poyabzalda yotish"],
        optionsEn: ["🧼 Wash hands", "📱 Play games", "👟 Lie in shoes"],
        correctIndex: 0,
        explanationUz: "Ovqatlanishdan oldin qo'lni sovunlab yuvish zarur.",
        explanationEn: "Washing hands before meals keeps us healthy.",
      },
    ];
  }

  return [
    {
      questionUz: `"${clean}" haqida 1-savol: "${clean}" ni eng yaxshi tushunish yo'li qaysi?`,
      questionEn: `Question 1 on "${clean}": What is the best way to understand "${clean}"?`,
      optionsUz: [
        `"${clean}" haqida misollar bilan o'rganish`,
        `"${clean}" ni umuman ko'rmaslik`,
        "Xatolardan qochib yurish",
      ],
      optionsEn: [
        `Learning "${clean}" with clear examples`,
        `Ignoring "${clean}" completely`,
        "Avoiding all practice",
      ],
      correctIndex: 0,
      explanationUz: `"${clean}" mavzusini misollar bilan o'rganish eng samarali usul.`,
      explanationEn: `Studying "${clean}" with examples works best.`,
    },
    {
      questionUz: `"${clean}" haqida 2-savol: "${clean}" mavzusida savol berish nima beradi?`,
      questionEn: `Question 2 on "${clean}": What does asking questions about "${clean}" give you?`,
      optionsUz: [
        "Yangi bilim va aniqlik",
        "Vaqtni behuda sarflash",
        "Hech qanday foyda bermaydi",
      ],
      optionsEn: [
        "New knowledge and clarity",
        "Wasting time",
        "No benefit at all",
      ],
      correctIndex: 0,
      explanationUz: `"${clean}" bo'yicha savol berish yangi bilimlarni mustahkamlaydi.`,
      explanationEn: `Asking questions about "${clean}" builds strong understanding.`,
    },
    {
      questionUz: `"${clean}" haqida 3-savol: "${clean}" bilimini mustahkamlash uchun nima qilish kerak?`,
      questionEn: `Question 3 on "${clean}": How should you practice "${clean}"?`,
      optionsUz: [
        `"${clean}" bo'yicha mashq va takrorlash`,
        "Bir marta o'qib unutish",
        "Darsni tashlab ketish",
      ],
      optionsEn: [
        `Practice and review "${clean}" regularly`,
        "Read once and forget",
        "Skip practicing",
      ],
      correctIndex: 0,
      explanationUz: `"${clean}" mavzusini muntazam takrorlash natijani oshiradi.`,
      explanationEn: `Regular review of "${clean}" improves results.`,
    },
  ];
}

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
    youtubeQuery: `${enSubjects[sIdx]} cartoon for kids`,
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
    ? `${out}, cute 3d cartoon style, clean background`
    : `${out}, cute 3d children illustration, bright colors`;
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("uz");
  const [tab, setTab] = useState<string | null>(null);
  const [credits, setCredits] = useState<number>(50);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  // Studio
  const [mode, setMode] = useState<"avatar" | "scene">("avatar");
  const [prompt, setPrompt] = useState<string>("");
  const [imgUrl, setImgUrl] = useState<string | null>(null);
  const [loadingImg, setLoadingImg] = useState<boolean>(false);

  // Education (multiple questions + custom topic/question matching)
  const [topic, setTopic] = useState<string>("matematika");
  const [customTopic, setCustomTopic] = useState<string>("");
  const [quizList, setQuizList] = useState<QuizQuestion[]>([]);
  const [quizIdx, setQuizIdx] = useState<number>(0);
  const [chosenOpt, setChosenOpt] = useState<number | null>(null);

  // Certificate + direct PNG download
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

  // Cartoons (120 items, 1..10 free, 11+ = 3 credits)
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
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(
      makePrompt(prompt, mode)
    )}?width=640&height=640&seed=${Math.floor(Math.random() * 99999)}&nologo=true`;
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
            ? "11-multfilmdan boshlab 3 Kredit kerak! Kredit balansingiz yetarli emas."
            : "Cartoons from #11 require 3 Credits! Not enough credits."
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
                title={lang === "uz" ? "Sozlamalar" : "Settings"}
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

            {/* 1. STUDIO */}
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
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm"
                />
                <button
                  onClick={genImg}
                  className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-bold text-sm"
                >
                  {loadingImg
                    ? "..."
                    : lang === "uz"
                    ? "Yaratish (5 Kredit)"
                    : "Generate (5 Credits)"}
                </button>
                {imgUrl && (
                  <img src={imgUrl} alt={prompt} className="w-full h-64 object-cover rounded-2xl" />
                )}
              </div>
            )}

            {/* 2. EDUCATION (MULTIPLE QUESTIONS + TOPIC MATCHED OPTIONS) */}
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
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm"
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

            {/* 3. CERTIFICATE + DIRECT PNG DOWNLOAD */}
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
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm"
                />

                <input
                  value={achievement}
                  onChange={(e) => setAchievement(e.target.value)}
                  placeholder={
                    lang === "uz"
                      ? "Yutuq nomi (masalan: Mental arifmetika chempioni)"
                      : "Achievement (e.g. Math Champion)"
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm"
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

            {/* 5. CARTOONS (120 ITEMS: 1..10 FREE, 11+ = 3 CREDITS) */}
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

                {activeCartoon && (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-400/50 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-emerald-300">
                        {activeCartoon.emoji}{" "}
                        {lang === "uz" ? activeCartoon.titleUz : activeCartoon.titleEn}
                      </span>
                      <button
                        onClick={() => setActiveCartoon(null)}
                        className="text-xs text-slate-400 hover:text-white"
                      >
                        {lang === "uz" ? "Yopish" : "Close"}
                      </button>
                    </div>
                    <p className="text-xs text-slate-300">
                      {lang === "uz" ? activeCartoon.synopsisUz : activeCartoon.synopsisEn}
                    </p>
                    <a
                      href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                        activeCartoon.youtubeQuery
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block mt-1 px-4 py-2 bg-emerald-500 text-slate-950 rounded-xl text-xs font-extrabold"
                    >
                      {lang === "uz" ? "▶️ Multfilmni Tomosha Qilish" : "▶️ Watch Cartoon"}
                    </a>
                  </div>
                )}

                <div className="flex gap-2 flex-wrap">
                  <input
                    value={cartoonSearch}
                    onChange={(e) => setCartoonSearch(e.target.value)}
                    placeholder={
                      lang === "uz" ? "Qidirish (nomi yoki 1..120)..." : "Search (name or 1..120)..."
                    }
                    className="flex-1 min-w-[180px] bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs"
                  />
                  {[
                    { key: "all", label: lang === "uz" ? "Hammasi" : "All" },
                    { key: lang === "uz" ? "Kulgili" : "Funny", label: lang === "uz" ? "😂 Kulgili" : "😂 Funny" },
                    {
                      key: lang === "uz" ? "Sarguzasht" : "Adventure",
                      label: lang === "uz" ? "🧭 Sarguzasht" : "🧭 Adventure",
                    },
                    { key: lang === "uz" ? "Sehrli" : "Magic", label: lang === "uz" ? "✨ Sehrli" : "✨ Magic" },
                  ].map((f) => (
                    <button
                      key={f.key}
                      onClick={() => setCartoonFilter(f.key)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold border ${
                        cartoonFilter === f.key
                          ? "bg-emerald-600 border-emerald-400"
                          : "bg-slate-950 border-slate-800 text-slate-300"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1">
                  {filteredCartoons.map((item) => {
                    const freeOrUnlocked =
                      item.id <= 10 || unlockedCartoonIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleOpenCartoon(item)}
                        className="p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-400/60 text-left flex items-center justify-between gap-2 transition"
                      >
                        <div>
                          <div className="text-xs font-bold text-white">
                            {item.emoji} {lang === "uz" ? item.titleUz : item.titleEn}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {(lang === "uz" ? item.tagUz : item.tagEn)} • {item.duration}
                          </div>
                        </div>
                        <span
                          className={`text-[10px] font-extrabold px-2 py-1 rounded-lg shrink-0 ${
                            freeOrUnlocked
                              ? "bg-emerald-500/20 text-emerald-300"
                              : "bg-amber-500/20 text-amber-300"
                          }`}
                        >
                          {freeOrUnlocked
                            ? lang === "uz"
                              ? "TEKIN"
                              : "FREE"
                            : lang === "uz"
                            ? "3 KREDIT"
                            : "3 CREDITS"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SETTINGS */}
            {tab === "settings" && (
              <div className="space-y-2">
                <h3 className="text-xl font-bold">
                  ⚙️ {lang === "uz" ? "Sozlamalar" : "Settings"}
                </h3>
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
        <div className="flex items-center gap-2 sm:gap-4 bg-slate-950/80 px-4 py-2 rounded-2xl border border-white/10 mx-auto sm:mx-0">
          <button onClick={() => setTab("studio")} className="p-2 text-center">
            <span className="text-lg block">🎨</span>
            <span className="text-[10px] text-slate-400">{lang === "uz" ? "Studio" : "Studio"}</span>
          </button>
          <button onClick={() => setTab("education")} className="p-2 text-center">
            <span className="text-lg block">🎓</span>
            <span className="text-[10px] text-slate-400">{lang === "uz" ? "Ta'lim" : "Learn"}</span>
          </button>
          <button onClick={() => setTab("certificate")} className="p-2 text-center">
            <span className="text-lg block">📜</span>
            <span className="text-[10px] text-slate-400">
              {lang === "uz" ? "Sertifikat" : "Cert"}
            </span>
          </button>
          <button onClick={() => setTab("audio")} className="p-2 text-center">
            <span className="text-lg block">🎵</span>
            <span className="text-[10px] text-slate-400">{lang === "uz" ? "Audio" : "Audio"}</span>
          </button>
          <button onClick={() => setTab("cartoons")} className="p-2 text-center">
            <span className="text-lg block">🎬</span>
            <span className="text-[10px] text-emerald-400 font-bold">
              {lang === "uz" ? "Multfilm" : "Cartoons"}
            </span>
          </button>
        </div>

        <div className="text-xs font-extrabold text-amber-400 mx-auto sm:mx-0">
          ⚡ {credits} {lang === "uz" ? "Kredit" : "Credits"}
        </div>
      </footer>
    </div>
  );
}
