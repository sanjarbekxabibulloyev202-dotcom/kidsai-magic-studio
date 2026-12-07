"use client";

import React, { useEffect, useRef, useState } from "react";

type Lang = "uz" | "en";

interface RealisticGame {
  id: number;
  titleUz: string;
  titleEn: string;
  categoryUz: string;
  categoryEn: string;
  speed: number;
  accent: string;
  envLabelUz: string;
  envLabelEn: string;
  descUz: string;
  descEn: string;
}

const GAMES_20: RealisticGame[] = [
  {
    id: 1,
    titleUz: "Shahar Taksi Simulyatori",
    titleEn: "City Taxi Simulator",
    categoryUz: "Transport",
    categoryEn: "Driving",
    speed: 4.5,
    accent: "#fbbf24",
    envLabelUz: "Shahar ko'chasi • Yo'l chiziqlari",
    envLabelEn: "City street • Lane traffic",
    descUz: "Yo'l chiziqlarida harakatlanib, boshqa mashinalardan ehtiyotkorlik bilan o'ting.",
    descEn: "Stay in lanes and dodge oncoming vehicles in realistic traffic.",
  },
  {
    id: 2,
    titleUz: "Kosmik Raketa Qo'nishi",
    titleEn: "Space Rocket Landing",
    categoryUz: "Kosmos",
    categoryEn: "Space",
    speed: 4.8,
    accent: "#38bdf8",
    envLabelUz: "Orbita • Yulduzli fazo",
    envLabelEn: "Orbit • Starfield",
    descUz: "Raketa trayektoriyasini aniq boshqarib, meteorit oqimlaridan o'ting.",
    descEn: "Guide your rocket precisely through asteroid streams in orbit.",
  },
  {
    id: 3,
    titleUz: "Avtomagistral Poygasi",
    titleEn: "Highway Rush 3D",
    categoryUz: "Poyga",
    categoryEn: "Racing",
    speed: 6.2,
    accent: "#f43f5e",
    envLabelUz: "Katta trassa • Yuqori tezlik",
    envLabelEn: "Expressway • High speed",
    descUz: "Yuqori tezlikda trassa bo'ylab harakatlanib, eng uzoq masofani bosing.",
    descEn: "Race down the expressway at high speed and set a distance record.",
  },
  {
    id: 4,
    titleUz: "Dengiz Kemasi Navigatsiyasi",
    titleEn: "Cargo Ship Navigation",
    categoryUz: "Dengiz",
    categoryEn: "Maritime",
    speed: 4.2,
    accent: "#2dd4bf",
    envLabelUz: "Ochiq dengiz • To'lqin va riflar",
    envLabelEn: "Open sea • Waves & reefs",
    descUz: "Dengiz yo'lagida suzib, xavfli to'siqlarni aylanib o'ting.",
    descEn: "Navigate sea lanes and steer clear of hazards on the water.",
  },
  {
    id: 5,
    titleUz: "Dron Uchirish Missiyasi",
    titleEn: "Drone Flight Mission",
    categoryUz: "Aviatsiya",
    categoryEn: "Flight",
    speed: 5.2,
    accent: "#a78bfa",
    envLabelUz: "Havo koridori • Manovr",
    envLabelEn: "Air corridor • Maneuver",
    descUz: "Havo oqimida dronni barqaror ushlab, to'siqlardan mohirona o'ting.",
    descEn: "Keep your drone steady in air corridors and weave past obstacles.",
  },
  {
    id: 6,
    titleUz: "Tungi Shahar Drifti",
    titleEn: "Night City Drift",
    categoryUz: "Poyga",
    categoryEn: "Driving",
    speed: 6.6,
    accent: "#c084fc",
    envLabelUz: "Tungi chiroqlar • Nam asfalt",
    envLabelEn: "Night lights • Wet asphalt",
    descUz: "Tungi shahar ko'chasida aniq burilishlar qilib, maksimal ball to'plang.",
    descEn: "Make sharp night-street maneuvers and rack up high precision points.",
  },
  {
    id: 7,
    titleUz: "O'rmon Qutqaruv Vertolyoti",
    titleEn: "Forest Rescue Chopper",
    categoryUz: "Aviatsiya",
    categoryEn: "Rescue",
    speed: 5.4,
    accent: "#4ade80",
    envLabelUz: "Tog'li o'rmon • Shamol",
    envLabelEn: "Mountain forest • Wind",
    descUz: "Vertolyotni o'rmon uzra boshqarib, qutqaruv yo'nalishini saqlang.",
    descEn: "Fly your rescue helicopter over forest ridges with steady control.",
  },
  {
    id: 8,
    titleUz: "Poyezd Lokomotivi Boshqaruvi",
    titleEn: "Express Train Operator",
    categoryUz: "Temir yo'l",
    categoryEn: "Rail",
    speed: 5.8,
    accent: "#fb923c",
    envLabelUz: "Temir yo'l • Signal chiziqlari",
    envLabelEn: "Rail line • Signal lanes",
    descUz: "Temir yo'l liniyasida tezlik va yo'nalishni nazorat qiling.",
    descEn: "Control rail speed and line switching along busy tracks.",
  },
  {
    id: 9,
    titleUz: "Suv Osti Kemasi Skautingi",
    titleEn: "Submarine Scout",
    categoryUz: "Dengiz",
    categoryEn: "Deep Sea",
    speed: 4.4,
    accent: "#38bdf8",
    envLabelUz: "Chuqurlik • Sonar zonasi",
    envLabelEn: "Deep ocean • Sonar zone",
    descUz: "Suv ostida xavfli qoyalardan o'tib, tadqiqot masofasini oshiring.",
    descEn: "Pilot through deep-sea hazards and extend your exploration run.",
  },
  {
    id: 10,
    titleUz: "Tog' Yo'ltanlamasi (4x4)",
    titleEn: "Mountain 4x4 Offroad",
    categoryUz: "Offroad",
    categoryEn: "Offroad",
    speed: 5.5,
    accent: "#eab308",
    envLabelUz: "Toshloq yo'l • 4x4 tortish",
    envLabelEn: "Rocky trail • 4x4 grip",
    descUz: "Notekis tog' yo'lida 4x4 avtomobilni ishonchli boshqaring.",
    descEn: "Handle rocky mountain tracks with firm 4x4 steering.",
  },
  {
    id: 11,
    titleUz: "Aerodrom Samolyot Qo'nishi",
    titleEn: "Airport Runway Approach",
    categoryUz: "Aviatsiya",
    categoryEn: "Aviation",
    speed: 6.0,
    accent: "#60a5fa",
    envLabelUz: "Uchish-qo'nish yo'lagi",
    envLabelEn: "Runway approach",
    descUz: "Samolyotni havo koridorida to'g'ri tekislab, to'siqlardan o'ting.",
    descEn: "Align your aircraft along the runway corridor past obstacles.",
  },
  {
    id: 12,
    titleUz: "O't O'chiruvchi Brigada",
    titleEn: "Fire Brigade Dispatch",
    categoryUz: "Maxsus",
    categoryEn: "Emergency",
    speed: 6.4,
    accent: "#ef4444",
    envLabelUz: "Shoshilinch yo'lak",
    envLabelEn: "Emergency lane",
    descUz: "Favqulodda vaziyatga tezkor va xavfsiz yetib boring.",
    descEn: "Rush safely through traffic lanes on an urgent response run.",
  },
  {
    id: 13,
    titleUz: "Qor Tozalash Texnikasi",
    titleEn: "Snowplow Truck Sim",
    categoryUz: "Maxsus",
    categoryEn: "Utility",
    speed: 4.9,
    accent: "#bae6fd",
    envLabelUz: "Qishki trassa • Muz",
    envLabelEn: "Winter road • Ice",
    descUz: "Qishki yo'lda sirpanmasdan harakatlanib, yo'lni ochiq tuting.",
    descEn: "Drive steadily on icy winter roads without losing control.",
  },
  {
    id: 14,
    titleUz: "Port Kran Operatori",
    titleEn: "Harbor Crane Pilot",
    categoryUz: "Sanoat",
    categoryEn: "Industrial",
    speed: 4.7,
    accent: "#f59e0b",
    envLabelUz: "Konteyner terminali",
    envLabelEn: "Container terminal",
    descUz: "Port yo'lagida yuk harakatini aniq va xavfsiz boshqaring.",
    descEn: "Guide cargo movement cleanly through busy port lanes.",
  },
  {
    id: 15,
    titleUz: "Sohil Kater Patroli",
    titleEn: "Coast Guard Patrol",
    categoryUz: "Dengiz",
    categoryEn: "Patrol",
    speed: 6.1,
    accent: "#22d3ee",
    envLabelUz: "Sohil bo'yi • Tezkor kater",
    envLabelEn: "Coastal water • Fast boat",
    descUz: "Sohil chizig'ida tezkor kater bilan to'siqlarni aylanib o'ting.",
    descEn: "Weave a fast patrol boat through coastal obstacles.",
  },
  {
    id: 16,
    titleUz: "Mars Roveri Missiyasi",
    titleEn: "Mars Rover Expedition",
    categoryUz: "Kosmos",
    categoryEn: "Rover",
    speed: 5.0,
    accent: "#f97316",
    envLabelUz: "Qizil sayyora • Kraterlar",
    envLabelEn: "Red planet • Craters",
    descUz: "Mars yuzasidagi krater va toshlardan ehtiyotkorlik bilan o'ting.",
    descEn: "Steer a Mars rover safely past craters and Martian rocks.",
  },
  {
    id: 17,
    titleUz: "Tungi Avtobus Marshruti",
    titleEn: "Night Bus Line",
    categoryUz: "Transport",
    categoryEn: "Transit",
    speed: 5.3,
    accent: "#a855f7",
    envLabelUz: "Shahar aylanma yo'li",
    envLabelEn: "City ring route",
    descUz: "Katta shahar avtobusini ravon boshqarib, masofa yig'ing.",
    descEn: "Drive a city bus smoothly along the night ring route.",
  },
  {
    id: 18,
    titleUz: "Rally Cho'l Poygasi",
    titleEn: "Desert Rally Dash",
    categoryUz: "Poyga",
    categoryEn: "Rally",
    speed: 6.8,
    accent: "#facc15",
    envLabelUz: "Cho'l barxanlari • Tezlik",
    envLabelEn: "Desert dunes • Speed",
    descUz: "Cho'l rally trassasida yuqori tezlikda manevr qiling.",
    descEn: "Push high speed across desert rally lanes and obstacles.",
  },
  {
    id: 19,
    titleUz: "Radar & Tezlik Sinovi",
    titleEn: "Precision Reflex Track",
    categoryUz: "Simulyatsiya",
    categoryEn: "Reflex",
    speed: 7.0,
    accent: "#34d399",
    envLabelUz: "Sinov poligoni • Yuqori reaksiya",
    envLabelEn: "Test track • High reflex",
    descUz: "Tez o'zgaruvchi yo'laklarda tezkor reaksiya bilan ball oling.",
    descEn: "Test quick reflexes across fast-shifting simulation lanes.",
  },
  {
    id: 20,
    titleUz: "Yakuniy Mega Simulyator",
    titleEn: "Grand Master Simulator",
    categoryUz: "Pro",
    categoryEn: "Pro Sim",
    speed: 7.4,
    accent: "#ec4899",
    envLabelUz: "Maxsus pro trassa",
    envLabelEn: "Master pro track",
    descUz: "20-o'yin: eng yuqori tezlik va aniqlik talab etuvchi yakuniy simulyator.",
    descEn: "Game #20: high-speed grand finale simulator for top scores.",
  },
];

export default function Home() {
  const [lang, setLang] = useState<Lang>("uz");
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [userCredits, setUserCredits] = useState<number>(50);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  // 1-5 tekin, 6-20 pullik (3 Kredit)
  const [unlockedGameIds, setUnlockedGameIds] = useState<number[]>([1, 2, 3, 4, 5]);
  const [selectedGame, setSelectedGame] = useState<RealisticGame>(GAMES_20[0]);
  const [gameScore, setGameScore] = useState<number>(0);
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [gameNotice, setGameNotice] = useState<string | null>(null);
  const [restartToken, setRestartToken] = useState<number>(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const playerLaneRef = useRef<number>(1); // 0, 1, 2 (3 ta realistik yo'lak)

  const handleSelectGame = (game: RealisticGame) => {
    setGameNotice(null);
    const isFree = game.id <= 5 || unlockedGameIds.includes(game.id);
    if (!isFree) {
      if (userCredits < 3) {
        setGameNotice(
          lang === "uz"
            ? "6–20-o'yinlar pullik (3 Kredit). Pastdagi '+ Kredit Olish' orqali balansni to'ldiring!"
            : "Games #6–#20 cost 3 Credits. Top up via '+ Get Credits' below!"
        );
        return;
      }
      setUserCredits((c) => Math.max(0, c - 3));
      setUnlockedGameIds((prev) => [...prev, game.id]);
    }
    setSelectedGame(game);
    setGameScore(0);
    setGameOver(false);
    playerLaneRef.current = 1;
    setRestartToken((t) => t + 1);
    setActiveTab("games");
  };

  const restartCurrentGame = () => {
    setGameScore(0);
    setGameOver(false);
    playerLaneRef.current = 1;
    setRestartToken((t) => t + 1);
  };

  useEffect(() => {
    if (activeTab !== "games" || gameOver) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const laneCount = 3;
    const laneWidth = width / laneCount;

    let animId = 0;
    let roadOffset = 0;
    let localScore = 0;
    let spawnCooldown = 0;

    interface Obstacle {
      lane: number;
      y: number;
      h: number;
      color: string;
    }

    const obstacles: Obstacle[] = [];

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") {
        playerLaneRef.current = Math.max(0, playerLaneRef.current - 1);
      } else if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") {
        playerLaneRef.current = Math.min(laneCount - 1, playerLaneRef.current + 1);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    const renderLoop = () => {
      const speed = selectedGame.speed + Math.min(4.5, localScore * 0.04);
      roadOffset = (roadOffset + speed * 2.2) % 48;

      // Fon va yo'l
      ctx.fillStyle = "#090d16";
      ctx.fillRect(0, 0, width, height);

      // Yo'lak chiziqlari
      ctx.strokeStyle = "rgba(148, 163, 184, 0.28)";
      ctx.lineWidth = 2;
      for (let i = 1; i < laneCount; i++) {
        const x = i * laneWidth;
        ctx.beginPath();
        ctx.setLineDash([16, 16]);
        ctx.lineDashOffset = -roadOffset;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // To'siqlar yaratish
      spawnCooldown -= speed * 0.35;
      if (spawnCooldown <= 0) {
        const lane = Math.floor(Math.random() * laneCount);
        obstacles.push({
          lane,
          y: -44,
          h: 36,
          color: "#f43f5e",
        });
        spawnCooldown = Math.max(24, 54 - selectedGame.speed * 3);
      }

      const playerY = height - 68;
      const playerH = 42;
      const playerW = laneWidth * 0.56;
      const playerX =
        playerLaneRef.current * laneWidth + (laneWidth - playerW) / 2;

      // To'siqlarni chizish va to'qnashuvni tekshirish
      for (let i = obstacles.length - 1; i >= 0; i--) {
        const ob = obstacles[i];
        ob.y += speed;

        const obW = laneWidth * 0.56;
        const obX = ob.lane * laneWidth + (laneWidth - obW) / 2;

        ctx.fillStyle = ob.color;
        ctx.beginPath();
        ctx.roundRect(obX, ob.y, obW, ob.h, 8);
        ctx.fill();

        const sameLane = ob.lane === playerLaneRef.current;
        const hitY = ob.y + ob.h > playerY + 4 && ob.y < playerY + playerH - 4;
        if (sameLane && hitY) {
          setGameOver(true);
          window.removeEventListener("keydown", onKeyDown);
          return;
        }

        if (ob.y > height + 50) {
          obstacles.splice(i, 1);
          localScore += 10;
          setGameScore(localScore);
        }
      }

      // O'yinchi ob'ekti
      ctx.fillStyle = selectedGame.accent;
      ctx.beginPath();
      ctx.roundRect(playerX, playerY, playerW, playerH, 10);
      ctx.fill();

      animId = window.requestAnimationFrame(renderLoop);
    };

    animId = window.requestAnimationFrame(renderLoop);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeTab, gameOver, selectedGame, restartToken]);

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
                ? "20 ta Realistik O'yin • 1–5 Tekin, 6–20 Pullik"
                : "20 Realistic Games • #1–#5 Free, #6–#20 Paid"}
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

      {/* MAIN: 20 TA QIZIQARLI REALISTIK O'YIN */}
      <main className="max-w-6xl mx-auto px-6 py-8 flex-1 flex flex-col items-center z-10 w-full">
        <div className="text-center max-w-3xl mb-7">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-4">
            <span>
              {lang === "uz"
                ? "🎮 20 ta Qiziqarli Realistik O'yin • 1–5 Tekin, 6–20 Pullik (3 Kredit)"
                : "🎮 20 Realistic Games • #1–#5 Free, #6–#20 Paid (3 Credits)"}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-3 bg-gradient-to-r from-white via-slate-200 to-purple-200 bg-clip-text text-transparent leading-tight">
            {lang === "uz"
              ? "20 ta Realistik Simulyator va O'yinlar!"
              : "20 Realistic Simulators & Action Games!"}
          </h2>

          <p className="text-slate-400 text-sm sm:text-base">
            {lang === "uz"
              ? "Dastlabki 5 ta o'yin TEKIN, 6–20-o'yinlar kredit evaziga ochiladi. Balans yetmasa, '+ Kredit Olish' tugmasidan to'lov qiling."
              : "First 5 games are FREE, games #6–#20 unlock with credits. Use '+ Get Credits' below to top up."}
          </p>
        </div>

        {gameNotice && (
          <div className="w-full max-w-4xl mb-4 p-3 rounded-2xl bg-rose-950/60 border border-rose-500/40 text-xs text-rose-200 text-center">
            {gameNotice}
          </div>
        )}

        {/* 20 TA O'YIN KARTALARI */}
        <section className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {GAMES_20.map((game) => {
            const isFree = game.id <= 5 || unlockedGameIds.includes(game.id);
            return (
              <div
                key={game.id}
                onClick={() => handleSelectGame(game)}
                className="p-5 rounded-3xl bg-slate-900/90 border border-white/10 hover:border-purple-400/60 transition cursor-pointer flex flex-col justify-between shadow-xl"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-slate-400">
                      #{game.id} • {lang === "uz" ? game.categoryUz : game.categoryEn}
                    </span>
                    <span
                      className={`text-[10px] font-extrabold px-2.5 py-1 rounded-lg ${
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
                  </div>

                  <h3 className="text-base font-bold text-white">
                    {lang === "uz" ? game.titleUz : game.titleEn}
                  </h3>

                  <p className="text-xs text-slate-400">
                    {lang === "uz" ? game.descUz : game.descEn}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
                  <span>{lang === "uz" ? game.envLabelUz : game.envLabelEn}</span>
                  <span className="font-bold text-purple-300">
                    {lang === "uz" ? "O'ynash ➡️" : "Play ➡️"}
                  </span>
                </div>
              </div>
            );
          })}
        </section>
      </main>

      {/* MODALS: O'YIN OYNASI, TO'LOV (PUL TO'LASH) VA SOZLAMALAR */}
      {activeTab && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-purple-500/40 rounded-3xl p-6 max-w-2xl w-full shadow-2xl relative my-auto max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveTab(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center"
            >
              ✕
            </button>

            {/* REALISTIK O'YIN MAYDONI */}
            {activeTab === "games" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2 pr-8">
                  <div>
                    <h3 className="text-xl font-black text-white">
                      #{selectedGame.id} •{" "}
                      {lang === "uz" ? selectedGame.titleUz : selectedGame.titleEn}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {lang === "uz" ? selectedGame.envLabelUz : selectedGame.envLabelEn}
                    </p>
                  </div>
                  <div className="text-sm font-extrabold text-emerald-400">
                    {lang === "uz" ? "Ball:" : "Score:"} {gameScore}
                  </div>
                </div>

                <div className="w-full flex justify-center bg-slate-950 rounded-2xl p-3 border border-white/10">
                  <canvas
                    ref={canvasRef}
                    width={360}
                    height={420}
                    className="rounded-xl border border-slate-800 max-w-full"
                  />
                </div>

                {gameOver && (
                  <div className="p-3 rounded-2xl bg-rose-950/60 border border-rose-500/40 flex items-center justify-between gap-3 flex-wrap">
                    <span className="text-xs font-bold text-rose-200">
                      {lang === "uz"
                        ? `To'qnashuv! Yakuniy ball: ${gameScore}`
                        : `Collision! Final score: ${gameScore}`}
                    </span>
                    <button
                      onClick={restartCurrentGame}
                      className="px-4 py-2 bg-emerald-500 text-slate-950 font-extrabold rounded-xl text-xs"
                    >
                      {lang === "uz" ? "Qayta boshlash" : "Play Again"}
                    </button>
                  </div>
                )}

                <div className="flex gap-2 justify-center">
                  <button
                    onClick={() => {
                      playerLaneRef.current = Math.max(0, playerLaneRef.current - 1);
                    }}
                    className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-extrabold text-sm"
                  >
                    ⬅️ {lang === "uz" ? "Chapga" : "Left"}
                  </button>
                  <button
                    onClick={() => {
                      playerLaneRef.current = Math.min(2, playerLaneRef.current + 1);
                    }}
                    className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-extrabold text-sm"
                  >
                    {lang === "uz" ? "O'ngga" : "Right"} ➡️
                  </button>
                </div>
              </div>
            )}

            {/* PUL TO'LASH / KREDIT OLISH */}
            {activeTab === "buy" && (
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-emerald-400">
                  💎 {lang === "uz" ? "Kredit Balansini To'ldirish" : "Top Up Credit Balance"}
                </h3>
                <p className="text-xs text-slate-400">
                  {lang === "uz"
                    ? "6–20-o'yinlarni ochish uchun kredit balansingizni to'ldiring."
                    : "Top up your balance to unlock games #6–#20."}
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
                      💳 Visa $10 USD (Telegram Bot)
                    </p>
                    <p className="text-xs text-slate-400">50 Kredit avtomatik qo'shiladi</p>
                  </div>
                  <span className="text-xs bg-blue-500 text-white font-extrabold px-3 py-1.5 rounded-xl">
                    {lang === "uz" ? "Botga o'tish" : "Open Bot"}
                  </span>
                </a>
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
          </div>
        </div>
      )}

      {/* FOOTER + PUL TO'LASH TUGMASI */}
      <footer className="w-full px-6 py-3 border-t border-white/10 backdrop-blur-lg bg-slate-900/80 z-30 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 sm:gap-4 bg-slate-950/80 px-4 py-2 rounded-2xl border border-white/10 mx-auto sm:mx-0 shadow-lg">
          <button
            onClick={() => setActiveTab("games")}
            className="p-3 hover:bg-purple-500/20 rounded-xl transition flex flex-col items-center gap-1"
          >
            <span className="text-xl">🎮</span>
            <span className="text-[10px] text-purple-300 font-bold">
              {lang === "uz" ? "20 O'yin" : "20 Games"}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("buy")}
            className="p-3 hover:bg-emerald-500/20 rounded-xl transition flex flex-col items-center gap-1"
          >
            <span className="text-xl">💳</span>
            <span className="text-[10px] text-emerald-300 font-bold">
              {lang === "uz" ? "To'lov" : "Payment"}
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
