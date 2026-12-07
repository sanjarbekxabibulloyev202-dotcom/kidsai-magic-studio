"use client";

import React, { useRef, useState } from "react";

type Lang = "uz" | "en";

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

  const [mode, setMode] = useState<"avatar" | "scene">("avatar");
  const [prompt, setPrompt] = useState<string>("");
  const [imgUrl, setImgUrl] = useState<string | null>(null);
  const [loadingImg, setLoadingImg] = useState<boolean>(false);

  const [childName, setChildName] = useState<string>("");
  const [cert, setCert] = useState<{ name: string; date: string } | null>(null);

  const [selectedStory, setSelectedStory] = useState<StoryAudio>(STORIES[0]);
  const [playing, setPlaying] = useState<boolean>(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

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

  const genCert = () => {
    if (!childName.trim() || credits < 2) return;
    setCredits((c) => c - 2);
    setCert({
      name: childName.trim(),
      date: new Date().toLocaleDateString(lang === "uz" ? "uz-UZ" : "en-US"),
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between p-6">
      <header className="flex items-center justify-between border-b border-white/10 pb-4 flex-wrap gap-3">
        <div className="font-black text-xl text-purple-400">🪄 KidsAI Magic Studio</div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLang("uz")}
            className={`px-3 py-1 rounded-lg text-xs font-bold ${
              lang === "uz" ? "bg-purple-600" : "bg-slate-800"
            }`}
          >
            UZ
          </button>
          <button
            onClick={() => setLang("en")}
            className={`px-3 py-1 rounded-lg text-xs font-bold ${
              lang === "en" ? "bg-purple-600" : "bg-slate-800"
            }`}
          >
            EN
          </button>
          <span className="text-sm font-bold text-amber-400">
            ⚡ {credits} {lang === "uz" ? "Kredit" : "Credits"}
          </span>
        </div>
      </header>

      <main className="my-auto py-10 text-center max-w-4xl mx-auto w-full">
        <h1 className="text-3xl sm:text-5xl font-black mb-8">
          {lang === "uz"
            ? "Farzandingiz uchun AI Studio, Sertifikat va Audio!"
            : "AI Studio, Certificate & Audio for Kids!"}
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            onClick={() => setTab("studio")}
            className="p-6 rounded-2xl bg-slate-900 border border-purple-500/30 font-bold text-lg"
          >
            🎨 {lang === "uz" ? "Avatar & Rasm" : "Avatar & Image"}
          </button>
          <button
            onClick={() => setTab("cert")}
            className="p-6 rounded-2xl bg-slate-900 border border-pink-500/30 font-bold text-lg"
          >
            📜 {lang === "uz" ? "Sertifikat" : "Certificate"}
          </button>
          <button
            onClick={() => setTab("audio")}
            className="p-6 rounded-2xl bg-slate-900 border border-amber-500/30 font-bold text-lg"
          >
            🎵 {lang === "uz" ? "Audio & Allalar" : "Audio & Lullabies"}
          </button>
        </div>
      </main>

      {tab && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-white/15 rounded-2xl p-6 max-w-md w-full relative">
            <button
              onClick={() => {
                stopAudio();
                setTab(null);
              }}
              className="absolute top-3 right-3 bg-slate-800 px-2.5 py-1 rounded-lg text-xs"
            >
              ✕
            </button>

            {tab === "studio" && (
              <div className="space-y-3">
                <h2 className="text-xl font-bold text-purple-400">
                  🎨 {lang === "uz" ? "Avatar & Rasm" : "Avatar & Image"}
                </h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => setMode("avatar")}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold ${
                      mode === "avatar" ? "bg-purple-600" : "bg-slate-800"
                    }`}
                  >
                    🧸 Avatar
                  </button>
                  <button
                    onClick={() => setMode("scene")}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold ${
                      mode === "scene" ? "bg-pink-600" : "bg-slate-800"
                    }`}
                  >
                    🌄 {lang === "uz" ? "Rasm" : "Image"}
                  </button>
                </div>
                <input
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder={lang === "uz" ? "Masalan: ayiq, olma..." : "Example: bear, apple..."}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm"
                />
                <button
                  onClick={genImg}
                  className="w-full py-2.5 bg-purple-600 rounded-xl font-bold text-sm"
                >
                  {loadingImg
                    ? "..."
                    : lang === "uz"
                    ? "Yaratish (5 Kredit)"
                    : "Generate (5 Credits)"}
                </button>
                {imgUrl && (
                  <img src={imgUrl} alt={prompt} className="w-full h-56 object-cover rounded-xl" />
                )}
              </div>
            )}

            {tab === "cert" && (
              <div className="space-y-3">
                <h2 className="text-xl font-bold text-pink-400">
                  📜 {lang === "uz" ? "Sertifikat Maker" : "Certificate Maker"}
                </h2>
                <input
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder={lang === "uz" ? "Ism kiriting" : "Enter name"}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm"
                />
                <button
                  onClick={genCert}
                  className="w-full py-2.5 bg-pink-600 rounded-xl font-bold text-sm"
                >
                  {lang === "uz" ? "Sertifikat (2 Kredit)" : "Certificate (2 Credits)"}
                </button>
                {cert && (
                  <div className="p-4 rounded-2xl border-2 border-amber-400 bg-amber-950/30 text-center space-y-1">
                    <div className="text-xs text-amber-300 font-bold">✨ KidsAI Magic Studio ✨</div>
                    <div className="text-xl font-black">{cert.name}</div>
                    <div className="text-xs text-slate-300">{cert.date}</div>
                  </div>
                )}
              </div>
            )}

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
          </div>
        </div>
      )}

      <footer className="text-center text-xs text-slate-500 pt-4 border-t border-white/10">
        KidsAI Magic Studio • {lang.toUpperCase()}
      </footer>
    </div>
  );
}
