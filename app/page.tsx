import Link from 'next/link';

export default function Home() {
  const asakaPaylink = "https://my.asakabank.uz/checkout/p2p_7a8f8f5ad50f4420b9fb6c93d53cff96";

  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6">
      <div className="max-w-xl w-full space-y-6 text-center">
        <h1 className="text-4xl font-extrabold text-sky-400">
          ✨ KidsAI Magic Studio ✨
        </h1>
        <p className="text-slate-300 text-lg">
          Bolalar uchun AI Ertak, Ta'lim va Multfilmlar Yopiq Portali
        </p>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
          <a
            href={asakaPaylink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-block bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg transform hover:scale-105 transition-all text-center text-lg"
          >
            💳 Kredit sotib olish (Asakabank Paylink)
          </a>

          <div className="pt-4 border-t border-slate-800 space-y-3">
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-xl transition-colors">
              1. AI Studio & Avatar
            </button>
            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-xl transition-colors">
              2. Ta'lim Hub (Interaktiv)
            </button>
            <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-4 rounded-xl transition-colors">
              3. Nomli Sertifikat Maker
            </button>
            <button className="w-full bg-pink-600 hover:bg-pink-700 text-white font-semibold py-3 px-4 rounded-xl transition-colors">
              4. AI Audioteka & Allalar
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}