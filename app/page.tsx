"use client";

import React, { useRef, useState } from "react";

type Lang = "uz" | "en";
type CertTheme = "gold" | "magic" | "sky";

interface StoryAudio {
  id: string;
  titleUz: string;
  titleEn: string;
  categoryUz: string;
  categoryEn: string;
  duration: string;
  textUz: string;
  textEn: string;
  melodyNotes: number[];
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

const UI_TEXT = {
  uz: {
    appTitle: "KidsAI Magic Studio",
    appSubtitle: "Bolalar uchun AI Ertak va Multfilmlar Portali",
    balanceLabel: "⚡ Balans:",
    availableBalance: "Mavjud Balans",
    creditsUnit: "Kredit",
    googleLogin: "Google bilan kirish",
    badge: "✨ Sehrli Sun'iy Intelekt Olamiga Xush Kelibsiz",
    heroTitle: "Farzandingiz uchun ertak va multfilmlarni AI bilan yarating!",
    heroSubtitle:
      "Quyidagi 4 ta bo'limdan birini tanlang yoki pastki menyu ikonkalarini bosib darhol foydalaning.",
    studioTitle: "AI Studio & Avatar",
    studioDesc: "3D va sehrli rasm hamda avatarlar yaratish",
    eduTitle: "Ta'lim Hub",
    eduDesc: "Interaktiv topishmoqlar va ta'limiy darslar",
    certTitle: "Sertifikat Maker",
    certDesc: "Nomli rag'batlantiruvchi sehrli diplomlar",
    audioTitle: "Audio & Allalar",
    audioDesc: "Ertak/alla matnlari va mayin ohangli pleer",
    buyCredits: "+ Kredit Olish",
    navStudio: "Studio",
    navEdu: "Ta'lim",
    navCert: "Sertifikat",
    navAudio: "Audio",
    avatarMode: "🧸 Avatar",
    sceneMode: "🌄 Rasm",
    studioModalTitle: "🎨 AI Studio & Avatar Generator",
    studioModalDesc: "Istalgan narsa yoki qahramonni yozing (o'zbekcha yoki inglizcha).",
    promptPlaceholder: "Masalan: ayiq, raketa, olma, mushukcha, mashina...",
    generateAvatarBtn: "Avatar Yaratish (5 Kredit)",
    generateSceneBtn: "Rasm Generatsiya Qilish (5 Kredit)",
    generatingBtn: "⏳ Yaratilmoqda...",
    emptyPromptErr: "Iltimos, rasm yoki avatar uchun so'z yozing.",
    noCreditsErr:
      "Kredit yetarli emas! Pastki o'ngdagi '+ Kredit Olish' orqali balansni to'ldiring.",
    requestLabel: "So'rov",
    aiPromptLabel: "AI prompt",
    eduModalTitle: "🎓 Ta'lim Hub (Interaktiv)",
    eduModalDesc: "Fan yo'nalishini tanlang yoki mavzu yozib interaktiv savol-javob boshlang.",
    mathTab: "🔢 Matematika",
    engTab: "🔤 Ingliz tili",
    natureTab: "🌿 Tabiat",
    customTopicPlaceholder: "Ixtiyoriy mavzu (masalan: sayyoralar, mevalar)...",
    createQuizBtn: "Interaktiv Savol Yaratish (3 Kredit)",
    correctMsg: "✅ To'g'ri! ",
    answerMsg: "💡 Javob: ",
    certModalTitle: "📜 Nomli Sertifikat Maker",
    certModalDesc:
      "Farzandingiz ismini, yutug'ini va ramka uslubini tanlang — chiroyli diplom tayyorlanadi.",
    childNamePlaceholder: "Farzandingiz ismi (masalan: Saodatjon)",
    achievementPlaceholder: "Yutuq nomi",
    defaultAchievement: "AI Ertak va Bilimlar Chempioni",
    themeGold: "🌟 Oltin Yulduz",
    themeMagic: "🦄 Sehrli Ertak",
    themeSky: "🚀 Osmonga Parvoz",
    createCertBtn: "Sertifikat Yaratish (2 Kredit)",
    emptyNameErr: "Iltimos, farzandingiz ismini kiriting.",
    certHeader: "✨ KidsAI Magic Studio Rasmiy Sertifikati ✨",
    certAwardedTo: "Faxriy yorliq va sertifikat egasi:",
    certAwardedFor: "uchun faxr bilan taqdirlanadi",
    certSignature: "KidsAI Magic Studio • Bolalar ijodiyoti markazi",
    certDateLabel: "Sana",
    printCertBtn: "🖨️ Chop etish / PDF",
    audioModalTitle: "🎵 AI Audioteka & Allalar",
    audioModalDesc: "Tayyor ertak/allani tanlang yoki yangi mavzu yarating.",
    newAudioPlaceholder: "Yangi ertak/alla mavzusi...",
    createAudioBtn: "+ Yaratish (4 Kr)",
    emptyAudioErr: "Ertak yoki alla mavzusini yozing.",
    playingMelodyBtn: "🎶 Mayin Ohang Yangramoqda...",
    playMelodyBtn: "▶️ Mayin Ohangni Yoqish",
    stopBtn: "⏹ To'xtatish",
    settingsTitle: "⚙️ Sozlamalar & Profil",
    settingsDesc: "Kreditlaringiz va hisob sozlamalari.",
    currentUserLabel: "Joriy foydalanuvchi:",
    buyTitle: "💎 Kredit Balansini To'ldirish",
    buyDesc: "O'zingizga qulay to'lov usulini tanlang:",
    asakaTitle: "🇺🇿 Asakabank Checkout (So'm)",
    asakaSub: "Uzcard / Humo orqali to'lov",
    asakaBtn: "Xarid qilish",
    visaTitle: "💳 Visa $10 USD (Telegram Bot)",
    visaSub: "50 Kredit avtomatik qo'shiladi",
    visaBtn: "Botga o'tish",
  },
  en: {
    appTitle: "KidsAI Magic Studio",
    appSubtitle: "AI Fairy Tales & Cartoons Portal for Kids",
    balanceLabel: "⚡ Balance:",
    availableBalance: "Available Balance",
    creditsUnit: "Credits",
    googleLogin: "Sign in with Google",
    badge: "✨ Welcome to the Magical AI World",
    heroTitle: "Create fairy tales and cartoons for your child with AI!",
    heroSubtitle:
      "Choose one of the 4 sections below or tap the bottom dock icons to start right away.",
    studioTitle: "AI Studio & Avatar",
    studioDesc: "Create 3D & magical images and avatars",
    eduTitle: "Learning Hub",
    eduDesc: "Interactive riddles and educational lessons",
    certTitle: "Certificate Maker",
    certDesc: "Personalized encouraging magic diplomas",
    audioTitle: "Audio & Lullabies",
    audioDesc: "Story/lullaby texts and gentle melody player",
    buyCredits: "+ Get Credits",
    navStudio: "Studio",
    navEdu: "Learn",
    navCert: "Certificate",
    navAudio: "Audio",
    avatarMode: "🧸 Avatar",
    sceneMode: "🌄 Scene",
    studioModalTitle: "🎨 AI Studio & Avatar Generator",
    studioModalDesc: "Type any object or character in Uzbek or English.",
    promptPlaceholder: "Example: bear, rocket, apple, kitten, car...",
    generateAvatarBtn: "Create Avatar (5 Credits)",
    generateSceneBtn: "Generate Image (5 Credits)",
    generatingBtn: "⏳ Creating...",
    emptyPromptErr: "Please enter a word or description.",
    noCreditsErr:
      "Not enough credits! Top up your balance using '+ Get Credits' at the bottom right.",
    requestLabel: "Prompt",
    aiPromptLabel: "AI prompt",
    eduModalTitle: "🎓 Learning Hub (Interactive)",
    eduModalDesc: "Pick a subject or enter a topic to start an interactive question.",
    mathTab: "🔢 Math",
    engTab: "🔤 English",
    natureTab: "🌿 Nature",
    customTopicPlaceholder: "Custom topic (e.g. planets, fruits)...",
    createQuizBtn: "Create Interactive Question (3 Credits)",
    correctMsg: "✅ Correct! ",
    answerMsg: "💡 Answer: ",
    certModalTitle: "📜 Personalized Certificate Maker",
    certModalDesc:
      "Enter your child's name, achievement, and frame style to generate a diploma.",
    childNamePlaceholder: "Child's name (e.g. Saodatjon)",
    achievementPlaceholder: "Achievement title",
    defaultAchievement: "AI Story & Knowledge Champion",
    themeGold: "🌟 Golden Star",
    themeMagic: "🦄 Magic Tale",
    themeSky: "🚀 Sky Voyager",
    createCertBtn: "Create Certificate (2 Credits)",
    emptyNameErr: "Please enter your child's name.",
    certHeader: "✨ KidsAI Magic Studio Official Certificate ✨",
    certAwardedTo: "Proudly presented to:",
    certAwardedFor: "for outstanding achievement in",
    certSignature: "KidsAI Magic Studio • Kids Creativity Center",
    certDateLabel: "Date",
    printCertBtn: "🖨️ Print / Save PDF",
    audioModalTitle: "🎵 AI Audio Library & Lullabies",
    audioModalDesc: "Pick a story/lullaby or create a new topic.",
    newAudioPlaceholder: "New story or lullaby topic...",
    createAudioBtn: "+ Create (4 Cr)",
    emptyAudioErr: "Please enter a story or lullaby topic.",
    playingMelodyBtn: "🎶 Gentle Melody Playing...",
    playMelodyBtn: "▶️ Play Gentle Melody",
    stopBtn: "⏹ Stop",
    settingsTitle: "⚙️ Settings & Profile",
    settingsDesc: "Your credits and account details.",
    currentUserLabel: "Current user:",
    buyTitle: "💎 Top Up Credit Balance",
    buyDesc: "Choose your preferred payment method:",
    asakaTitle: "🇺🇿 Asakabank Checkout (UZS)",
    asakaSub: "Pay via Uzcard / Humo",
    asakaBtn: "Buy Now",
    visaTitle: "💳 Visa $10 USD (Telegram Bot)",
    visaSub: "50 Credits added automatically",
    visaBtn: "Open Bot",
  },
};

const CERT_STYLES: Record<
  CertTheme,
  { wrapper: string; badge: string; accent: string; medal: string }
> = {
  gold: {
    wrapper:
      "bg-gradient-to-br from-amber-950/90 via-yellow-900/40 to-slate-950 border-2 border-amber-400/80 shadow-amber-500/20",
    badge: "bg-amber-400/20 text-amber-200 border-amber-400/40",
    accent: "text-amber-300",
    medal: "🏆",
  },
  magic: {
    wrapper:
      "bg-gradient-to-br from-fuchsia-950/90 via-purple-900/40 to-slate-950 border-2 border-pink-400/80 shadow-pink-500/20",
    badge: "bg-pink-400/20 text-pink-200 border-pink-400/40",
    accent: "text-pink-300",
    medal: "🪄",
  },
  sky: {
    wrapper:
      "bg-gradient-to-br from-sky-950/90 via-blue-900/40 to-slate-950 border-2 border-sky-400/80 shadow-sky-500/20",
    badge: "bg-sky-400/20 text-sky-200 border-sky-400/40",
    accent: "text-sky-300",
    medal: "🌟",
  },
};

const AUDIO_STORIES: StoryAudio[] = [
  {
    id: "1",
    titleUz: "Yulduzlar Sari Parvoz",
    titleEn: "Flight to the Stars",
    categoryUz: "Bolalar qo'shig'i / Ertak",
    categoryEn: "Kids Song / Fairy Tale",
    duration: "01:45",
    textUz:
      "Yulduzlar bilan birga, parvoz etamiz ko'kka. Sehrli osmonda bizni kutmoqda mo'jiza.",
    textEn:
      "Together with the stars, we soar into the sky. Wonders await us in the magical night sky.",
    melodyNotes: [392.0, 440.0, 523.25, 587.33, 659.25, 587.33, 523.25, 440.0],
    tempoMs: 650,
    waveType: "triangle",
  },
  {
    id: "2",
    titleUz: "Shirin Uyqu Allasi",
    titleEn: "Sweet Sleep Lullaby",
    categoryUz: "Alla qo'shig'i",
    categoryEn: "Lullaby",
    duration: "02:30",
    textUz:
      "Allayo-allo, oy chiqdi yorqin. Shirin tushlar ko'rib, uxlab qolgin tinch.",
    textEn:
      "Hush-a-bye, the bright moon has risen. Dream sweet dreams and sleep peacefully.",
    melodyNotes: [261.63, 220.0, 246.94, 196.0, 220.0, 196.0, 174.61, 196.0],
    tempoMs: 1150,
    waveType: "sine",
  },
  {
    id: "3",
    titleUz: "Kichik Ayiqchaning Sehrli O'rmon Sarguzashtlari",
    titleEn: "Little Bear's Magical Forest Adventures",
    categoryUz: "Sarguzasht ertak",
    categoryEn: "Adventure Story",
    duration: "02:10",
    textUz:
      "Kichkina ayiqcha yashil o'rmonda quyoncha va kamalakni topib, quvnoq o'yin boshladi.",
    textEn:
      "Little bear found a bunny and a rainbow in the green forest and started a cheerful game.",
    melodyNotes: [329.63, 392.0, 440.0, 392.0, 493.88, 523.25, 440.0, 392.0],
    tempoMs: 750,
    waveType: "triangle",
  },
];

const LESSON_BANKS: Record<string, QuizQuestion[]> = {
  matematika: [
    {
      questionUz:
        "O'rmonda 4 ta quyoncha sabzi yeyotgan edi. Ularga yana 3 ta quyoncha qo'shildi. Jami nechta quyoncha bo'ldi?",
      questionEn:
        "4 bunnies were eating carrots in the forest. 3 more bunnies joined them. How many bunnies in total?",
      optionsUz: ["6 ta", "7 ta", "8 ta"],
      optionsEn: ["6", "7", "8"],
      correctIndex: 1,
      explanationUz: "4 + 3 = 7 ta quyoncha bo'ladi!",
      explanationEn: "4 + 3 = 7 bunnies in total!",
    },
  ],
  ingliz: [
    {
      questionUz: "Ingliz tilida 'Quyon' qaysi so'zga mos keladi?",
      questionEn: "Which word means 'Quyon' (bunnies) in English?",
      optionsUz: ["🐇 Rabbit", "🐻 Bear", "🦊 Fox"],
      optionsEn: ["🐇 Rabbit", "🐻 Bear", "🦊 Fox"],
      correctIndex: 0,
      explanationUz: "'Rabbit' — quyon degani.",
      explanationEn: "'Rabbit' means quyon in Uzbek.",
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
  ],
};

function buildUniversalPrompt(input: string, mode: "avatar" | "scene"): string {
  const dictionary: Array<[RegExp, string]> = [
    [/\bayiqcha\b|\bayiq\b/gi, "brown bear"],
    [/\bquyoncha\b|\bquyon\b/gi, "white rabbit"],
    [/\bmushukcha\b|\bmushuk\b/gi, "kitten"],
    [/\bkuchukcha\b|\bkuchuk\b|\bit\b/gi, "puppy"],
    [/\bsher\b/gi, "baby lion"],
    [/\btulki\b/gi, "orange fox"],
    [/\bbo'ri\b|\bbori\b/gi, "wolf"],
    [/\bot\b|\botcha\b/gi, "horse"],
    [/\bfil\b/gi, "elephant"],
    [/\bqush\b|\bqushcha\b/gi, "bird"],
    [/\bsabzi\b/gi, "carrot"],
    [/\bolma\b/gi, "red apple"],
    [/\bmashina\b|\bavtomobil\b/gi, "toy car"],
    [/\braketa\b/gi, "space rocket"],
    [/\buy\b/gi, "cozy house"],
    [/\bo'rmon\b|\bormon\b/gi, "forest"],
    [/\byulduz\b|\byulduzlar\b/gi, "stars"],
    [/\boy\b/gi, "moon"],
    [/\bkamalak\b/gi, "rainbow"],
  ];

  let subject = input.trim().toLowerCase();
  for (const [pattern, replacement] of dictionary) {
    subject = subject.replace(pattern, replacement);
  }

  if (mode === "avatar") {
    return `${subject}, cute 3d cartoon character style, bright colors, clean background, high detail`;
  }
  return `${subject}, cute 3d children illustration style, vibrant colors, clear subject, high detail`;
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("uz");
  const t = UI_TEXT[lang];

  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [userCredits, setUserCredits] = useState<number>(50);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  const [studioMode, setStudioMode] = useState<"avatar" | "scene">("avatar");
  const [promptText, setPromptText] = useState<string>("");
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [usedEnglishPrompt, setUsedEnglishPrompt] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [studioError, setStudioError] = useState<string | null>(null);

  const [lessonTopic, setLessonTopic] = useState<string>("matematika");
  const [customQuizPrompt, setCustomQuizPrompt] = useState<string>("");
  const [activeQuiz, setActiveQuiz] = useState<QuizQuestion | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [eduError, setEduError] = useState<string | null>(null);

  const [childName, setChildName] = useState<string>("");
  const [achievementTitle, setAchievementTitle] = useState<string>("");
  const [certTheme, setCertTheme] = useState<CertTheme>("gold");
  const [generatedCert, setGeneratedCert] = useState<{
    name: string;
    achievement: string;
    date: string;
    theme: CertTheme;
  } | null>(null);
  const [certError, setCertError] = useState<string | null>(null);

  const [stories, setStories] = useState<StoryAudio[]>(AUDIO_STORIES);
  const [selectedStory, setSelectedStory] = useState<StoryAudio>(AUDIO_STORIES[0]);
  const [customAudioPrompt, setCustomAudioPrompt] = useState<string>("");
  const [isPlayingMelody, setIsPlayingMelody] = useState<boolean>(false);
  const [audioNotice, setAudioNotice] = useState<string | null>(null);
  const [audioError, setAudioError] = useState<string | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const melodyTimerRef = useRef<number | null>(null);

  const spendCredits = (cost: number, setErr: (msg: string | null) => void) => {
    setErr(null);
    if (userCredits < cost) {
      setErr(t.noCreditsErr);
      return false;
    }
    setUserCredits((prev) => Math.max(0, prev - cost));
    return true;
  };

  const handleGenerateImage = () => {
    setStudioError(null);
    const cleanPrompt = promptText.trim();
    if (!cleanPrompt) {
      setStudioError(t.emptyPromptErr);
      return;
    }
    if (!spendCredits(5, setStudioError)) return;

    setIsGenerating(true);
    const englishPrompt = buildUniversalPrompt(cleanPrompt, studioMode);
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

  const handleStartLesson = () => {
    setEduError(null);
    setSelectedAnswer(null);
    if (!spendCredits(3, setEduError)) return;

    const cleanCustom = customQuizPrompt.trim();
    if (cleanCustom) {
      setActiveQuiz({
        questionUz: `"${cleanCustom}" mavzusida savol: Bolalar uchun eng muhim odat qaysi?`,
        questionEn: `Question about "${cleanCustom}": What is a helpful habit for kids?`,
        optionsUz: [
          "Qiziquvchan va izlanuvchan bo'lish",
          "Shoshilib xato qilish",
          "Savol bermaslik",
        ],
        optionsEn: [
          "Being curious and exploring",
          "Rushing without checking",
          "Never asking questions",
        ],
        correctIndex: 0,
        explanationUz: `"${cleanCustom}" mavzusida savol berish eng foydali odat!`,
        explanationEn: `Asking questions about "${cleanCustom}" helps you learn best!`,
      });
      return;
    }

    const pool = LESSON_BANKS[lessonTopic] || LESSON_BANKS.matematika;
    const randomItem = pool[Math.floor(Math.random() * pool.length)];
    setActiveQuiz(randomItem);
  };

  const handleCreateCertificate = () => {
    setCertError(null);
    const cleanName = childName.trim();
    if (!cleanName) {
      setCertError(t.emptyNameErr);
      return;
    }
    if (!spendCredits(2, setCertError)) return;

    const today = new Date().toLocaleDateString(lang === "uz" ? "uz-UZ" : "en-US");
    setGeneratedCert({
      name: cleanName,
      achievement: achievementTitle.trim() || t.defaultAchievement,
      date: today,
      theme: certTheme,
    });
  };

  const stopAudioPlayback = () => {
    if (melodyTimerRef.current !== null) {
      window.clearInterval(melodyTimerRef.current);
      melodyTimerRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setIsPlayingMelody(false);
  };

  const playGentleLullabyMelody = (story: StoryAudio) => {
    stopAudioPlayback();
    setSelectedStory(story);
    const title = lang === "uz" ? story.titleUz : story.titleEn;
    setAudioNotice(`"${title}" uchun alohida kuy va tezlik yoqildi.`);

    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      const notes = story.melodyNotes;
      let step = 0;

      const playTone = (freq: number) => {
        if (!audioCtxRef.current) return;
        const now = audioCtxRef.current.currentTime;
        const osc = audioCtxRef.current.createOscillator();
        const gain = audioCtxRef.current.createGain();

        osc.type = story.waveType;
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.06, now + 0.15);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + story.tempoMs / 1000 + 0.15);

        osc.connect(gain);
        gain.connect(audioCtxRef.current.destination);

        osc.start(now);
        osc.stop(now + story.tempoMs / 1000 + 0.2);
      };

      playTone(notes[0]);
      setIsPlayingMelody(true);

      melodyTimerRef.current = window.setInterval(() => {
        step = (step + 1) % notes.length;
        playTone(notes[step]);
      }, story.tempoMs);
    } catch {
      setIsPlayingMelody(false);
    }
  };

  const handleGenerateCustomAudio = () => {
    setAudioError(null);
    const cleanTopic = customAudioPrompt.trim();
    if (!cleanTopic) {
      setAudioError(t.emptyAudioErr);
      return;
    }
    if (!spendCredits(4, setAudioError)) return;

    const isLullaby = /alla|uyqu|lullaby|sleep/i.test(cleanTopic);
    const newStory: StoryAudio = {
      id: String(Date.now()),
      titleUz: cleanTopic,
      titleEn: cleanTopic,
      categoryUz: isLullaby ? "Alla qo'shig'i" : "AI Ertak",
      categoryEn: isLullaby ? "Lullaby" : "AI Story",
      duration: "01:30",
      textUz: `Sehrli kechada "${cleanTopic}" haqida chiroyli hikoya boshlanadi.`,
      textEn: `A gentle tale about "${cleanTopic}" begins in the magical evening.`,
      melodyNotes: isLullaby
        ? [261.63, 220.0, 246.94, 196.0, 220.0, 196.0, 174.61, 196.0]
        : [349.23, 392.0, 440.0, 523.25, 440.0, 392.0, 349.23, 329.63],
      tempoMs: isLullaby ? 1100 : 720,
      waveType: isLullaby ? "sine" : "triangle",
    };

    setStories((prev) => [newStory, ...prev]);
    playGentleLullabyMelody(newStory);
  };

  const activeCertStyle = CERT_STYLES[generatedCert?.theme || certTheme];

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
              {t.appTitle}
            </h1>
            <p className="text-xs text-slate-400">{t.appSubtitle}</p>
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
            <span className="text-amber-400 text-sm font-semibold">{t.balanceLabel}</span>
            <span className="text-white font-bold text-base">
              {userCredits} {t.creditsUnit}
            </span>
          </div>

          {!isLoggedIn ? (
            <button
              onClick={() => setIsLoggedIn(true)}
              className="bg-white text-slate-900 hover:bg-slate-100 px-4 py-2 rounded-xl font-bold text-sm shadow-md"
            >
              {t.googleLogin}
            </button>
          ) : (
            <div className="w-9 h-9 rounded-full bg-purple-600 flex items-center justify-center font-bold text-white border-2 border-purple-400">
              SX
            </div>
          )}
        </div>
      </header>

      {/* HERO MAIN */}
      <main className="max-w-6xl mx-auto px-6 py-12 flex-1 flex flex-col items-center justify-center text-center z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-6">
          <span>{t.badge}</span>
        </div>

        <h2 className="text-4xl sm:text-6xl font-black tracking-tight mb-6 bg-gradient-to-r from-white via-slate-200 to-purple-200 bg-clip-text text-transparent max-w-3xl leading-tight">
          {t.heroTitle}
        </h2>

        <p className="text-slate-400 text-base sm:text-lg max-w-2xl mb-10">{t.heroSubtitle}</p>

        {/* 4 BO'LIM CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-5xl">
          <div
            onClick={() => setActiveTab("studio")}
            className="p-6 rounded-3xl bg-gradient-to-b from-purple-900/40 to-slate-900/80 border border-purple-500/20 hover:border-purple-500/60 transition cursor-pointer text-left shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center text-2xl mb-4">
              🎨
            </div>
            <h3 className="text-lg font-bold text-white mb-1">{t.studioTitle}</h3>
            <p className="text-xs text-slate-400">{t.studioDesc}</p>
          </div>

          <div
            onClick={() => setActiveTab("education")}
            className="p-6 rounded-3xl bg-gradient-to-b from-blue-900/40 to-slate-900/80 border border-blue-500/20 hover:border-blue-500/60 transition cursor-pointer text-left shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center text-2xl mb-4">
              🎓
            </div>
            <h3 className="text-lg font-bold text-white mb-1">{t.eduTitle}</h3>
            <p className="text-xs text-slate-400">{t.eduDesc}</p>
          </div>

          <div
            onClick={() => setActiveTab("certificate")}
            className="p-6 rounded-3xl bg-gradient-to-b from-pink-900/40 to-slate-900/80 border border-pink-500/20 hover:border-pink-500/60 transition cursor-pointer text-left shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-pink-500/20 flex items-center justify-center text-2xl mb-4">
              📜
            </div>
            <h3 className="text-lg font-bold text-white mb-1">{t.certTitle}</h3>
            <p className="text-xs text-slate-400">{t.certDesc}</p>
          </div>

          <div
            onClick={() => setActiveTab("audio")}
            className="p-6 rounded-3xl bg-gradient-to-b from-amber-900/40 to-slate-900/80 border border-amber-500/20 hover:border-amber-500/60 transition cursor-pointer text-left shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 flex items-center justify-center text-2xl mb-4">
              🎵
            </div>
            <h3 className="text-lg font-bold text-white mb-1">{t.audioTitle}</h3>
            <p className="text-xs text-slate-400">{t.audioDesc}</p>
          </div>
        </div>
      </main>

      {/* MODALS */}
      {activeTab
