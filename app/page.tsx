"use client";

import React, { useEffect, useRef, useState } from "react";

type Lang = "uz" | "en";

interface GameDef {
  id: number;
  titleUz: string;
  titleEn: string;
  categoryUz: string;
  categoryEn: string;
  type: "driving" | "lander" | "shooting" | "flappy" | "sea";
  accent: string;
  descUz: string;
  descEn: string;
}

const GAMES_CATALOG: GameDef[] = [
  {
    id: 1,
    titleUz: "Shahar Taksi Simulyatori",
    titleEn: "City Taxi Simulator",
    categoryUz: "Transport",
    categoryEn: "Driving",
    type: "driving",
    accent: "#fbbf24",
    descUz: "Taksi mashinasida yo'l harakati qoidalariga amal qilib, mashinalarni quvib o'ting.",
    descEn: "Drive a yellow cab through realistic highway traffic.",
  },
  {
    id: 2,
    titleUz: "Kosmik Raketa Qo'nishi",
    titleEn: "Space Rocket Landing",
    categoryUz: "Kosmos",
    categoryEn: "Space",
    type: "lander",
    accent: "#38bdf8",
    descUz: "Gravitatsiya va yonilg'ini nazorat qilib, raketani maydonchaga tekkizing.",
    descEn: "Control thrust and fuel to land your rocket softly on the pad.",
  },
  {
    id: 3,
    titleUz: "Avtomagistral Poygasi (Nitro)",
    titleEn: "Highway Nitro Racer",
    categoryUz: "Poyga",
    categoryEn: "Racing",
    type: "driving",
    accent: "#f43f5e",
    descUz: "Yuqori tezlik va Nitro bilan trassada rekord masofani bosing.",
    descEn: "Use Nitro speed on the highway and avoid high-speed crashes.",
  },
  {
    id: 4,
    titleUz: "Dengiz Kemasi Navigatsiyasi",
    titleEn: "Sea Ship Navigator",
    categoryUz: "Dengiz",
    categoryEn: "Maritime",
    type: "sea",
    accent: "#2dd4bf",
    descUz: "Suv to'lqinlarida kemani kompas va yo'nalish bo'yicha boshqaring.",
    descEn: "Navigate cargo ships safely through sea waves and reefs.",
  },
  {
    id: 5,
    titleUz: "Dron Uchirish Missiyasi",
    titleEn: "Drone Flight Patrol",
    categoryUz: "Aviatsiya",
    categoryEn: "Flight",
    type: "flappy",
    accent: "#a78bfa",
    descUz: "Parrakli dronni havo koridorida barqaror uchiring.",
    descEn: "Keep the rotor drone airborne through tight obstacle gaps.",
  },
  {
    id: 6,
    titleUz: "O'q Otish Poligoni (Snayper)",
    titleEn: "Sniper Target Range",
    categoryUz: "Nishon",
    categoryEn: "Shooting",
    type: "shooting",
    accent: "#ef4444",
    descUz: "Harakatlanuvchi nishonlarni mo'ljalga olib aniq otish mashqi.",
    descEn: "Aim with precision and hit moving targets before time expires.",
  },
  {
    id: 7,
    titleUz: "Tungi Shahar Drifti",
    titleEn: "Night City Drift",
    categoryUz: "Poyga",
    categoryEn: "Drift",
    type: "driving",
    accent: "#c084fc",
    descUz: "Tungi ko'chalarda o'tkir burilishlar va drift ballarini to'plang.",
    descEn: "Perform night street drifts and build your combo multiplier.",
  },
  {
    id: 8,
    titleUz: "O'rmon Qutqaruv Vertolyoti",
    titleEn: "Forest Rescue Chopper",
    categoryUz: "Aviatsiya",
    categoryEn: "Rescue",
    type: "flappy",
    accent: "#4ade80",
    descUz: "Vertolyotni o'rmon daraxtlari ustidan xavfsiz uchirib o'ting.",
    descEn: "Pilot a rescue helicopter safely over dense forest canopies.",
  },
  {
    id: 9,
    titleUz: "Poyezd Lokomotivi Boshqaruvi",
    titleEn: "Express Train Master",
    categoryUz: "Temir yo'l",
    categoryEn: "Rail",
    type: "driving",
    accent: "#fb923c",
    descUz: "Temir yo'l magistralida og'ir lokomotivni boshqaring.",
    descEn: "Drive a heavy diesel locomotive smoothly along express tracks.",
  },
  {
    id: 10,
    titleUz: "Suv Osti Kemasi Skautongi",
    titleEn: "Submarine Deep Scout",
    categoryUz: "Dengiz",
    categoryEn: "Submarine",
    type: "sea",
    accent: "#0ea5e9",
    descUz: "Suv osti kemasi bilan okean tubidagi qoyalardan o'ting.",
    descEn: "Explore deep oceanic trenches while maintaining hull integrity.",
  },
  {
    id: 11,
    titleUz: "Tog' Yo'ltanlamasi (4x4)",
    titleEn: "Mountain 4x4 Offroad",
    categoryUz: "Offroad",
    categoryEn: "Offroad",
    type: "driving",
    accent: "#eab308",
    descUz: "Toshloq tog' yo'lida 4x4 pikapni muvozanatda ushlang.",
    descEn: "Navigate steep mountain trails using heavy 4x4 traction.",
  },
  {
    id: 12,
    titleUz: "Aerodrom Samolyot Qo'nishi",
    titleEn: "Runway Plane Lander",
    categoryUz: "Aviatsiya",
    categoryEn: "Aviation",
    type: "lander",
    accent: "#60a5fa",
    descUz: "Yo'lovchi samolyotini shamol sharoitida uchish-qo'nish yo'lagiga qo'ndiring.",
    descEn: "Land a commercial airliner gently on the illuminated runway.",
  },
  {
    id: 13,
    titleUz: "O't O'chiruvchi Brigada",
    titleEn: "Fire Brigade Dispatch",
    categoryUz: "Maxsus",
    categoryEn: "Emergency",
    type: "shooting",
    accent: "#f97316",
    descUz: "Suv purkagich bilan olov nuqtalarini tezkor o'chiring.",
    descEn: "Aim high-pressure water streams to extinguish active fires.",
  },
  {
    id: 14,
    titleUz: "Qor Tozalash Texnikasi",
    titleEn: "Snowplow Winter Drive",
    categoryUz: "Maxsus",
    categoryEn: "Utility",
    type: "driving",
    accent: "#bae6fd",
    descUz: "Qorli trassada og'ir Snowplow texnikasi bilan yo'l oching.",
    descEn: "Clear thick snow drifts off icy mountain highways.",
  },
  {
    id: 15,
    titleUz: "Port Kran Operatori",
    titleEn: "Port Cargo Crane",
    categoryUz: "Sanoat",
    categoryEn: "Industrial",
    type: "lander",
    accent: "#f59e0b",
    descUz: "Port kranida og'ir konteynerlarni kema palubasiga tushiring.",
    descEn: "Lower heavy shipping containers accurately onto cargo holds.",
  },
  {
    id: 16,
    titleUz: "Sohil Kater Patroli",
    titleEn: "Coast Guard Fast Patrol",
    categoryUz: "Dengiz",
    categoryEn: "Patrol",
    type: "sea",
    accent: "#06b6d4",
    descUz: "Tezkor katerda sohil bo'yidagi to'siqlarni aylanib o'ting.",
    descEn: "Slice through coastal chop in a high-speed rescue cutter.",
  },
  {
    id: 17,
    titleUz: "Mars Roveri Missiyasi",
    titleEn: "Mars Rover Expedition",
    categoryUz: "Kosmos",
    categoryEn: "Rover",
    type: "driving",
    accent: "#f97316",
    descUz: "Qizil sayyorada Mars roverini kraterlar orasida yuriting.",
    descEn: "Traverse Martian dunes and crater ridges in a six-wheel rover.",
  },
  {
    id: 18,
    titleUz: "Tungi Avtobus Marshruti",
    titleEn: "Night Express Bus",
    categoryUz: "Transport",
    categoryEn: "Transit",
    type: "driving",
    accent: "#a855f7",
    descUz: "Shahar aylanma ko'chasida stansiyalar bo'ylab avtobusni boshqaring.",
    descEn: "Drive a double-decker bus through neon-lit transit corridors.",
  },
  {
    id: 19,
    titleUz: "Desert Rally Dash",
    titleEn: "Desert Rally Dash",
    categoryUz: "Poyga",
    categoryEn: "Rally",
    type: "driving",
    accent: "#facc15",
    descUz: "Cho'l qumlarida rally mashinasi bilan burilishlarni bajaring.",
    descEn: "Power-slide across sand dunes in a turbocharged rally car.",
  },
  {
    id: 20,
    titleUz: "Grand Master Simulyator",
    titleEn: "Grand Master Simulator",
    categoryUz: "Pro",
    categoryEn: "Pro Sim",
    type: "driving",
    accent: "#ec4899",
    descUz: "Eng tezkor va murakkab 20-o'yin: professional poyga va manevr.",
    descEn: "The ultimate simulation test: maximum speed, heavy traffic.",
  },
];

export default function Home() {
  const [lang, setLang] = useState<Lang>("uz");
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [userCredits, setUserCredits] = useState<number>(50);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  const [unlockedGameIds, setUnlockedGameIds] = useState<number[]>([1, 2, 3, 4, 5]);
  const [selectedGame, setSelectedGame] = useState<GameDef>(GAMES_CATALOG[0]);
  const [score, setScore] = useState<number>(0);
  const [fuel, setFuel] = useState<number>(100);
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [gameNotice, setGameNotice] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gameStateRef = useRef({
    lane: 1,
    posY: 280,
    velY: 0,
    fuel: 100,
    crosshairX: 180,
    crosshairY: 180,
    targets: [] as Array<{ x: number; y: number; r: number; dx: number; dy: number }>,
    obstacles: [] as Array<{ lane: number; y: number; speed: number }>,
    score: 0,
  });

  const handleSelectGame = (game: GameDef) => {
    setGameNotice(null);
    const isFree = game.id <= 5 || unlockedGameIds.includes(game.id);
    if (!isFree) {
      if (userCredits < 3) {
        setGameNotice(
          lang === "uz"
            ? "6–20-o'yinlar pullik (3 Kredit). Balansni to'ldiring!"
            : "Games #6–#20 cost 3 Credits. Top up balance!"
        );
        return;
      }
      setUserCredits((c) => Math.max(0, c - 3));
      setUnlockedGameIds((prev) => [...prev, game.id]);
    }
    setSelectedGame(game);
    setScore(0);
    setFuel(100);
    setGameOver(false);

    gameStateRef.current = {
      lane: 1,
      posY: 220,
      velY: 0,
      fuel: 100,
      crosshairX: 180,
      crosshairY: 180,
      targets: [
        { x: 100, y: 100, r: 18, dx: 2, dy: 1.5 },
        { x: 260, y: 150, r: 22, dx: -1.8, dy: 1 },
      ],
      obstacles: [],
      score: 0,
    };

    setActiveTab("games");
  };

  const restartGame = () => {
    setScore(0);
    setFuel(100);
    setGameOver(false);
    gameStateRef.current = {
      lane: 1,
      posY: 220,
      velY: 0,
      fuel: 100,
      crosshairX: 180,
      crosshairY: 180,
      targets: [
        { x: 100, y: 100, r: 18, dx: 2, dy: 1.5 },
        { x: 260, y: 150, r: 22, dx: -1.8, dy: 1 },
      ],
      obstacles: [],
      score: 0,
    };
  };

  // Har bir o'yin turiga mos dinamik animatsiya
  useEffect(() => {
    if (activeTab !== "games" || gameOver) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let frame = 0;

    const onKeyDown = (e: KeyboardEvent) => {
      const st = gameStateRef.current;
      if (selectedGame.type === "driving" || selectedGame.type === "sea") {
        if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") {
          st.lane = Math.max(0, st.lane - 1);
        } else if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") {
          st.lane = Math.min(2, st.lane + 1);
        }
      } else if (selectedGame.type === "lander" || selectedGame.type === "flappy") {
        if (e.key === "ArrowUp" || e.key === " " || e.key.toLowerCase() === "w") {
          st.velY = -5.5;
          if (selectedGame.type === "lander") {
            st.fuel = Math.max(0, st.fuel - 3);
            setFuel(st.fuel);
          }
        }
      } else if (selectedGame.type === "shooting") {
        if (e.key === "ArrowLeft") st.crosshairX = Math.max(30, st.crosshairX - 18);
        if (e.key === "ArrowRight") st.crosshairX = Math.min(330, st.crosshairX + 18);
        if (e.key === "ArrowUp") st.crosshairY = Math.max(30, st.crosshairY - 18);
        if (e.key === "ArrowDown") st.crosshairY = Math.min(330, st.crosshairY + 18);
        if (e.key === " " || e.key === "Enter") {
          // Otish
          st.targets.forEach((t) => {
            const dist = Math.hypot(t.x - st.crosshairX, t.y - st.crosshairY);
            if (dist < t.r + 12) {
              st.score += 50;
              setScore(st.score);
              t.x = Math.random() * 260 + 50;
              t.y = Math.random() * 180 + 40;
            }
          });
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);

    const loop = () => {
      frame++;
      const st = gameStateRef.current;
      const w = canvas.width;
      const h = canvas.height;

      // 1. DRIVING & SEA TYPE
      if (selectedGame.type === "driving" || selectedGame.type === "sea") {
        const isSea = selectedGame.type === "sea";
        ctx.fillStyle = isSea ? "#0c4a6e" : "#0f172a";
        ctx.fillRect(0, 0, w, h);

        // Yo'laklar / to'lqinlar
        ctx.strokeStyle = isSea ? "rgba(56, 189, 248, 0.3)" : "rgba(241, 245, 249, 0.25)";
        ctx.lineWidth = 2;
        const laneW = w / 3;
        for (let i = 1; i < 3; i++) {
          ctx.beginPath();
          ctx.setLineDash([16, 16]);
          ctx.lineDashOffset = -frame * 6;
          ctx.moveTo(i * laneW, 0);
          ctx.lineTo(i * laneW, h);
          ctx.stroke();
        }
        ctx.setLineDash([]);

        // To'siqlar yaratish
        if (frame % 38 === 0) {
          st.obstacles.push({
            lane: Math.floor(Math.random() * 3),
            y: -40,
            speed: 4.5 + Math.random() * 2,
          });
        }

        // To'siqlarni chizish
        for (let i = st.obstacles.length - 1; i >= 0; i--) {
          const ob = st.obstacles[i];
          ob.y += ob.speed;
          const obX = ob.lane * laneW + laneW / 2;

          ctx.fillStyle = isSea ? "#f43f5e" : "#ef4444";
          ctx.beginPath();
          if (isSea) {
            ctx.arc(obX, ob.y, 16, 0, Math.PI * 2);
          } else {
            ctx.roundRect(obX - 18, ob.y - 20, 36, 40, 6);
          }
          ctx.fill();

          // To'qnashuv
          const playerX = st.lane * laneW + laneW / 2;
          const playerY = h - 60;
          if (ob.lane === st.lane && Math.abs(ob.y - playerY) < 32) {
            setGameOver(true);
            return;
          }

          if (ob.y > h + 50) {
            st.obstacles.splice(i, 1);
            st.score += 10;
            setScore(st.score);
          }
        }

        // O'yinchi mashinasi / kemasi
        const px = st.lane * laneW + laneW / 2;
        const py = h - 60;

        ctx.fillStyle = selectedGame.accent;
        ctx.beginPath();
        if (isSea) {
          // Kema shakli
          ctx.moveTo(px, py - 24);
          ctx.lineTo(px + 18, py + 18);
          ctx.lineTo(px - 18, py + 18);
          ctx.closePath();
        } else {
          // G'ildirakli mashina
          ctx.roundRect(px - 18, py - 22, 36, 44, 8);
        }
        ctx.fill();

        // G'ildiraklar / tafsilot
        if (!isSea) {
          ctx.fillStyle = "#000000";
          ctx.fillRect(px - 22, py - 18, 5, 10);
          ctx.fillRect(px + 17, py - 18, 5, 10);
          ctx.fillRect(px - 22, py + 8, 5, 10);
          ctx.fillRect(px + 17, py + 8, 5, 10);
        }
      }

      // 2. LANDER TYPE (KOSMIK RAKETA QO'NISHI)
      else if (selectedGame.type === "lander") {
        ctx.fillStyle = "#050b14";
        ctx.fillRect(0, 0, w, h);

        // Yulduzlar
        ctx.fillStyle = "#ffffff";
        for (let i = 0; i < 20; i++) {
          const sx = (i * 47) % w;
          const sy = (i * 83) % (h - 80);
          ctx.fillRect(sx, sy, 2, 2);
        }

        // Gravitatsiya
        st.velY += 0.18;
        st.posY += st.velY;

        // Platforma (Landing Pad)
        const padX = w / 2 - 40;
        const padY = h - 40;
        ctx.fillStyle = "#22c55e";
        ctx.fillRect(padX, padY, 80, 12);

        // Raketa
        ctx.fillStyle = selectedGame.accent;
        ctx.beginPath();
        ctx.moveTo(w / 2, st.posY - 20);
        ctx.lineTo(w / 2 + 14, st.posY + 16);
        ctx.lineTo(w / 2 - 14, st.posY + 16);
        ctx.closePath();
        ctx.fill();

        // Yong'in effekti
        if (st.velY < 0) {
          ctx.fillStyle = "#f97316";
          ctx.beginPath();
          ctx.moveTo(w / 2 - 8, st.posY + 16);
          ctx.lineTo(w / 2, st.posY + 32);
          ctx.lineTo(w / 2 + 8, st.posY + 16);
          ctx.fill();
        }

        // Qo'nish tekshiruvi
        if (st.posY + 16 >= padY) {
          if (Math.abs(st.velY) < 2.8 && st.fuel > 0) {
            st.score += 100;
            setScore(st.score);
            st.posY = 60;
            st.velY = 0;
          } else {
            setGameOver(true);
            return;
          }
        }
      }

      // 3. FLAPPY TYPE (DRON / VERTOLYOT)
      else if (selectedGame.type === "flappy") {
        ctx.fillStyle = "#09131d";
        ctx.fillRect(0, 0, w, h);

        st.velY += 0.22;
        st.posY += st.velY;

        // To'siq ustunlar
        if (frame % 70 === 0) {
          const gapY = Math.random() * (h - 180) + 60;
          st.obstacles.push({ lane: gapY, y: w, speed: 3 });
        }

        for (let i = st.obstacles.length - 1; i >= 0; i--) {
          const ob = st.obstacles[i];
          ob.y -= ob.speed;

          ctx.fillStyle = "#334155";
          // Yuqori ustun
          ctx.fillRect(ob.y, 0, 36, ob.lane);
          // Pastki ustun
          ctx.fillRect(ob.y, ob.lane + 110, 36, h - (ob.lane + 110));

          // To'qnashuv
          if (ob.y < 90 && ob.y > 40) {
            if (st.posY < ob.lane || st.posY > ob.lane + 110) {
              setGameOver(true);
              return;
            }
          }

          if (ob.y < -40) {
            st.obstacles.splice(i, 1);
            st.score += 20;
            setScore(st.score);
          }
        }

        // Dron / Vertolyot
        ctx.fillStyle = selectedGame.accent;
        ctx.beginPath();
        ctx.arc(70, st.posY, 14, 0, Math.PI * 2);
        ctx.fill();

        // Parraklar
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(50, st.posY - 18);
        ctx.lineTo(90, st.posY - 18);
        ctx.stroke();

        if (st.posY > h || st.posY < 0) {
          setGameOver(true);
          return;
        }
      }

      // 4. SHOOTING TYPE (SNIPER / OʻQ OTISH)
      else if (selectedGame.type === "shooting") {
        ctx.fillStyle = "#1e1b4b";
        ctx.fillRect(0, 0, w, h);

        // Harakatlanuvchi nishonlar
        st.targets.forEach((t) => {
          t.x += t.dx;
          t.y += t.dy;
          if (t.x < 30 || t.x > w - 30) t.dx *= -1;
          if (t.y < 30 || t.y > h - 80) t.dy *= -1;

          ctx.fillStyle = "#ef4444";
          ctx.beginPath();
          ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(t.x, t.y, t.r * 0.6, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#ef4444";
          ctx.beginPath();
          ctx.arc(t.x, t.y, t.r * 0.2, 0, Math.PI * 2);
          ctx.fill();
        });

        // Mo'ljal (Crosshair)
        const cx = st.crosshairX;
        const cy = st.crosshairY;
        ctx.strokeStyle = "#22c55e";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.moveTo(cx - 26, cy);
        ctx.lineTo(cx + 26, cy);
        ctx.moveTo(cx, cy - 26);
        ctx.lineTo(cx, cy + 26);
        ctx.stroke();
      }

      animId = window.requestAnimationFrame(loop);
    };

    animId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeTab, gameOver, selectedGame]);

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
                ? "20 ta Interaktiv va Har xil Mexanikali O'yinlar"
                : "20 Unique Interactive Games"}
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
      <main className="max-w-6xl mx-auto px-6 py-8 flex-1 flex flex-col items-center z-10 w-full">
        <div className="text-center max-w-3xl mb-7">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-4">
            <span>
              {lang === "uz"
                ? "🎮 20 ta O'yin: Taksi, Raketa, Snayper, Dron, Kema va boshqalar!"
                : "🎮 20 Games: Taxi, Rocket, Sniper, Drone, Ship & more!"}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-3 bg-gradient-to-r from-white via-slate-200 to-purple-200 bg-clip-text text-transparent leading-tight">
            {lang === "uz"
              ? "20 ta Har xil Grafika va Boshqaruvli O'yinlar!"
              : "20 Unique Graphical & Interactive Games!"}
          </h2>

          <p className="text-slate-400 text-sm sm:text-base">
            {lang === "uz"
              ? "Dastlabki 5 ta o'yin TEKIN, 6–20-o'yinlar 3 Kredit evaziga ochiladi."
              : "First 5 games FREE, #6–#20 unlock for 3 Credits."}
          </p>
        </div>

        {gameNotice && (
          <div className="w-full max-w-4xl mb-4 p-3 rounded-2xl bg-rose-950/60 border border-rose-500/40 text-xs text-rose-200 text-center">
            {gameNotice}
          </div>
        )}

        {/* 20 TA HAR XIL MEXANIKALI O'YIN KARTASI */}
        <section className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {GAMES_CATALOG.map((game) => {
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
                  <span className="capitalize text-purple-300 font-bold">
                    {game.type} mode
                  </span>
                  <span className="font-bold text-emerald-400">
                    {lang === "uz" ? "O'ynash ➡️" : "Play ➡️"}
                  </span>
                </div>
              </div>
            );
          })}
        </section>
      </main>

      {/* MODALS: HAR XIL BOSHQRUVDAGI O'YIN MAYDONI */}
      {activeTab && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-purple-500/40 rounded-3xl p-6 max-w-2xl w-full shadow-2xl relative my-auto max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveTab(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center"
            >
              ✕
            </button>

            {activeTab === "games" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2 pr-8">
                  <div>
                    <h3 className="text-xl font-black text-white">
                      #{selectedGame.id} •{" "}
                      {lang === "uz" ? selectedGame.titleUz : selectedGame.titleEn}
                    </h3>
                    <p className="text-xs text-purple-300 font-bold">
                      {selectedGame.type.toUpperCase()} GAMEPLAY
                    </p>
                  </div>
                  <div className="text-sm font-extrabold text-emerald-400">
                    {lang === "uz" ? "Ball:" : "Score:"} {score}
                  </div>
                </div>

                <div className="w-full flex justify-center bg-slate-950 rounded-2xl p-3 border border-white/10">
                  <canvas
                    ref={canvasRef}
                    width={360}
                    height={380}
                    className="rounded-xl border border-slate-800 max-w-full"
                  />
                </div>

                {gameOver && (
                  <div className="p-3 rounded-2xl bg-rose-950/60 border border-rose-500/40 flex items-center justify-between gap-3 flex-wrap">
                    <span className="text-xs font-bold text-rose-200">
                      {lang === "uz"
                        ? `O'yin yakunlandi! Yig'ilgan ball: ${score}`
                        : `Game Over! Final score: ${score}`}
                    </span>
                    <button
                      onClick={restartGame}
                      className="px-4 py-2 bg-emerald-500 text-slate-950 font-extrabold rounded-xl text-xs"
                    >
                      {lang === "uz" ? "Qayta boshlash" : "Play Again"}
                    </button>
                  </div>
                )}

                {/* TURIGA MOS MASUS TUGMALAR */}
                {(selectedGame.type === "driving" || selectedGame.type === "sea") && (
                  <div className="flex gap-2 justify-center">
                    <button
                      onClick={() => {
                        gameStateRef.current.lane = Math.max(
                          0,
                          gameStateRef.current.lane - 1
                        );
                      }}
                      className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-extrabold text-sm"
                    >
                      ⬅️ {lang === "uz" ? "Chapga" : "Left"}
                    </button>
                    <button
                      onClick={() => {
                        gameStateRef.current.lane = Math.min(
                          2,
                          gameStateRef.current.lane + 1
                        );
                      }}
                      className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-extrabold text-sm"
                    >
                      {lang === "uz" ? "O'ngga" : "Right"} ➡️
                    </button>
                  </div>
                )}

                {(selectedGame.type === "lander" || selectedGame.type === "flappy") && (
                  <button
                    onClick={() => {
                      gameStateRef.current.velY = -5.5;
                    }}
                    className="w-full py-3.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-extrabold text-sm"
                  >
                    🚀 {lang === "uz" ? "YURISH / SAKRASH (UP)" : "THRUST / JUMP"}
                  </button>
                )}

                {selectedGame.type === "shooting" && (
                  <div className="space-y-2">
                    <div className="grid grid-cols-3 gap-2">
                      <div></div>
                      <button
                        onClick={() => {
                          gameStateRef.current.crosshairY = Math.max(
                            30,
                            gameStateRef.current.crosshairY - 20
                          );
                        }}
                        className="py-2 bg-slate-800 rounded-xl text-xs font-bold"
                      >
                        ⬆️
                      </button>
                      <div></div>
                      <button
                        onClick={() => {
                          gameStateRef.current.crosshairX = Math.max(
                            30,
                            gameStateRef.current.crosshairX - 20
                          );
                        }}
                        className="py-2 bg-slate-800 rounded-xl text-xs font-bold"
                      >
                        ⬅️
                      </button>
                      <button
                        onClick={() => {
                          const st = gameStateRef.current;
                          st.targets.forEach((t) => {
                            const dist = Math.hypot(
                              t.x - st.crosshairX,
                              t.y - st.crosshairY
                            );
                            if (dist < t.r + 14) {
                              st.score += 50;
                              setScore(st.score);
                              t.x = Math.random() * 260 + 50;
                              t.y = Math.random() * 180 + 40;
                            }
                          });
                        }}
                        className="py-2 bg-rose-600 rounded-xl text-xs font-extrabold text-white"
                      >
                        🎯 OTISH
                      </button>
                      <button
                        onClick={() => {
                          gameStateRef.current.crosshairX = Math.min(
                            330,
                            gameStateRef.current.crosshairX + 20
                          );
                        }}
                        className="py-2 bg-slate-800 rounded-xl text-xs font-bold"
                      >
                        ➡️
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === "buy" && (
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-emerald-400">
                  💎 {lang === "uz" ? "Kredit Balansini To'ldirish" : "Top Up Credit Balance"}
                </h3>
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
                    To'lash
                  </span>
                </a>
              </div>
            )}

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

      {/* FOOTER */}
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
