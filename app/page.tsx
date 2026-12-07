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

function parseDurationToSeconds(durationStr: string): number {
  const parts = durationStr.split(":").map((n) => parseInt(n, 10));
  if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
    return Math.max(15, parts[0] * 60 + parts[1]);
  }
  return 105;
}

function formatSeconds(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

const DEFAULT_SONGS: SongTrack[] = [
  {
    id: "1",
    title: "Twinkle Star Rocket",
    styleLabel: "Soft Kids Melody (EN)",
    duration: "01:45",
    lyricsEn:
      "Up so high among the stars,\nZooming past the moon and Mars.\nSing a gentle, shiny song,\nLittle dreamers come along.",
    notes: [523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 523.25],
    tempoMs: 820,
  },
  {
    id: "2",
    title: "Moonlight Sleep Lullaby",
    styleLabel: "Gentle Lullaby (EN)",
    duration: "02:20",
    lyricsEn:
      "Softly now the moon is bright,\nWhispering goodnight, goodnight.\nClose your eyes and drift away,\nSweetest dreams until new day.",
    notes: [440.0, 493.88, 523.25, 440.0, 392.0, 440.0, 349.23, 392.0],
    tempoMs: 1080,
  },
  {
    id: "3",
    title: "Happy Bear & Friends",
    styleLabel: "Warm Gentle Vibe (EN)",
    duration: "02:05",
    lyricsEn:
      "Clap your hands and jump around,\nLaughing is the sweetest sound.\nIn the sunny meadow green,\nBest adventures ever seen.",
    notes: [523.25, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 523.25],
    tempoMs: 860,
  },
];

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

const CARTOONS_150: CartoonItem[] = Array.from({ length: 150 }, (_, idx) => {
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
    duration: `0${3 + (idx % 6)}:${String((idx * 9) % 60).padStart(2, "0")}`,
    emoji: series.emoji,
    synopsisUz: series.uzDesc,
    synopsisEn: series.enDesc,
    embedId: series.embedId,
  };
});

function buildEnglishSongFromPrompt(rawTopic: string): SongTrack {
  const topic = rawTopic.trim() || "Gentle Starlight";
  const lower = topic.toLowerCase();
  const isSleepy = /sleep|lullaby|night|moon|dream|alla|uyqu|soft|calm/i.test(lower);

  const lyricsEn = isSleepy
    ? `Gentle breeze on "${topic}" night,\nSilver moon is shining bright.\nRest your head and breathe so slow,\nPeaceful dreams begin to grow.`
    : `Softly sing for "${topic}" today,\nWarm and joyful, hip hooray.\nStep by step and full of cheer,\nLittle wonders all are here.`;

  const notes = isSleepy
    ? [440.0, 493.88, 523.25, 440.0, 392.0, 440.0, 349.23, 392.0]
    : [523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 523.25];

  return {
    id: String(Date.now()),
    title: `${topic} (Soft EN Song)`,
    styleLabel: isSleepy ? "Gentle English Lullaby" : "Soft English Kids Song",
    duration: "01:45",
    lyricsEn,
    notes,
    tempoMs: isSleepy ? 1050 : 840,
  };
}

function generateCustomTestsForQuery(rawInput: string, count: number): QuizQuestion[] {
  const query = rawInput.trim() || "General Knowledge";
  const safeCount = Math.min(20, Math.max(10, count));

  const templates: Array<{
    qUz: (s: string, n: number) => string;
    qEn: (s: string, n: number) => string;
    optUz: (s: string) => string[];
    optEn: (s: string) => string[];
    expUz: (s: string) => string;
    expEn: (s: string) => string;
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
      optionsUz: tpl.optUz(query),
      optionsEn: tpl.optEn(query),
      correctIndex: 0,
      explanationUz: tpl.expUz(query),
      explanationEn: tpl.expEn(query),
    });
  }
  return results;
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("uz");
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [userCredits, setUserCredits] = useState<number>(50);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  // Multfilmlar (150 ta: 1-10 tekin, 11-150 pullik)
  const [unlockedCartoonIds, setUnlockedCartoonIds] = useState<number[]>([
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  ]);
  const [activeCartoon, setActiveCartoon] = useState<CartoonItem | null>(null);
  const [cartoonFilter, setCartoonFilter] = useState<string>("all");
  const [cartoonSearch, setCartoonSearch] = useState<string>("");
  const [cartoonNotice, setCartoonNotice] = useState<string | null>(null);

  // Ta'lim Hub (10-20 ta test)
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

  // Ingliz tilida mayin ovoz + juda mayin fon musiqasi + belgilangan minutgacha ijro
  const [songs, setSongs] = useState<SongTrack[]>(DEFAULT_SONGS);
  const [selectedSong, setSelectedSong] = useState<SongTrack>(DEFAULT_SONGS[0]);
  const [songTopicPrompt, setSongTopicPrompt] = useState<string>("");
  const [isPlayingMelody, setIsPlayingMelody] = useState<boolean>(false);
  const [isSingingWithMusic, setIsSingingWithMusic] = useState<boolean>(false);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [totalSec, setTotalSec] = useState<number>(105);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const melodyTimerRef = useRef<number | null>(null);
  const clockTimerRef = useRef<number | null>(null);
  const voiceLoopTimerRef = useRef<number | null>(null);
  const activeSessionRef = useRef<boolean>(false);

  const stopAllAudio = () => {
    activeSessionRef.current = false;

    if (melodyTimerRef.current !== null) {
      window.clearInterval(melodyTimerRef.current);
      melodyTimerRef.current = null;
    }
    if (clockTimerRef.current !== null) {
      window.clearInterval(clockTimerRef.current);
      clockTimerRef.current = null;
    }
    if (voiceLoopTimerRef.current !== null) {
      window.clearTimeout(voiceLoopTimerRef.current);
      voiceLoopTimerRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    setIsPlayingMelody(false);
    setIsSingingWithMusic(false);
    setElapsedSec(0);
  };

  // Juda mayin, yumshoq fon musiqasi (ovozdan ancha pastroq balandlikda)
  const startSoftBackgroundMusic = (track: SongTrack) => {
    if (melodyTimerRef.current !== null) {
      window.clearInterval(melodyTimerRef.current);
      melodyTimerRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }

    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(900, ctx.currentTime);
      filter.connect(ctx.destination);

      const notes = track.notes;
      let step = 0;

      const playSoftNote = (freq: number) => {
        if (!audioCtxRef.current || !activeSessionRef.current) return;
        const now = audioCtxRef.current.currentTime;
        const osc = audioCtxRef.current.createOscillator();
        const gain = audioCtxRef.current.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq * 0.5, now);

        // Mayin va ovozga xalaqit bermaydigan yumshoq fon musiqasi
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.011, now + 0.22);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + track.tempoMs / 1000 + 0.15);

        osc.connect(gain);
        gain.connect(filter);

        osc.start(now);
        osc.stop(now + track.tempoMs / 1000 + 0.18);
      };

      playSoftNote(notes[0]);
      melodyTimerRef.current = window.setInterval(() => {
        step = (step + 1) % notes.length;
        playSoftNote(notes[step]);
      }, track.tempoMs);
    } catch {
      // AudioContext cheklovlarida xavfsiz davom etadi
    }
  };

  // Yozilgan minut (masalan 01:45 -> 105s) tugaguncha vaqt hisoblagichi
  const startDurationClock = (durationText: string) => {
    if (clockTimerRef.current !== null) {
      window.clearInterval(clockTimerRef.current);
      clockTimerRef.current = null;
    }

    const targetSeconds = parseDurationToSeconds(durationText);
    setTotalSec(targetSeconds);
    setElapsedSec(0);

    clockTimerRef.current = window.setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 1 >= targetSeconds) {
          stopAllAudio();
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
  };

  const playSongMelodyOnly = (track: SongTrack) => {
    stopAllAudio();
    activeSessionRef.current = true;
    setSelectedSong(track);
    setIsPlayingMelody(true);
    startSoftBackgroundMusic(track);
    startDurationClock(track.duration);
  };

  // Mayin, ingichka/yumshoq ovoz + mayin fon musiqasi + yozilgan minutgacha ijro
  const singSoftlyWithMusic = (track: SongTrack) => {
    stopAllAudio();
    activeSessionRef.current = true;
    setSelectedSong(track);
    setIsSingingWithMusic(true);
    startSoftBackgroundMusic(track);
    startDurationClock(track.duration);

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const cleanLyrics = track.lyricsEn.replace(/\n+/g, ". ");

      const speakOnce = () => {
        if (!activeSessionRef.current) return;
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(cleanLyrics);
        utter.lang = "en-US";
        utter.rate = 0.85; // Mayin, bosiq sur'at
        utter.pitch = 1.38; // Yo'g'on emas, mayin va yumshoq ovoz
        utter.volume = 0.28; // Quloqqa yoqimli mayin ovoz

        const voices = window.speechSynthesis.getVoices();
        const softFemaleVoice =
          voices.find(
            (v) =>
              v.lang.toLowerCase().startsWith("en") &&
              /female|zira|samantha|victoria|aria|google|jenny|moira/i.test(v.name)
          ) || voices.find((v) => v.lang.toLowerCase().startsWith("en"));

        if (softFemaleVoice) {
          utter.voice = softFemaleVoice;
        }

        utter.onend = () => {
          if (!activeSessionRef.current) return;
          voiceLoopTimerRef.current = window.setTimeout(() => {
            if (activeSessionRef.current) {
              speakOnce();
            }
          }, 1200);
        };

        window.speechSynthesis.speak(utter);
      };

      speakOnce();
    }
  };

  const handleCreateEnglishSong = () => {
    if (!songTopicPrompt.trim() || userCredits < 4) return;
    setUserCredits((c) => Math.max(0, c - 4));
    const newSong = buildEnglishSongFromPrompt(songTopicPrompt);
    setSongs((prev) => [newSong, ...prev]);
    setSongTopicPrompt("");
    singSoftlyWithMusic(newSong);
  };

  const handleOpenCartoon = (item: CartoonItem) => {
    setCartoonNotice(null);
    const isFree = item.id <= 10 || unlockedCartoonIds.includes(item.id);
    if (!isFree) {
      if (userCredits < 3) {
        setCartoonNotice(
          lang === "uz"
            ? "11–150-multfilmlar pullik (3 Kredit). Balansingiz yetarli emas!"
            : "Cartoons #11–#150 cost 3 Credits. Not enough balance!"
        );
        return;
      }
      setUserCredits((c) => Math.max(0, c - 3));
      setUnlockedCartoonIds((prev) => [...prev, item.id]);
    }
    setActiveCartoon(item);
    setActiveTab("cartoons");
  };

  const filteredCartoons = CARTOONS_150.filter((c) => {
    const tagVal = lang === "uz" ? c.tagUz : c.tagEn;
    const matchFilter = cartoonFilter === "all" || tagVal === cartoonFilter;
    const q = cartoonSearch.trim().toLowerCase();
    const titleVal = (lang === "uz" ? c.titleUz : c.titleEn).toLowerCase();
    const matchSearch = !q || titleVal.includes(q) || String(c.id) === q;
    return matchFilter && matchSearch;
  });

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
                ? "150 ta Multfilm, Ta'lim Hub, Sertifikat va Qo'shiq AI"
                : "150 Cartoons, Learning Hub, Certificates & Song AI"}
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

      {/* HERO MAIN + MULTFILMLAR (150 TA: 10 TEKIN, 140 PULLIK) */}
      <main className="max-w-6xl mx-auto px-6 py-8 flex-1 flex flex-col items-center z-10 w-full">
        <div className="text-center max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-4">
            <span>
              {lang === "uz"
                ? "🎬 150 ta Multfilm: 1–10 Tekin • 11–150 Pullik (3 Kredit)"
                : "🎬 150 Cartoons: #1–#10 Free • #11–#150 Paid (3 Credits)"}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-4 bg-gradient-to-r from-white via-slate-200 to-purple-200 bg-clip-text text-transparent leading-tight">
            {lang === "uz"
              ? "150 ta Multfilm, Testlar, Sertifikat va Mayin Qo'shiq AI!"
              : "150 Cartoons, Quizzes, Certificates & Soft Song AI!"}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full mt-6 text-left">
            <div
              onClick={() => setActiveTab("cartoons")}
              className="p-5 rounded-3xl bg-gradient-to-b from-emerald-900/40 to-slate-900/80 border border-emerald-500/30 hover:border-emerald-400/70 transition cursor-pointer shadow-xl"
            >
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-2xl mb-3">
                🎬
              </div>
              <h3 className="text-base font-bold text-emerald-300 mb-1">
                {lang === "uz" ? "Multfilmlar (150 ta)" : "Cartoons (150)"}
              </h3>
              <p className="text-xs text-slate-400">
                {lang === "uz" ? "10 tasi tekin • 140 tasi pullik" : "10 free • 140 paid"}
              </p>
            </div>

            <div
              onClick={() => setActiveTab("education")}
              className="p-5 rounded-3xl bg-gradient-to-b from-blue-900/40 to-slate-900/80 border border-blue-500/20 hover:border-blue-500/60 transition cursor-pointer shadow-xl"
            >
              <div className="w-11 h-11 rounded-2xl bg-blue-500/20 flex items-center justify-center text-2xl mb-3">
                🎓
              </div>
              <h3 className="text-base font-bold text-white mb-1">
                {lang === "uz" ? "Ta'lim Hub (10–20 Test)" : "Learning Hub (10–20)"}
              </h3>
              <p className="text-xs text-slate-400">
                {lang === "uz" ? "Har qanday savolga 10–20 test" : "10–20 tests for any topic"}
              </p>
            </div>

            <div
              onClick={() => setActiveTab("certificate")}
              className="p-5 rounded-3xl bg-gradient-to-b from-pink-900/40 to-slate-900/80 border border-pink-500/20 hover:border-pink-500/60 transition cursor-pointer shadow-xl"
            >
              <div className="w-11 h-11 rounded-2xl bg-pink-500/20 flex items-center justify-center text-2xl mb-3">
                📜
              </div>
              <h3 className="text-base font-bold text-white mb-1">
                {lang === "uz" ? "Sertifikat Maker" : "Certificate Maker"}
              </h3>
              <p className="text-xs text-slate-400">
                {lang === "uz" ? "PNG rasm qilib yuklash" : "Download as PNG"}
              </p>
            </div>

            <div
              onClick={() => setActiveTab("audio")}
              className="p-5 rounded-3xl bg-gradient-to-b from-amber-900/40 to-slate-900/80 border border-amber-500/20 hover:border-amber-500/60 transition cursor-pointer shadow-xl"
            >
              <div className="w-11 h-11 rounded-2xl bg-amber-500/20 flex items-center justify-center text-2xl mb-3">
                🎵
              </div>
              <h3 className="text-base font-bold text-white mb-1">
                {lang === "uz" ? "Qo'shiq & Alla AI (EN)" : "Soft Song AI (EN)"}
              </h3>
              <p className="text-xs text-slate-400">
                {lang === "uz" ? "Mayin ovoz + mayin musiqa" : "Soft voice + soft music"}
              </p>
            </div>
          </div>
        </div>

        {/* BOSH SAHIFADAGI 150 TA MULTFILM BLOKI (10 TEKIN, 140 PULLIK) */}
        <section className="w-full bg-slate-900/85 border border-emerald-500/30 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h3 className="text-xl font-extrabold text-emerald-300">
                🎬 {lang === "uz" ? "Multfilmlar (150 ta)" : "Cartoons Catalog (150)"}
              </h3>
              <p className="text-xs text-slate-400">
                {lang === "uz"
                  ? "1–10-qismlar TEKIN • 11–150-qismlar PULLIK (3 Kredit)"
                  : "Episodes #1–#10 FREE • Episodes #11–#150 PAID (3 Credits)"}
              </p>
            </div>
            <span className="text-xs font-extrabold px-3 py-1.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              10 {lang === "uz" ? "Tekin" : "Free"} • 140{" "}
              {lang === "uz" ? "Pullik" : "Paid"}
            </span>
          </div>

          {cartoonNotice && (
            <p className="text-xs text-rose-300 bg-rose-950/50 border border-rose-500/40 rounded-xl p-2.5">
              {cartoonNotice}
            </p>
          )}

          <div className="flex gap-2 flex-wrap">
            <input
              value={cartoonSearch}
              onChange={(e) => setCartoonSearch(e.target.value)}
              placeholder={
                lang === "uz"
                  ? "Multfilm qidirish (1..150 yoki nomi)..."
                  : "Search cartoon (1..150 or title)..."
              }
              className="flex-1 min-w-[200px] bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
            />
            {[
              { key: "all", label: lang === "uz" ? "Hammasi (150)" : "All (150)" },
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-80 overflow-y-auto pr-1">
            {filteredCartoons.map((item) => {
              const isFree = item.id <= 10 || unlockedCartoonIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => handleOpenCartoon(item)}
                  className="p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-emerald-400/60 text-left flex items-center justify-between gap-2 transition"
                >
                  <div>
                    <div className="text-xs font-bold text-white">
                      {item.emoji} {lang === "uz" ? item.titleUz : item.titleEn}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {lang === "uz" ? item.tagUz : item.tagEn} • {item.duration}
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-extrabold px-2.5 py-1 rounded-lg shrink-0 ${
                      isFree
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-amber-500/20 text-amber-300"
                    }`}
                  >
                    {isFree
                      ? lang === "uz"
                        ? "TEKIN"
                        : "FREE"
                      : lang === "uz"
                      ? "PULLIK (3 KR)"
                      : "PAID (3 CR)"}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      {/* MODALS */}
      {activeTab && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-purple-500/40 rounded-3xl p-6 max-w-2xl w-full shadow-2xl relative my-auto max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => {
                stopAllAudio();
                setActiveTab(null);
              }}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center"
            >
              ✕
            </button>

            {/* 1. MULTFILMLAR PLEERI VA RO'YXATI (150 TA) */}
            {activeTab === "cartoons" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-2xl font-bold text-emerald-400">
                    🎬 {lang === "uz" ? "Multfilmlar (150 ta)" : "Cartoons (150)"}
                  </h3>
                  <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300">
                    1–10 Tekin • 11–150 Pullik (3 Kr)
                  </span>
                </div>

                {cartoonNotice && (
                  <p className="text-xs text-rose-300 bg-rose-950/50 border border-rose-500/40 rounded-xl p-2.5">
                    {cartoonNotice}
                  </p>
                )}

                {activeCartoon && (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-400/50 space-y-2.5">
                    <div className="flex items-center justify-between">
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1">
                  {filteredCartoons.map((item) => {
                    const isFree = item.id <= 10 || unlockedCartoonIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleOpenCartoon(item)}
                        className="p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-400/60 text-left flex items-center justify-between gap-2"
                      >
                        <div>
                          <div className="text-xs font-bold text-white">
                            {item.emoji} {lang === "uz" ? item.titleUz : item.titleEn}
                          </div>
                          <div className="text-[11px] text-slate-400">{item.duration}</div>
                        </div>
                        <span
                          className={`text-[10px] font-extrabold px-2 py-0.5 rounded shrink-0 ${
                            isFree
                              ? "bg-emerald-500/20 text-emerald-300"
                              : "bg-amber-500/20 text-amber-300"
                          }`}
                        >
                          {isFree ? "TEKIN" : "PULLIK (3 KR)"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 2. TA'LIM HUB (10-20 TA TEST) */}
            {activeTab === "education" && (
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-blue-400">
                  🎓 {lang === "uz" ? "Ta'lim Hub (10–20 Test)" : "Learning Hub (10–20 Tests)"}
                </h3>
                <p className="text-xs text-slate-300">
                  {lang === "uz"
                    ? "Xohlagan savol yoki mavzuni yozing va 10, 15 yoki 20 ta test tanlang."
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

            {/* 4. MAYIN OVOZ + MAYINROQ MUSIQA + MINUT BO'YICHA IJRO */}
            {activeTab === "audio" && (
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-amber-400">
                  🎵 {lang === "uz" ? "Qo'shiq & Alla AI (English)" : "Soft Song & Lullaby AI (EN)"}
                </h3>
                <p className="text-xs text-slate-300">
                  {lang === "uz"
                    ? "Mayin ovoz, ovozdan mayinroq fon musiqasi va ko'rsatilgan minutgacha davom etadigan ijro."
                    : "Soft voice, softer background music, and playback for the full listed duration."}
                </p>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={songTopicPrompt}
                    onChange={(e) => setSongTopicPrompt(e.target.value)}
                    placeholder={
                      lang === "uz"
                        ? "Mavzu (masalan: bedtime stars, little bunny)..."
                        : "Topic (e.g. bedtime stars, little bunny)..."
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
                      onClick={() => singSoftlyWithMusic(track)}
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
                    <span className="text-[11px] font-bold text-slate-300">
                      {isSingingWithMusic || isPlayingMelody
                        ? `${formatSeconds(elapsedSec)} / ${selectedSong.duration}`
                        : `00:00 / ${selectedSong.duration}`}
                    </span>
                  </div>

                  <pre className="whitespace-pre-wrap font-sans text-xs text-slate-200 bg-slate-900/90 p-3 rounded-xl border border-white/5">
                    {selectedSong.lyricsEn}
                  </pre>

                  <div className="flex gap-2 flex-wrap">
                    <button
                      onClick={() => singSoftlyWithMusic(selectedSong)}
                      className="flex-1 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-extrabold rounded-xl text-xs"
                    >
                      {isSingingWithMusic
                        ? lang === "uz"
                          ? `🎙️ Mayin Kuylamoqda (${formatSeconds(elapsedSec)} / ${
                              selectedSong.duration
                            })`
                          : `🎙️ Soft Singing (${formatSeconds(elapsedSec)} / ${
                              selectedSong.duration
                            })`
                        : lang === "uz"
                        ? "🎙️ Mayin Ovoz + Mayin Musiqa"
                        : "🎙️ Soft Voice + Soft Music"}
                    </button>

                    <button
                      onClick={() => playSongMelodyOnly(selectedSong)}
                      className="px-3 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs"
                    >
                      {isPlayingMelody ? "🎶 Musiqa..." : "🎵 Faqat Musiqa"}
                    </button>

                    <button
                      onClick={stopAllAudio}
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
            onClick={() => setActiveTab("cartoons")}
            className="p-3 hover:bg-emerald-500/20 rounded-xl transition flex flex-col items-center gap-1"
          >
            <span className="text-xl">🎬</span>
            <span className="text-[10px] text-emerald-300 font-bold">
              {lang === "uz" ? "Multfilm" : "Cartoons"}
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
