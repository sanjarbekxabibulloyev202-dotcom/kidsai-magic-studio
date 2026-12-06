'use client';
import { useState, useEffect } from 'react';

export default function Home() {
  const [supabase, setSupabase] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  
  // Tablar: 1-Ertak/Avatar, 2-Ta'lim Hub, 3-Nomli Kitob/Sertifikat, 4-Audioteka
  const [activeTab, setActiveTab] = useState<'studio' | 'learning' | 'custom' | 'audio'>('studio');
  
  // Formlar uchun state-lar
  const [prompt, setPrompt] = useState('');
  const [avatarPrompt, setAvatarPrompt] = useState('');
  const [story, setStory] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [childName, setChildName] = useState('');
  const [certificateUrl, setCertificateUrl] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    script.onload = () => {
      const { createClient } = (window as any).supabase;
      const client = createClient(
        'https://vwxxtecnarbehcmndsee.supabase.co',
        'sb_publishable_4DuKoC2jqJK7jqvkAJxC0Q_KJS27S2T'
      );
      setSupabase(client);

      client.auth.getSession().then(({ data: { session } }: any) => {
        if (session?.user) setUser(session.user);
      });

      client.auth.onAuthStateChange((_event: any, session: any) => {
        if (session?.user) setUser(session.user);
        else setUser(null);
      });
    };
    document.body.appendChild(script);
  }, []);

  const handleGoogleLogin = async () => {
    if (!supabase) return;
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin }
    });
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setUser(null);
  };

  // 1-Modul: AI Ertak va Avatar
  const generateStory = () => {
    if (!prompt) return;
    setLoading(true);
    setStory('');
    setTimeout(() => {
      setStory(`✨ **${prompt.toUpperCase()} SEHRLI ERTAK** ✨\n\nQadim zamonda sehrli o'rmonda kichkina quvnoq ayiqcha va uning do'stlari yashar edi. Bir kuni ular "${prompt}" haqida unutilmas sarguzashtga otlanishdi. Do'stlik va mehribonlik bilan barcha qiyinchiliklarni yengib o'tishdi. ❤️`);
      setLoading(false);
    }, 1000);
  };

  const generateAvatar = () => {
    if (!avatarPrompt) return;
    setLoading(true);
    setAvatarUrl('');
    setTimeout(() => {
      const encoded = encodeURIComponent(`3d pixar style cute character, ${avatarPrompt}, disney style, 8k render`);
      setAvatarUrl(`https://image.pollinations.ai/prompt/${encoded}?width=512&height=512&nologo=true`);
      setLoading(false);
    }, 1200);
  };

  // 3-Modul: Shaxsiylashtirilgan Kitob Sertifikati Yaratish
  const generateCertificate = () => {
    if (!childName) return;
    setLoading(true);
    setTimeout(() => {
      const encoded = encodeURIComponent(`3d pixar cartoon style diploma certificate card for kids with text "${childName}", magic stars, cute baby bear avatar, golden frame`);
      setCertificateUrl(`https://image.pollinations.ai/prompt/${encoded}?width=600&height=400&nologo=true`);
      setLoading(false);
    }, 1200);
  };

  return (
    <main style={{ padding: '30px 20px', fontFamily: 'sans-serif', textAlign: 'center', backgroundColor: '#0d1117', color: '#fff', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '36px', color: '#58a6ff', margin: '0 0 10px 0' }}>✨ KidsAI Magic Studio ✨</h1>
      <p style={{ fontSize: '16px', color: '#8b949e', margin: '0 0 20px 0' }}>Bolalar uchun AI Ertak, Ta'lim va Multfilmlar Yopiq Portali</p>

      {/* Profil bo'limi */}
      <div style={{ margin: '15px 0' }}>
        {user ? (
          <div style={{ background: '#161b22', padding: '10px 20px', borderRadius: '8px', display: 'inline-flex', alignItems: 'center', gap: '15px', border: '1px solid #30363d' }}>
            <span>👤 <b>{user.user_metadata?.full_name || user.email}</b> | Balans: <b>20 kredit ⭐️</b></span>
            <button onClick={handleLogout} style={{ padding: '4px 10px', background: '#da3633', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Chiqish</button>
          </div>
        ) : (
          <button onClick={handleGoogleLogin} style={{ padding: '12px 24px', fontSize: '15px', background: '#238636', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
            Google orqali kirish (20 kredit olish)
          </button>
        )}
      </div>

      {/* Bosh Menyular (4 ta Modul) */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap', margin: '25px 0' }}>
        <button onClick={() => setActiveTab('studio')} style={{ padding: '12px 18px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', background: activeTab === 'studio' ? '#1f6feb' : '#21262d', color: '#fff' }}>
          📖 1. AI Studio & Avatar
        </button>
        <button onClick={() => setActiveTab('learning')} style={{ padding: '12px 18px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', background: activeTab === 'learning' ? '#238636' : '#21262d', color: '#fff' }}>
          🎓 2. Ta'lim Hub (Interaktiv)
        </button>
        <button onClick={() => setActiveTab('custom')} style={{ padding: '12px 18px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', background: activeTab === 'custom' ? '#8a2be2' : '#21262d', color: '#fff' }}>
          🎨 3. Nomli Sertifikat Maker
        </button>
        <button onClick={() => setActiveTab('audio')} style={{ padding: '12px 18px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold', background: activeTab === 'audio' ? '#d29922' : '#21262d', color: '#fff' }}>
          🎵 4. AI Audioteka & Allalar
        </button>
      </div>

      <hr style={{ borderColor: '#30363d', margin: '20px 0' }} />

      {/* 1-MODUL: AI STUDIO & AVATAR */}
      {activeTab === 'studio' && (
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2>📖 AI Ertak va 3D Avatar Generator</h2>
          <input type="text" value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Ertak mavzusi (masalan: Oltin ayiqcha va kosmos)..." style={{ width: '80%', padding: '12px', borderRadius: '6px', border: '1px solid #30363d', background: '#0d1117', color: '#fff', margin: '10px 0' }} />
          <br />
          <button onClick={generateStory} disabled={loading} style={{ padding: '10px 20px', background: '#1f6feb', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>{loading ? 'Yaratilmoqda...' : 'Ertak Yaratish 🪄'}</button>
          
          {story && <div style={{ marginTop: '20px', padding: '15px', background: '#161b22', borderRadius: '8px', textAlign: 'left' }}><p style={{ whiteSpace: 'pre-line' }}>{story}</p></div>}

          <h3 style={{ marginTop: '30px' }}>🎨 3D Pixar Avatar Generator</h3>
          <input type="text" value={avatarPrompt} onChange={(e) => setAvatarPrompt(e.target.value)} placeholder="Avatar ko'rinishi (masalan: ko'zoynakli ayiqcha)..." style={{ width: '80%', padding: '12px', borderRadius: '6px', border: '1px solid #30363d', background: '#0d1117', color: '#fff', margin: '10px 0' }} />
          <br />
          <button onClick={generateAvatar} disabled={loading} style={{ padding: '10px 20px', background: '#8a2be2', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>{loading ? 'Avatar Tayyorlanmoqda...' : '3D Avatar Yaratish 🎨'}</button>

          {avatarUrl && <div style={{ marginTop: '20px' }}><img src={avatarUrl} alt="Avatar" style={{ width: '300px', borderRadius: '10px', border: '2px solid #8a2be2' }} /></div>}
        </div>
      )}

      {/* 2-MODUL: KIDS LEARNING HUB */}
      {activeTab === 'learning' && (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2>🎓 Interaktiv Ta'lim Hubi</h2>
          <p style={{ color: '#8b949e' }}>Alifbo, raqamlar, hayvonlar va odob-ahloq darsliklari hamda bo'yash kartochkalari[cite: 22]</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginTop: '20px' }}>
            <div style={{ background: '#161b22', padding: '20px', borderRadius: '10px', border: '1px solid #30363d' }}>
              <h3 style={{ color: '#7ee787' }}>🔤 Alifbo O'yinlari</h3>
              <p style={{ fontSize: '14px', color: '#8b949e' }}>Harflarni o'rgatuvchi quvnoq 3D kartochkalar</p>
              <button style={{ padding: '8px 16px', background: '#238636', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Boshlash 🎮</button>
            </div>
            <div style={{ background: '#161b22', padding: '20px', borderRadius: '10px', border: '1px solid #30363d' }}>
              <h3 style={{ color: '#79c0ff' }}>🔢 Raqamlar va Hissob</h3>
              <p style={{ fontSize: '14px', color: '#8b949e' }}>1 dan 100 gacha sonli interaktiv testlar</p>
              <button style={{ padding: '8px 16px', background: '#1f6feb', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Boshlash 🧮</button>
            </div>
            <div style={{ background: '#161b22', padding: '20px', borderRadius: '10px', border: '1px solid #30363d' }}>
              <h3 style={{ color: '#d2a8ff' }}>🦁 Hayvonlar Dunyosi</h3>
              <p style={{ fontSize: '14px', color: '#8b949e' }}>Hayvonlar tovushlari va 3D animasiyalari</p>
              <button style={{ padding: '8px 16px', background: '#8a2be2', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Boshlash 🐾</button>
            </div>
          </div>
        </div>
      )}

      {/* 3-MODUL: NOMLI SERTIFIKAT VA KITOB MAKER */}
      {activeTab === 'custom' && (
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2>🎨 Shaxsiylashtirilgan Sertifikat va Kitob Maker</h2>
          <p style={{ color: '#8b949e' }}>Farzandingiz ismini kiriting, sayt maxsus nomli sertifikat/muqova hosil qiladi[cite: 22]</p>

          <input type="text" value={childName} onChange={(e) => setChildName(e.target.value)} placeholder="Farzandingiz ismini yozing (masalan: Jasurbek)..." style={{ width: '80%', padding: '12px', borderRadius: '6px', border: '1px solid #30363d', background: '#0d1117', color: '#fff', margin: '15px 0' }} />
          <br />
          <button onClick={generateCertificate} disabled={loading} style={{ padding: '12px 24px', background: '#8a2be2', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
            {loading ? 'Sertifikat Yaratilmoqda...' : 'Nomli Sertifikat Yaratish 🏆'}
          </button>

          {certificateUrl && (
            <div style={{ marginTop: '25px', padding: '15px', background: '#161b22', borderRadius: '10px' }}>
              <h3 style={{ color: '#7ee787' }}>🏆 Tayyor Sertifikat:</h3>
              <img src={certificateUrl} alt="Certificate" style={{ width: '100%', borderRadius: '10px', border: '2px solid #7ee787' }} />
            </div>
          )}
        </div>
      )}

      {/* 4-MODUL: AI AUDIOTEKA VA QO'SHIQLAR */}
      {activeTab === 'audio' && (
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2>🎵 Xavfsiz AI Audioteka va Allalar</h2>
          <p style={{ color: '#8b949e' }}>Tinchlantiruvchi allalar, quvnoq qo'shiqlar va audio-ertaklar[cite: 22]</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
            <div style={{ background: '#161b22', padding: '15px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '16px' }}>🌙 <b>"Sehrli Sayyora" Allasi</b> (Tinchlantiruvchi)</span>
              <button style={{ padding: '6px 14px', background: '#d29922', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Eshitish ▶️</button>
            </div>
            <div style={{ background: '#161b22', padding: '15px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '16px' }}>🐻 <b>"Ayiqcha va Asal" Qo'shig'i</b> (Quvnoq)</span>
              <button style={{ padding: '6px 14px', background: '#d29922', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Eshitish ▶️</button>
            </div>
            <div style={{ background: '#161b22', padding: '15px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '16px' }}>📖 <b>"Sehrli O'rmon Sarguzashtlari" Audio-ertagi</b></span>
              <button style={{ padding: '6px 14px', background: '#d29922', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Eshitish ▶️</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}