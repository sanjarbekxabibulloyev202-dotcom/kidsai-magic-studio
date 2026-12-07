"use client";

import React, { useState } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [userCredits, setUserCredits] = useState<number>(50); // Boshlang'ich kredit
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  const handleGoogleLogin = () => {
    // Google OAuth simulyatsiyasi
    setIsLoggedIn(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between selection:bg-purple-500 selection:text-white font-sans relative overflow-hidden">
      
      {/* Background Decorative Glows */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl pointer-events-none"></div>

      {/* TOP HEADER */}
      <header className="w-full px-6 py-4 flex items-center justify-between border-b border-white/10 backdrop-blur-md bg-slate-900/60 z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-xl font-bold shadow-lg shadow-purple-500/30">
            🪄
          </div>
          <div>
            <h1 className="text-xl font-extrabold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              KidsAI Magic Studio
            </h1>
            <p className="text-xs text-slate-400">Bolalar uchun AI Ertak va Multfilmlar Portali</p>
          </div>
        </div>

        {/* TOP RIGHT: CREDITS & GOOGLE LOGIN */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-full border border-purple-500/30 shadow-inner">
            <span className="text-amber-400 text-sm font-semibold">⚡ Balans:</span>
            <span className="text-white font-bold text-base">{userCredits} Kredit</span>
          </div>

          {!isLoggedIn ? (
            <button
              onClick={handleGoogleLogin}
              className="flex items-center gap-2 bg-white text-slate-900 hover:bg-slate-100 px-4 py-2 rounded-xl font-bold text-sm transition-all duration-200 shadow-md hover:scale-105"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              Google bilan kirish
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-purple-600 flex items-center justify-center font-bold text-white border-2 border-purple-400">
                SX
              </div>
              <button 
                onClick={() => setActiveTab('settings')}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                title="Sozlamalar"
              >
                ⚙️
              </button>
            </div>
          )}
        </div>
      </header>

      {/* MAIN HERO CONTENT */}
      <main className="max-w-6xl mx-auto px-6 py-12 flex-1 flex flex-col items-center justify-center text-center z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-6">
          <span>✨ Sehrli Sun'iy Intelekt Olamiga Xush Kelibsiz</span>
        </div>

        <h2 className="text-4xl sm:text-6xl font-black tracking-tight mb-6 bg-gradient-to-r from-white via-slate-200 to-purple-200 bg-clip-text text-transparent max-w-3xl leading-tight">
          Farzandingiz uchun ertak va multfilmlarni AI bilan yarating!
        </h2>

        <p className="text-slate-400 text-base sm:text-lg max-w-2xl mb-10">
          Quyidagi pastki ikonkalarni bosish orqali rasm, audio ertaklar, interaktiv ta'lim hamda sertifikatlar yaratish bo'limlariga o'ting.
        </p>

        {/* QUICK ACCESS CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-5xl">
          <div 
            onClick={() => setActiveTab('studio')}
            className="group p-6 rounded-3xl bg-gradient-to-b from-purple-900/40 to-slate-900/80 border border-purple-500/20 hover:border-purple-500/60 transition-all duration-300 cursor-pointer text-left hover:-translate-y-1 shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
              🎨
            </div>
            <h3 className="text-lg font-bold text-white mb-1">AI Studio & Avatar</h3>
            <p className="text-xs text-slate-400">3D va sehrli rasm hamda avatarlar yaratish</p>
          </div>

          <div 
            onClick={() => setActiveTab('education')}
            className="group p-6 rounded-3xl bg-gradient-to-b from-blue-900/40 to-slate-900/80 border border-blue-500/20 hover:border-blue-500/60 transition-all duration-300 cursor-pointer text-left hover:-translate-y-1 shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
              🎓
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Ta'lim Hub</h3>
            <p className="text-xs text-slate-400">Interaktiv o'yinlar va ta'limiy ertaklar</p>
          </div>

          <div 
            onClick={() => setActiveTab('certificate')}
            className="group p-6 rounded-3xl bg-gradient-to-b from-pink-900/40 to-slate-900/80 border border-pink-500/20 hover:border-pink-500/60 transition-all duration-300 cursor-pointer text-left hover:-translate-y-1 shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-pink-500/20 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
              📜
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Sertifikat Maker</h3>
            <p className="text-xs text-slate-400">Nomli rag'batlantiruvchi sehrli diplomlar</p>
          </div>

          <div 
            onClick={() => setActiveTab('audio')}
            className="group p-6 rounded-3xl bg-gradient-to-b from-amber-900/40 to-slate-900/80 border border-amber-500/20 hover:border-amber-500/60 transition-all duration-300 cursor-pointer text-left hover:-translate-y-1 shadow-xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
              🎵
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Audio & Allalar</h3>
            <p className="text-xs text-slate-400">AI tomonidan aytiladigan mayin audio ertaklar</p>
          </div>
        </div>
      </main>

      {/* POPUP / MODAL WINDOWS FOR MENU ITEMS */}
      {activeTab && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-purple-500/40 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => setActiveTab(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center"
            >
              ✕
            </button>

            {activeTab === 'studio' && (
              <div>
                <h3 className="text-2xl font-bold text-purple-400 mb-2">🎨 AI Studio & Avatar Generator</h3>
                <p className="text-slate-300 text-sm mb-4">Bolalar uchun sehrli 3D uslubdagi rasmlar va personajlar generatsiya qiling.</p>
                <textarea className="w-full h-24 bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm mb-4" placeholder="Sehrli ayiqcha o'rmonda sarguzashtda..."></textarea>
                <button className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-bold hover:opacity-90">Rasm Generatsiya Qilish (5 Kredit)</button>
              </div>
            )}

            {activeTab === 'education' && (
              <div>
                <h3 className="text-2xl font-bold text-blue-400 mb-2">🎓 Ta'lim Hub (Interaktiv)</h3>
                <p className="text-slate-300 text-sm mb-4">Logika va AI asosidagi topishmoqlar va darslar.</p>
                <div className="space-y-2">
                  <div className="p-3 bg-slate-800 rounded-xl text-sm font-semibold">1-Dars: Matematika sirlari 🔢</div>
                  <div className="p-3 bg-slate-800 rounded-xl text-sm font-semibold">2-Dars: Ingliz tili so'z boyligi 🔤</div>
                </div>
              </div>
            )}

            {activeTab === 'certificate' && (
              <div>
                <h3 className="text-2xl font-bold text-pink-400 mb-2">📜 Nomli Sertifikat Maker</h3>
                <p className="text-slate-300 text-sm mb-4">Farzandingiz ismini kiriting va diplom tayyorlang.</p>
                <input type="text" placeholder="Farzandingiz ismi" className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm mb-4"/>
                <button className="w-full py-3 bg-pink-600 rounded-xl font-bold hover:bg-pink-500">Sertifikat Yaratish (2 Kredit)</button>
              </div>
            )}

            {activeTab === 'audio' && (
              <div>
                <h3 className="text-2xl font-bold text-amber-400 mb-2">🎵 AI Audioteka & Allalar</h3>
                <p className="text-slate-300 text-sm mb-4">O'zbek tilidagi tinchlantiruvchi audio ertaklarni tinglang.</p>
                <div className="p-4 bg-slate-950 rounded-2xl border border-amber-500/20 text-center">
                  <span className="text-3xl mb-2 block">🎧</span>
                  <p className="text-sm font-bold">"Sehrli Sayyora" Ertagi</p>
                  <audio controls className="w-full mt-3 h-8"></audio>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div>
                <h3 className="text-2xl font-bold text-slate-200 mb-2">⚙️ Sozlamalar & Profil</h3>
                <p className="text-slate-400 text-sm mb-4">Kreditlaringiz va hisob sozlamalari.</p>
                <div className="bg-slate-950 p-4 rounded-xl mb-4 border border-slate-800">
                  <p className="text-xs text-slate-400">Joriy foydalanuvchi:</p>
                  <p className="font-bold text-sm">Sanjarbek Xabibullayev</p>
                  <p className="text-xs text-purple-400 mt-2">Kredit Balansi: {userCredits} Kredit</p>
                </div>
              </div>
            )}

            {activeTab === 'buy' && (
              <div>
                <h3 className="text-2xl font-bold text-emerald-400 mb-2">💎 Kredit Balansini To'ldirish</h3>
                <p className="text-slate-300 text-sm mb-4">O'zingizga qulay to'lov usulini tanlang:</p>

                <div className="space-y-3">
                  <a 
                    href="https://kidsai-magic-studio.vercel.app" 
                    target="_blank" 
                    className="flex items-center justify-between p-4 bg-emerald-600/20 border border-emerald-500/40 rounded-2xl hover:bg-emerald-600/30 transition"
                  >
                    <div>
                      <p className="font-bold text-sm text-emerald-300">🇺🇿 Asakabank Checkout (So'm)</p>
                      <p className="text-xs text-slate-400">Uzcard / Humo orqali to'lov</p>
                    </div>
                    <span className="text-xs bg-emerald-500 text-slate-950 font-extrabold px-2 py-1 rounded">Xarid qilish</span>
                  </a>

                  <a 
                    href="https://t.me/KidsAiMagicStudioBot" 
                    target="_blank" 
                    className="flex items-center justify-between p-4 bg-blue-600/20 border border-blue-500/40 rounded-2xl hover:bg-blue-600/30 transition"
                  >
                    <div>
                      <p className="font-bold text-sm text-blue-300">💳 Visa $10 USD (Telegram Bot)</p>
                      <p className="text-xs text-slate-400">50 Kredit avtomatik qo'shiladi</p>
                    </div>
                    <span className="text-xs bg-blue-500 text-white font-extrabold px-2 py-1 rounded">Botga o'tish</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* BOTTOM FIXED DOCK BAR & BALANCE */}
      <footer className="w-full px-6 py-3 border-t border-white/10 backdrop-blur-lg bg-slate-900/80 z-30 flex flex-wrap items-center justify-between gap-4">
        
        {/* LEFT / CENTER: BOTTOM NAVIGATION ICONS */}
        <div className="flex items-center gap-2 sm:gap-4 bg-slate-950/80 px-4 py-2 rounded-2xl border border-white/10 mx-auto sm:mx-0 shadow-lg">
          <button 
            onClick={() => setActiveTab('studio')}
            className="p-3 hover:bg-purple-500/20 rounded-xl transition flex flex-col items-center gap-1 group"
            title="AI Studio"
          >
            <span className="text-xl group-hover:scale-125 transition-transform">🎨</span>
            <span className="text-[10px] text-slate-400 font-medium">Studio</span>
          </button>

          <button 
            onClick={() => setActiveTab('education')}
            className="p-3 hover:bg-blue-500/20 rounded-xl transition flex flex-col items-center gap-1 group"
            title="Ta'lim Hub"
          >
            <span className="text-xl group-hover:scale-125 transition-transform">🎓</span>
            <span className="text-[10px] text-slate-400 font-medium">Ta'lim</span>
          </button>

          <button 
            onClick={() => setActiveTab('certificate')}
            className="p-3 hover:bg-pink-500/20 rounded-xl transition flex flex-col items-center gap-1 group"
            title="Sertifikat Maker"
          >
            <span className="text-xl group-hover:scale-125 transition-transform">📜</span>
            <span className="text-[10px] text-slate-400 font-medium">Sertifikat</span>
          </button>

          <button 
            onClick={() => setActiveTab('audio')}
            className="p-3 hover:bg-amber-500/20 rounded-xl transition flex flex-col items-center gap-1 group"
            title="Audio & Allalar"
          >
            <span className="text-xl group-hover:scale-125 transition-transform">🎵</span>
            <span className="text-[10px] text-slate-400 font-medium">Audio</span>
          </button>
        </div>

        {/* RIGHT: BOTTOM BALANCE & BUY CREDITS BUTTON */}
        <div className="flex items-center gap-3 mx-auto sm:mx-0">
          <div className="text-right">
            <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Mavjud Balans</p>
            <p className="text-sm font-extrabold text-amber-400">{userCredits} Kredit</p>
          </div>
          <button 
            onClick={() => setActiveTab('buy')}
            className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold px-4 py-2.5 rounded-xl text-xs transition shadow-lg shadow-emerald-500/20 hover:scale-105"
          >
            + Kredit Olish
          </button>
        </div>

      </footer>

    </div>
  );
}
