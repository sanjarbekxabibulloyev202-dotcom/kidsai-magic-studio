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

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  size: number;
}

const GAMES_CATALOG: GameDef[] = [
  {
    id: 1,
    titleUz: "Shahar Taksi Simulyatori",
    titleEn: "City Taxi Simulator",
    categoryUz: "Transport",
    categoryEn: "Driving",
    type: "driving",
    accent: "#facc15",
    descUz: "Shahar trassasida faralar, reflektorlar va tirbandlik bilan dinamik haydash.",
    descEn: "Dynamic city driving with glowing headlights, reflections, and traffic.",
  },
  {
    id: 2,
    titleUz: "Kosmik Raketa Qo'nishi",
    titleEn: "Space Rocket Landing",
    categoryUz: "Kosmos",
    categoryEn: "Space",
    type: "lander",
    accent: "#38bdf8",
    descUz: "Kosmik tumanlikda raketani yonilg'i va tortish kuchi bilan maydonchaga qo'ndiring.",
    descEn: "Land your rocket with realistic thrust, glow, and fuel management.",
  },
  {
    id: 3,
    titleUz: "Avtomagistral Poygasi (Nitro)",
    titleEn: "Highway Nitro Racer",
    categoryUz: "Poyga",
    categoryEn: "Racing",
    type: "driving",
    accent: "#f43f5e",
    descUz: "Yuqori tezlikdagi sport mashinasi va yonilg'i izlari bilan rekord qo'ying.",
    descEn: "High-speed arcade racer with speed lines and glowing car details.",
  },
  {
    id: 4,
    titleUz: "Dengiz Kemasi Navigatsiyasi",
    titleEn: "Sea Ship Navigator",
    categoryUz: "Dengiz",
    categoryEn: "Maritime",
    type: "sea",
    accent: "#2dd4bf",
    descUz: "To'lqinli okeanda yorug'likli kema va xavfli minalar orasida manevr qiling.",
    descEn: "Navigate glowing sea lanes and dodge mines across animated waves.",
  },
  {
    id: 5,
    titleUz: "Dron Uchirish Missiyasi",
    titleEn: "Drone Flight Patrol",
    categoryUz: "Aviatsiya",
    categoryEn: "Flight",
    type: "flappy",
    accent: "#a78bfa",
    descUz: "Yorqin LED chiroqli dronni havo darvozalari orasidan aniq uchiring.",
    descEn: "Fly a glowing LED drone through illuminated aerial gates.",
  },
  {
    id: 6,
    titleUz: "O'q Otish Poligoni (Snayper)",
    titleEn: "Sniper Target Range",
    categoryUz: "Nishon",
    categoryEn: "Shooting",
    type: "shooting",
    accent: "#ef4444",
    descUz: "Optik nishon va lazer mo'ljali bilan harakatlanuvchi nishonlarni uring.",
    descEn: "Precision target shooting with glowing optics and hit bursts.",
  },
  {
    id: 7,
    titleUz: "Tungi Shahar Drifti",
    titleEn: "Night City Drift",
    categoryUz: "Poyga",
    categoryEn: "Drift",
    type: "driving",
    accent: "#c084fc",
    descUz: "Tungi neon chiroqlar ostida tezlik va manevr aniqligini sinang.",
    descEn: "Night street action with neon lighting and fast lane shifts.",
  },
  {
    id: 8,
    titleUz: "O'rmon Qutqaruv Vertolyoti",
    titleEn: "Forest Rescue Chopper",
    categoryUz: "Aviatsiya",
    categoryEn: "Rescue",
    type: "flappy",
    accent: "#4ade80",
    descUz: "Qutqaruv vertolyotini qorong'i havo yo'lagida chiroqlar bilan boshqaring.",
    descEn: "Pilot a rescue craft with searchlights through aerial obstacles.",
  },
  {
    id: 9,
    titleUz: "Poyezd Lokomotivi Boshqaruvi",
    titleEn: "Express Train Master",
    categoryUz: "Temir yo'l",
    categoryEn: "Rail",
    type: "driving",
    accent: "#fb923c",
    descUz: "Tezyurar lokomotivni yo'laklarda xavfsiz va tezkor boshqaring.",
    descEn: "Fast express rail simulation with dynamic obstacle avoidance.",
  },
  {
    id: 10,
    titleUz: "Suv Osti Kemasi Skautongi",
    titleEn: "Submarine Deep Scout",
    categoryUz: "Dengiz",
    categoryEn: "Submarine",
    type: "sea",
    accent: "#0ea5e9",
    descUz: "Chuqur dengizda yorug'likli skaut kemani xavflardan olib o'ting.",
    descEn: "Deep-sea scout navigation with glowing hull lighting.",
  },
  {
    id: 11,
    titleUz: "Tog' Yo'ltanlamasi (4x4)",
    titleEn: "Mountain 4x4 Offroad",
    categoryUz: "Offroad",
    categoryEn: "Offroad",
    type: "driving",
    accent: "#eab308",
    descUz: "Og'ir 4x4 yo'ltanlamas bilan tezkor trassada harakatlaning.",
    descEn: "Heavy 4x4 offroad run with bright headlights and obstacles.",
  },
  {
    id: 12,
    titleUz: "Aerodrom Samolyot Qo'nishi",
    titleEn: "Runway Plane Lander",
    categoryUz: "Aviatsiya",
    categoryEn: "Aviation",
    type: "lander",
    accent: "#60a5fa",
    descUz: "Kosmik/havo modulini aniqlik bilan qo'nish maydonchasiga qo'ndiring.",
    descEn: "Precision landing challenge with thrust and horizontal control.",
  },
  {
    id: 13,
    titleUz: "O't O'chiruvchi Brigada",
    titleEn: "Fire Brigade Dispatch",
    categoryUz: "Maxsus",
    categoryEn: "Emergency",
    type: "shooting",
    accent: "#f97316",
    descUz: "Favqulodda nishonlarni tezkor nishonga olib, yuqori ball to'plang.",
    descEn: "Fast-paced emergency target lock and hit scoring.",
  },
  {
    id: 14,
    titleUz: "Qor Tozalash Texnikasi",
    titleEn: "Snowplow Winter Drive",
    categoryUz: "Maxsus",
    categoryEn: "Utility",
    type: "driving",
    accent: "#bae6fd",
    descUz: "Qishki trassada maxsus texnika bilan to'siqlardan o'ting.",
    descEn: "Winter highway driving with high-contrast lighting.",
  },
  {
    id: 15,
    titleUz: "Port Kran Operatori",
    titleEn: "Port Cargo Crane",
    categoryUz: "Sanoat",
    categoryEn: "Industrial",
    type: "lander",
    accent: "#f59e0b",
    descUz: "Yuk modulini boshqarib, pastki maydonchaga xavfsiz tushiring.",
    descEn: "Align and lower your craft onto the illuminated landing pad.",
  },
  {
    id: 16,
    titleUz: "Sohil Kater Patroli",
    titleEn: "Coast Guard Fast Patrol",
    categoryUz: "Dengiz",
    categoryEn: "Patrol",
    type: "sea",
    accent: "#06b6d4",
    descUz: "Tezkor patrul kateri bilan to'lqinlar orasida manevr qiling.",
    descEn: "High-speed patrol boat handling across glowing waves.",
  },
  {
    id: 17,
    titleUz: "Mars Roveri Missiyasi",
    titleEn: "Mars Rover Expedition",
    categoryUz: "Kosmos",
    categoryEn: "Rover",
    type: "driving",
    accent: "#f97316",
    descUz: "Mars trassasida tezlik va manevrni sinab ko'ring.",
    descEn: "Fast-paced rover run past hazards.",
  },
  {
    id: 18,
    titleUz: "Tungi Avtobus Marshruti",
    titleEn: "Night Express Bus",
    categoryUz: "Transport",
    categoryEn: "Transit",
    type: "driving",
    accent: "#a855f7",
    descUz: "Tungi shahar marshrutida xavfsiz haydash simulyatsiyasi.",
    descEn: "Night route driving challenge with traffic.",
  },
  {
    id: 19,
    titleUz: "Desert Rally Dash",
    titleEn: "Desert Rally Dash",
    categoryUz: "Poyga",
    categoryEn: "Rally",
    type: "driving",
    accent: "#facc15",
    descUz: "Rally tezligida to'siqlardan o'tib rekord o'rnating.",
    descEn: "High-speed rally challenge across lanes.",
  },
  {
    id: 20,
    titleUz: "Grand Master Simulyator",
    titleEn: "Grand Master Simulator",
    categoryUz: "Pro",
    categoryEn: "Pro Sim",
    type: "driving",
    accent: "#ec4899",
    descUz: "20-o'yin: eng yuqori tezlik va keskin manevrlar.",
    descEn: "Game #20: fast-paced pro simulator challenge.",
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
    posX: 190,
    posY: 85,
    velX: 0,
    velY: 0,
    thrusting: false,
    fuel: 100,
    crosshairX: 190,
    crosshairY: 165,
    targets: [
      { x: 105, y: 95, r: 22, dx: 2.3, dy: 1.7 },
      { x: 275, y: 155, r: 24, dx: -2.1, dy: 1.5 },
      { x: 190, y: 230, r: 20, dx: 1.8, dy: -1.6 },
    ],
    obstacles: [] as Array<{ lane: number; y: number; speed: number; gapY?: number; x?: number }>,
    particles: [] as Particle[],
    score: 0,
  });

  const resetEngineState = () => {
    setScore(0);
    setFuel(100);
    setGameOver(false);
    gameStateRef.current = {
      lane: 1,
      posX: 190,
      posY: 85,
      velX: 0,
      velY: 0,
      thrusting: false,
      fuel: 100,
      crosshairX: 190,
      crosshairY: 165,
      targets: [
        { x: 105, y: 95, r: 22, dx: 2.3, dy: 1.7 },
        { x: 275, y: 155, r: 24, dx: -2.1, dy: 1.5 },
        { x: 190, y: 230, r: 20, dx: 1.8, dy: -1.6 },
      ],
      obstacles: [],
      particles: [],
      score: 0,
    };
  };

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
    resetEngineState();
    setActiveTab("games");
  };

  const spawnBurst = (x: number, y: number, color: string, count = 18) => {
    const st = gameStateRef.current;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 1.4 + Math.random() * 3.8;
      st.particles.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        life: 26 + Math.floor(Math.random() * 14),
        color,
        size: 2.5 + Math.random() * 3,
      });
    }
  };

  const fireShotAtCrosshair = () => {
    const st = gameStateRef.current;
    spawnBurst(st.crosshairX, st.crosshairY, "#fde047", 12);
    st.targets.forEach((t) => {
      const dist = Math.hypot(t.x - st.crosshairX, t.y - st.crosshairY);
      if (dist <= t.r + 18) {
        st.score += 50;
        setScore(st.score);
        spawnBurst(t.x, t.y, "#4ade80", 22);
        t.x = 65 + Math.random() * 250;
        t.y = 65 + Math.random() * 210;
      }
    });
  };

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
      } else if (selectedGame.type === "lander") {
        if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") {
          st.velX = Math.max(-4.8, st.velX - 1.7);
        } else if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") {
          st.velX = Math.min(4.8, st.velX + 1.7);
        } else if (e.key === "ArrowUp" || e.key === " " || e.key.toLowerCase() === "w") {
          st.thrusting = true;
          st.velY = Math.max(-6.4, st.velY - 2.3);
          st.fuel = Math.max(0, st.fuel - 2);
          setFuel(st.fuel);
        }
      } else if (selectedGame.type === "flappy") {
        if (e.key === "ArrowUp" || e.key === " " || e.key.toLowerCase() === "w") {
          st.velY = -5.5;
          spawnBurst(78, st.posY + 8, selectedGame.accent, 10);
        }
      } else if (selectedGame.type === "shooting") {
        if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") {
          st.crosshairX = Math.max(30, st.crosshairX - 22);
        } else if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") {
          st.crosshairX = Math.min(canvas.width - 30, st.crosshairX + 22);
        } else if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") {
          st.crosshairY = Math.max(30, st.crosshairY - 22);
        } else if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") {
          st.crosshairY = Math.min(canvas.height - 30, st.crosshairY + 22);
        } else if (e.key === " " || e.key === "Enter") {
          fireShotAtCrosshair();
        }
      }
    };

    const onKeyUp = () => {
      gameStateRef.current.thrusting = false;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    const loop = () => {
      frame++;
      const st = gameStateRef.current;
      const w = canvas.width;
      const h = canvas.height;
      ctx.shadowBlur = 0;

      // 1. DRIVING & SEA (PLAY MARKET USLUBIDAGI YORUG'LIK VA GRAFIKA)
      if (selectedGame.type === "driving" || selectedGame.type === "sea") {
        const isSea = selectedGame.type === "sea";
        const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
        if (isSea) {
          bgGrad.addColorStop(0, "#020617");
          bgGrad.addColorStop(0.5, "#0c4a6e");
          bgGrad.addColorStop(1, "#0369a1");
        } else {
          bgGrad.addColorStop(0, "#030712");
          bgGrad.addColorStop(0.5, "#0f172a");
          bgGrad.addColorStop(1, "#1e293b");
        }
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        const laneW = w / 3;

        // Yon devor / qirg'oq
        ctx.fillStyle = isSea ? "#083344" : "#111827";
        ctx.fillRect(0, 0, 12, h);
        ctx.fillRect(w - 12, 0, 12, h);

        // Chiziqlar
        ctx.strokeStyle = isSea ? "rgba(125, 211, 252, 0.35)" : "rgba(253, 224, 71, 0.35)";
        ctx.lineWidth = 2.5;
        for (let i = 1; i < 3; i++) {
          ctx.beginPath();
          ctx.setLineDash([20, 16]);
          ctx.lineDashOffset = -frame * (isSea ? 5 : 9);
          ctx.moveTo(i * laneW, 0);
          ctx.lineTo(i * laneW, h);
          ctx.stroke();
        }
        ctx.setLineDash([]);

        if (frame % 35 === 0) {
          st.obstacles.push({
            lane: Math.floor(Math.random() * 3),
            y: -48,
            speed: (isSea ? 4.0 : 5.4) + Math.min(3.5, st.score * 0.015),
          });
        }

        const playerX = st.lane * laneW + laneW / 2;
        const playerY = h - 72;

        for (let i = st.obstacles.length - 1; i >= 0; i--) {
          const ob = st.obstacles[i];
          ob.y += ob.speed;
          const obX = ob.lane * laneW + laneW / 2;

          if (isSea) {
            // Yorqin qizil dengiz minasi
            ctx.save();
            ctx.shadowColor = "#f43f5e";
            ctx.shadowBlur = 14;
            const mineGrad = ctx.createRadialGradient(obX - 4, ob.y - 4, 3, obX, ob.y, 18);
            mineGrad.addColorStop(0, "#fda4af");
            mineGrad.addColorStop(1, "#e11d48");
            ctx.fillStyle = mineGrad;
            ctx.beginPath();
            ctx.arc(obX, ob.y, 17, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          } else {
            // Qarshi avtomobil
            ctx.save();
            ctx.shadowColor = "#ef4444";
            ctx.shadowBlur = 12;
            const enemyGrad = ctx.createLinearGradient(obX - 20, ob.y - 24, obX + 20, ob.y + 24);
            enemyGrad.addColorStop(0, "#f87171");
            enemyGrad.addColorStop(1, "#b91c1c");
            ctx.fillStyle = enemyGrad;
            ctx.beginPath();
            ctx.roundRect(obX - 21, ob.y - 25, 42, 50, 9);
            ctx.fill();

            // Old oyna va orqa chiroqlar
            ctx.fillStyle = "#0f172a";
            ctx.beginPath();
            ctx.roundRect(obX - 15, ob.y - 14, 30, 12, 4);
            ctx.fill();

            ctx.fillStyle = "#fef08a";
            ctx.fillRect(obX - 15, ob.y + 18, 8, 4);
            ctx.fillRect(obX + 7, ob.y + 18, 8, 4);
            ctx.restore();
          }

          if (ob.lane === st.lane && Math.abs(ob.y - playerY) < 35) {
            spawnBurst(playerX, playerY, selectedGame.accent, 26);
            setGameOver(true);
            return;
          }

          if (ob.y > h + 55) {
            st.obstacles.splice(i, 1);
            st.score += 10;
            setScore(st.score);
          }
        }

        // O'yinchi ob'ekti
        if (isSea) {
          ctx.save();
          ctx.shadowColor = selectedGame.accent;
          ctx.shadowBlur = 18;

          // Suv ko'pik izi
          ctx.strokeStyle = "rgba(224, 242, 254, 0.65)";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(playerX - 15, playerY + 24);
          ctx.quadraticCurveTo(playerX, playerY + 42 + Math.sin(frame * 0.35) * 5, playerX + 15, playerY + 24);
          ctx.stroke();

          // Kema korpusi
          const shipGrad = ctx.createLinearGradient(playerX, playerY - 28, playerX, playerY + 20);
          shipGrad.addColorStop(0, "#ffffff");
          shipGrad.addColorStop(0.5, selectedGame.accent);
          shipGrad.addColorStop(1, "#0f766e");
          ctx.fillStyle = shipGrad;
          ctx.beginPath();
          ctx.moveTo(playerX, playerY - 28);
          ctx.lineTo(playerX + 22, playerY + 20);
          ctx.lineTo(playerX - 22, playerY + 20);
          ctx.closePath();
          ctx.fill();

          // Kapitan kabinasi
          ctx.fillStyle = "#082f49";
          ctx.beginPath();
          ctx.arc(playerX, playerY + 4, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          // Faralar yorug'lik konuslari
          const beamGrad = ctx.createLinearGradient(0, playerY - 26, 0, playerY - 96);
          beamGrad.addColorStop(0, "rgba(254, 249, 195, 0.38)");
          beamGrad.addColorStop(1, "rgba(254, 249, 195, 0)");
          ctx.fillStyle = beamGrad;
          ctx.beginPath();
          ctx.moveTo(playerX - 16, playerY - 26);
          ctx.lineTo(playerX - 32, playerY - 96);
          ctx.lineTo(playerX + 32, playerY - 96);
          ctx.lineTo(playerX + 16, playerY - 26);
          ctx.closePath();
          ctx.fill();

          // G'ildiraklar
          ctx.fillStyle = "#020617";
          ctx.fillRect(playerX - 25, playerY - 19, 6, 13);
          ctx.fillRect(playerX + 19, playerY - 19, 6, 13);
          ctx.fillRect(playerX - 25, playerY + 8, 6, 13);
          ctx.fillRect(playerX + 19, playerY + 8, 6, 13);

          // Mashina korpusi + neon soya
          ctx.save();
          ctx.shadowColor = selectedGame.accent;
          ctx.shadowBlur = 16;
          const carGrad = ctx.createLinearGradient(playerX - 20, playerY - 25, playerX + 20, playerY + 25);
          carGrad.addColorStop(0, "#ffffff");
          carGrad.addColorStop(0.35, selectedGame.accent);
          carGrad.addColorStop(1, "#78350f");
          ctx.fillStyle = carGrad;
          ctx.beginPath();
          ctx.roundRect(playerX - 20, playerY - 25, 40, 50, 10);
          ctx.fill();

          // Shisha oyna va tom chizig'i
          ctx.fillStyle = "#0f172a";
          ctx.beginPath();
          ctx.roundRect(playerX - 14, playerY - 13, 28, 13, 4);
          ctx.fill();
          ctx.fillRect(playerX - 12, playerY + 4, 24, 10);
          ctx.restore();
        }
      }

      // 2. LANDER (KOSMIK RAKETA QO'NISHI — YORUG'LIK VA TULQINLI FON)
      else if (selectedGame.type === "lander") {
        const spaceGrad = ctx.createRadialGradient(w * 0.75, 70, 10, w * 0.5, h * 0.5, w);
        spaceGrad.addColorStop(0, "#172554");
        spaceGrad.addColorStop(0.55, "#090d1e");
        spaceGrad.addColorStop(1, "#020617");
        ctx.fillStyle = spaceGrad;
        ctx.fillRect(0, 0, w, h);

        // Yulduzlar va kosmik sayyora
        for (let i = 0; i < 34; i++) {
          const sx = (i * 59) % w;
          const sy = (i * 73 + frame * 0.2) % (h - 55);
          const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(frame * 0.05 + i));
          ctx.fillStyle = `rgba(255, 255, 255, ${twinkle})`;
          ctx.fillRect(sx, sy, i % 3 === 0 ? 2.5 : 1.5, i % 3 === 0 ? 2.5 : 1.5);
        }

        const planetGrad = ctx.createRadialGradient(w - 64, 62, 6, w - 58, 68, 32);
        planetGrad.addColorStop(0, "#7dd3fc");
        planetGrad.addColorStop(0.7, "#0284c7");
        planetGrad.addColorStop(1, "#082f49");
        ctx.fillStyle = planetGrad;
        ctx.beginPath();
        ctx.arc(w - 58, 68, 30, 0, Math.PI * 2);
        ctx.fill();

        const gravity = st.fuel > 0 ? 0.14 : 0.11;
        st.velY += gravity;
        st.posX += st.velX;
        st.posY += st.velY;
        st.velX *= 0.94;

        if (st.posX < 28) {
          st.posX = 28;
          st.velX = 0;
        }
        if (st.posX > w - 28) {
          st.posX = w - 28;
          st.velX = 0;
        }

        // Qo'nish maydonchasi
        const padW = 98;
        const padX = w / 2 - padW / 2;
        const padY = h - 40;

        ctx.save();
        ctx.shadowColor = "#22c55e";
        ctx.shadowBlur = 16;
        const padGrad = ctx.createLinearGradient(padX, padY, padX, padY + 14);
        padGrad.addColorStop(0, "#4ade80");
        padGrad.addColorStop(1, "#15803d");
        ctx.fillStyle = padGrad;
        ctx.beginPath();
        ctx.roundRect(padX, padY, padW, 13, 6);
        ctx.fill();
        ctx.restore();

        // Raketa korpusi
        ctx.save();
        ctx.shadowColor = selectedGame.accent;
        ctx.shadowBlur = 18;

        const rocketGrad = ctx.createLinearGradient(st.posX - 14, st.posY - 22, st.posX + 14, st.posY + 14);
        rocketGrad.addColorStop(0, "#ffffff");
        rocketGrad.addColorStop(0.55, "#e2e8f0");
        rocketGrad.addColorStop(1, "#94a3b8");
        ctx.fillStyle = rocketGrad;
        ctx.beginPath();
        ctx.moveTo(st.posX, st.posY - 24);
        ctx.lineTo(st.posX + 14, st.posY + 12);
        ctx.lineTo(st.posX - 14, st.posY + 12);
        ctx.closePath();
        ctx.fill();

        // Oyna va qanotlar
        ctx.fillStyle = selectedGame.accent;
        ctx.beginPath();
        ctx.arc(st.posX, st.posY - 4, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(st.posX - 14, st.posY + 5);
        ctx.lineTo(st.posX - 23, st.posY + 17);
        ctx.lineTo(st.posX - 14, st.posY + 14);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(st.posX + 14, st.posY + 5);
        ctx.lineTo(st.posX + 23, st.posY + 17);
        ctx.lineTo(st.posX + 14, st.posY + 14);
        ctx.closePath();
        ctx.fill();

        if (st.thrusting && st.fuel > 0) {
          const flameLen = 16 + Math.sin(frame * 0.85) * 7;
          const flameGrad = ctx.createLinearGradient(st.posX, st.posY + 12, st.posX, st.posY + 12 + flameLen);
          flameGrad.addColorStop(0, "#fef08a");
          flameGrad.addColorStop(0.5, "#fb923c");
          flameGrad.addColorStop(1, "#ef4444");
          ctx.fillStyle = flameGrad;
          ctx.beginPath();
          ctx.moveTo(st.posX - 8, st.posY + 12);
          ctx.lineTo(st.posX, st.posY + 12 + flameLen);
          ctx.lineTo(st.posX + 8, st.posY + 12);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        if (st.posY + 14 >= padY) {
          const onPad = Math.abs(st.posX - w / 2) <= padW / 2 + 6;
          const safeSpeed = Math.abs(st.velY) <= 4.2;
          if (onPad && safeSpeed) {
            st.score += 100;
            setScore(st.score);
            st.fuel = Math.min(100, st.fuel + 35);
            setFuel(st.fuel);
            spawnBurst(st.posX, padY, "#4ade80", 24);
            st.posX = w / 2;
            st.posY = 75;
            st.velX = 0;
            st.velY = 0;
          } else {
            spawnBurst(st.posX, st.posY, "#f43f5e", 28);
            setGameOver(true);
            return;
          }
        }
      }

      // 3. FLAPPY (DRON / VERTOLYOT)
      else if (selectedGame.type === "flappy") {
        const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
        skyGrad.addColorStop(0, "#090d1e");
        skyGrad.addColorStop(0.6, "#1e1b4b");
        skyGrad.addColorStop(1, "#312e81");
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, w, h);

        st.velY += 0.21;
        st.posY += st.velY;

        if (frame % 75 === 0) {
          const gapY = 68 + Math.random() * (h - 190);
          st.obstacles.push({ lane: gapY, y: w + 12, speed: 3.2 });
        }

        for (let i = st.obstacles.length - 1; i >= 0; i--) {
          const ob = st.obstacles[i];
          ob.y -= ob.speed;

          const pipeGrad = ctx.createLinearGradient(ob.y, 0, ob.y + 40, 0);
          pipeGrad.addColorStop(0, "#1e293b");
          pipeGrad.addColorStop(0.5, "#475569");
          pipeGrad.addColorStop(1, "#1e293b");
          ctx.fillStyle = pipeGrad;
          ctx.fillRect(ob.y, 0, 40, ob.lane);
          ctx.fillRect(ob.y, ob.lane + 118, 40, h - (ob.lane + 118));

          ctx.fillStyle = selectedGame.accent;
          ctx.fillRect(ob.y - 3, ob.lane - 10, 46, 10);
          ctx.fillRect(ob.y - 3, ob.lane + 118, 46, 10);

          if (ob.y < 94 && ob.y > 48) {
            if (st.posY - 12 < ob.lane || st.posY + 12 > ob.lane + 118) {
              spawnBurst(78, st.posY, "#f43f5e", 22);
              setGameOver(true);
              return;
            }
          }

          if (ob.y < -45) {
            st.obstacles.splice(i, 1);
            st.score += 20;
            setScore(st.score);
          }
        }

        ctx.save();
        ctx.shadowColor = selectedGame.accent;
        ctx.shadowBlur = 16;

        const rotorHalfW = 8 + Math.abs(Math.sin(frame * 0.45)) * 20;
        ctx.strokeStyle = "#f8fafc";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(78 - rotorHalfW, st.posY - 18);
        ctx.lineTo(78 + rotorHalfW, st.posY - 18);
        ctx.stroke();

        const droneGrad = ctx.createLinearGradient(58, st.posY - 12, 98, st.posY + 12);
        droneGrad.addColorStop(0, "#ffffff");
        droneGrad.addColorStop(0.5, selectedGame.accent);
        droneGrad.addColorStop(1, "#581c87");
        ctx.fillStyle = droneGrad;
        ctx.beginPath();
        ctx.roundRect(58, st.posY - 12, 40, 24, 10);
        ctx.fill();

        ctx.fillStyle = "#fef08a";
        ctx.beginPath();
        ctx.arc(88, st.posY, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (st.posY > h - 14 || st.posY < 14) {
          setGameOver(true);
          return;
        }
      }

      // 4. SHOOTING (SNAYPER / NISHON)
      else if (selectedGame.type === "shooting") {
        const rangeGrad = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, w * 0.75);
        rangeGrad.addColorStop(0, "#1e1b4b");
        rangeGrad.addColorStop(1, "#090d16");
        ctx.fillStyle = rangeGrad;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
        ctx.lineWidth = 1;
        for (let gx = 40; gx < w; gx += 40) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, h);
          ctx.stroke();
        }
        for (let gy = 40; gy < h; gy += 40) {
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(w, gy);
          ctx.stroke();
        }

        st.targets.forEach((t) => {
          t.x += t.dx;
          t.y += t.dy;
          if (t.x < t.r + 14 || t.x > w - t.r - 14) t.dx *= -1;
          if (t.y < t.r + 14 || t.y > h - t.r - 14) t.dy *= -1;

          ctx.save();
          ctx.shadowColor = "#ef4444";
          ctx.shadowBlur = 14;
          ctx.fillStyle = "#ef4444";
          ctx.beginPath();
          ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(t.x, t.y, t.r * 0.62, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#ef4444";
          ctx.beginPath();
          ctx.arc(t.x, t.y, t.r * 0.28, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });

        const cx = st.crosshairX;
        const cy = st.crosshairY;
        ctx.save();
        ctx.shadowColor = "#22c55e";
        ctx.shadowBlur = 12;
        ctx.strokeStyle = "#4ade80";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(cx, cy, 20, 0, Math.PI * 2);
        ctx.moveTo(cx - 28, cy);
        ctx.lineTo(cx - 9, cy);
        ctx.moveTo(cx + 9, cy);
        ctx.lineTo(cx + 28, cy);
        ctx.moveTo(cx, cy - 28);
        ctx.lineTo(cx, cy - 9);
        ctx.moveTo(cx, cy + 9);
        ctx.lineTo(cx, cy + 28);
        ctx.stroke();
        ctx.restore();
      }

      // Zarralar (particles)
      for (let i = st.particles.length - 1; i >= 0; i--) {
        const p = st.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.life / 30);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        if (p.life <= 0) {
          st.particles.splice(i, 1);
        }
      }

      animId = window.requestAnimationFrame(loop);
    };

    animId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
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
                ? "20 ta Yorug'lik va Effektli O'yinlar"
                : "20 Glowing & Action-Packed Games"}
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

      {/* MAIN */}
      <main className="max-w-6xl mx-auto px-6 py-8 flex-1 flex flex-col items-center z-10 w-full">
        <div className="text-center max-w-3xl mb-7">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-4">
            <span>
              {lang === "uz"
                ? "🎮 20 ta O'yin: Taksi, Raketa, Snayper, Dron, Kema • 1–5 Tekin, 6–20 Pullik"
                : "🎮 20 Games: Taxi, Rocket, Sniper, Drone, Ship • #1–#5 Free, #6–#20 Paid"}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-3 bg-gradient-to-r from-white via-slate-200 to-purple-200 bg-clip-text text-transparent leading-tight">
            {lang === "uz"
              ? "20 ta Yorug'lik va Effektli O'yinlar!"
              : "20 Glowing & Action-Packed Games!"}
          </h2>

          <p className="text-slate-400 text-sm sm:text-base">
            {lang === "uz"
              ? "1–5-o'yinlar TEKIN, 6–20-o'yinlar 3 Kredit evaziga ochiladi."
              : "First 5 games FREE, #6–#20 unlock for 3 Credits."}
          </p>
        </div>

        {gameNotice && (
          <div className="w-full max-w-4xl mb-4 p-3 rounded-2xl bg-rose-950/60 border border-rose-500/40 text-xs text-rose-200 text-center">
            {gameNotice}
          </div>
        )}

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
                  <span className="uppercase text-purple-300 font-bold">{game.type}</span>
                  <span className="font-bold text-emerald-400">
                    {lang === "uz" ? "O'ynash ➡️" : "Play ➡️"}
                  </span>
                </div>
              </div>
            );
          })}
        </section>
      </main>

      {/* MODALS */}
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
                      {selectedGame.type === "lander"
                        ? `${lang === "uz" ? "Yonilg'i" : "Fuel"}: ${fuel}%`
                        : selectedGame.type.toUpperCase()}
                    </p>
                  </div>
                  <div className="text-sm font-extrabold text-emerald-400">
                    {lang === "uz" ? "Ball:" : "Score:"} {score}
                  </div>
                </div>

                <div className="w-full flex justify-center bg-slate-950 rounded-2xl p-3 border border-white/10">
                  <canvas
                    ref={canvasRef}
                    width={380}
                    height={360}
                    className="rounded-xl border border-slate-800 max-w-full"
                  />
                </div>

                {gameOver && (
                  <div className="p-3 rounded-2xl bg-rose-950/60 border border-rose-500/40 flex items-center justify-between gap-3 flex-wrap">
                    <span className="text-xs font-bold text-rose-200">
                      {lang === "uz"
                        ? `O'yin yakunlandi! Ball: ${score}`
                        : `Game Over! Score: ${score}`}
                    </span>
                    <button
                      onClick={resetEngineState}
                      className="px-4 py-2 bg-emerald-500 text-slate-950 font-extrabold rounded-xl text-xs"
                    >
                      {lang === "uz" ? "Qayta boshlash" : "Play Again"}
                    </button>
                  </div>
                )}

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

                {selectedGame.type === "lander" && (
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => {
                        gameStateRef.current.velX = Math.max(
                          -4.8,
                          gameStateRef.current.velX - 1.7
                        );
                      }}
                      className="py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-extrabold text-xs"
                    >
                      ⬅️ {lang === "uz" ? "Chapga" : "Left"}
                    </button>
                    <button
                      onMouseDown={() => {
                        gameStateRef.current.thrusting = true;
                        gameStateRef.current.velY = Math.max(
                          -6.4,
                          gameStateRef.current.velY - 2.3
                        );
                        gameStateRef.current.fuel = Math.max(
                          0,
                          gameStateRef.current.fuel - 2
                        );
                        setFuel(gameStateRef.current.fuel);
                      }}
                      onMouseUp={() => {
                        gameStateRef.current.thrusting = false;
                      }}
                      onClick={() => {
                        gameStateRef.current.velY = Math.max(
                          -6.4,
                          gameStateRef.current.velY - 2.3
                        );
                        spawnBurst(
                          gameStateRef.current.posX,
                          gameStateRef.current.posY + 14,
                          "#fb923c",
                          10
                        );
                      }}
                      className="py-3 bg-gradient-to-r from-sky-500 to-blue-600 rounded-xl font-extrabold text-xs"
                    >
                      🔥 {lang === "uz" ? "KO'TARILISH" : "THRUST"}
                    </button>
                    <button
                      onClick={() => {
                        gameStateRef.current.velX = Math.min(
                          4.8,
                          gameStateRef.current.velX + 1.7
                        );
                      }}
                      className="py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-extrabold text-xs"
                    >
                      {lang === "uz" ? "O'ngga" : "Right"} ➡️
                    </button>
                  </div>
                )}

                {selectedGame.type === "flappy" && (
                  <button
                    onClick={() => {
                      gameStateRef.current.velY = -5.5;
                      spawnBurst(78, gameStateRef.current.posY + 8, selectedGame.accent, 10);
                    }}
                    className="w-full py-3.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-extrabold text-sm"
                  >
                    🚁 {lang === "uz" ? "PARVOZ / KO'TARILISH" : "FLY / LIFT"}
                  </button>
                )}

                {selectedGame.type === "shooting" && (
                  <div className="grid grid-cols-3 gap-2">
                    <div></div>
                    <button
                      onClick={() => {
                        gameStateRef.current.crosshairY = Math.max(
                          30,
                          gameStateRef.current.crosshairY - 22
                        );
                      }}
                      className="py-2.5 bg-slate-800 rounded-xl text-xs font-bold"
                    >
                      ⬆️
                    </button>
                    <div></div>
                    <button
                      onClick={() => {
                        gameStateRef.current.crosshairX = Math.max(
                          30,
                          gameStateRef.current.crosshairX - 22
                        );
                      }}
                      className="py-2.5 bg-slate-800 rounded-xl text-xs font-bold"
                    >
                      ⬅️
                    </button>
                    <button
                      onClick={fireShotAtCrosshair}
                      className="py-2.5 bg-rose-600 hover:bg-rose-500 rounded-xl text-xs font-extrabold text-white"
                    >
                      🎯 {lang === "uz" ? "OTISH" : "FIRE"}
                    </button>
                    <button
                      onClick={() => {
                        gameStateRef.current.crosshairX = Math.min(
                          350,
                          gameStateRef.current.crosshairX + 22
                        );
                      }}
                      className="py-2.5 bg-slate-800 rounded-xl text-xs font-bold"
                    >
                      ➡️
                    </button>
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
