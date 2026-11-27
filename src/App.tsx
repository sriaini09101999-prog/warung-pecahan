import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Compass,
  HeartHandshake,
  Play,
  Sparkles,
} from 'lucide-react';
import { AppSection, GameState, LevelId } from './types/game';
import { ASSET_PATHS, LEVELS } from './data/missions';
import { Navbar } from './components/Navbar';
import { GamePlayView } from './components/GamePlayView';
import { ExplorationSandbox } from './components/ExplorationSandbox';
import { DeveloperProfile } from './components/DeveloperProfile';
import { calmAudio } from './utils/sound';

export function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('home');
  const [selectedLevelId, setSelectedLevelId] = useState<LevelId>('pagi');
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');

  const [playerName, setPlayerName] = useState<string>(() => {
    try {
      return localStorage.getItem('lcw_player_name') || 'Sahabat Kecil';
    } catch {
      return 'Sahabat Kecil';
    }
  });

  const [unlockedStickers, setUnlockedStickers] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('lcw_stickers');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    return () => {
      calmAudio.stopAmbient();
    };
  }, []);

  const handleNameChange = (value: string) => {
    setPlayerName(value);
    try {
      localStorage.setItem('lcw_player_name', value);
    } catch {
      // ignore storage errors
    }
  };

  const handleUnlockSticker = (stickerId: string) => {
    setUnlockedStickers((prev) => {
      if (prev.includes(stickerId)) return prev;
      const next = [...prev, stickerId];
      try {
        localStorage.setItem('lcw_stickers', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleQuickPlayLevel = (lvlId: LevelId) => {
    setSelectedLevelId(lvlId);
    setGameState('PLAYING');
    setActiveSection('play');
    calmAudio.playStep('forward');
  };

  const handleStartFromHeader = () => {
    setActiveSection('play');
    setGameState('TITLE_MENU');
    calmAudio.playStep('neutral');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7F4] text-[#1E3228]">
      <Navbar
        activeSection={activeSection}
        onNavigate={(sec) => {
          setActiveSection(sec);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onStartPlay={handleStartFromHeader}
      />

      <main className="flex-1">
        {activeSection === 'home' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
            {/* Hero Section: Two-column balanced split */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-[#DCE5DC] rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="space-y-4">
                  <p className="text-xs font-semibold text-[#0F766E]">
                    Matematika Sekolah Dasar · Bilangan Bulat & Pecahan
                  </p>
                  <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1E3228] leading-tight text-balance">
                    Jalan Santai ke Warung Sambil Belajar Angka
                  </h1>
                  <p className="text-base text-[#476054] leading-relaxed">
                    Emak menitipkan catatan belanja ke Warung Ibu Nani. Ayo
                    melangkah di garis bilangan kampung, hindari kucing yang
                    sedang tidur, dan potong kue pecahan dengan tenang tanpa
                    terburu-buru.
                  </p>
                </div>

                {/* Kid Name Input + Primary CTA */}
                <div className="space-y-4 pt-2 border-t border-[#EDF2ED]">
                  <div>
                    <label
                      htmlFor="player-name-input"
                      className="block text-xs font-semibold text-[#536B5E] mb-1.5"
                    >
                      Nama Panggilanmu
                    </label>
                    <input
                      id="player-name-input"
                      type="text"
                      maxLength={24}
                      value={playerName}
                      onChange={(e) => handleNameChange(e.target.value)}
                      placeholder="Tulis namamu di sini..."
                      className="w-full px-4 py-2.5 text-sm font-medium bg-[#F8FAF8] border border-[#DCE5DC] rounded-xl text-[#1E3228] focus:outline-none focus:border-[#0F766E]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleQuickPlayLevel('pagi')}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#0D625B] rounded-xl transition-colors whitespace-nowrap shrink-0"
                    >
                      <Play className="w-4 h-4" />
                      Mulai Petualangan Pagi
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveSection('explore')}
                      className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#1E3228] bg-[#F4F7F4] hover:bg-[#E2EBE2] border border-[#DCE5DC] rounded-xl transition-colors whitespace-nowrap shrink-0"
                    >
                      <Compass className="w-4 h-4 text-[#0F766E]" />
                      Taman Eksplorasi
                    </button>
                  </div>
                </div>
              </div>

              {/* Hero Illustration */}
              <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#DCE5DC] bg-[#E6F4EE] min-h-[280px]">
                <img
                  src={ASSET_PATHS.heroKampung}
                  alt="Ilustrasi jalan kampung pagi yang damai menuju Warung Ibu Nani"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#13251C]/80 via-[#13251C]/35 to-transparent p-5 sm:p-6">
                  <p className="text-xs font-medium text-[#D1FAE5]">
                    Suasana Kampung Pagi · Tanpa Timer
                  </p>
                  <p className="font-display text-lg font-bold text-white mt-0.5">
                    Dari Rumah Emak menuju Warung Ibu Nani
                  </p>
                </div>
              </div>
            </section>

            {/* 4-Column Quick Level Overview */}
            <section className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#1E3228]">
                    Empat Pilihan Rute Belajar
                  </h2>
                  <p className="text-sm text-[#536B5E] mt-1">
                    Mulai dari rute pagi yang ringan hingga tantangan Jagoan
                    Emak.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setGameState('TITLE_MENU');
                    setActiveSection('play');
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:underline whitespace-nowrap shrink-0"
                >
                  Lihat Album Stiker ({unlockedStickers.length}/4)
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {LEVELS.map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => handleQuickPlayLevel(lvl.id)}
                    className="text-left bg-white border border-[#DCE5DC] hover:border-[#0F766E] rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
                  >
                    <div>
                      <div className="text-xs text-[#536B5E] mb-1.5">
                        Rute {lvl.orderNumber} · {lvl.questions.length} Langkah
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#1E3228]">
                        {lvl.title}
                      </h3>
                      <p className="text-xs text-[#0F766E] font-medium mt-1">
                        {lvl.subtitle}
                      </p>
                    </div>
                    <div className="text-xs font-semibold text-[#1E3228] inline-flex items-center gap-1">
                      Berangkat Sekarang
                      <ArrowRight className="w-3.5 h-3.5 text-[#0F766E]" />
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Kid-Friendly Developer Profile Spotlight Banner */}
            <section className="bg-white border border-[#DCE5DC] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6">
              <div className="w-24 h-24 rounded-2xl overflow-hidden border border-[#DCE5DC] shrink-0 bg-[#E6F4EE]">
                <img
                  src={ASSET_PATHS.devAvatar}
                  alt="Kak Aini pembuat game"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 text-center md:text-left space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E]">
                  <HeartHandshake className="w-4 h-4" />
                  Kenalan dengan Pembuat Game
                </div>
                <h2 className="font-display text-xl font-bold text-[#1E3228]">
                  Siapa di Balik Langkah Ceria ke Warung?
                </h2>
                <p className="text-sm text-[#476054] max-w-2xl leading-relaxed">
                  Yuk kenalan dengan <strong>Kak Aini</strong>! Buka kartu
                  rahasia seru tentang hobi menggambar, jajanan warung favorit,
                  dan kirimkan bintang semangat langsung untuk Kakak pembuat
                  game.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveSection('profile');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0F766E] bg-[#E6F4EE] hover:bg-[#D5ECE2] border border-[#B2DEC8] rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-4 h-4" />
                Buka Profil Kak Aini
              </button>
            </section>
          </div>
        )}

        {activeSection === 'play' && (
          <GamePlayView
            playerName={playerName.trim() || 'Sahabat Kecil'}
            unlockedStickers={unlockedStickers}
            onUnlockSticker={handleUnlockSticker}
            selectedLevelId={selectedLevelId}
            onSelectLevelId={setSelectedLevelId}
            gameState={gameState}
            onChangeGameState={setGameState}
            onGoExplore={() => setActiveSection('explore')}
          />
        )}

        {activeSection === 'explore' && <ExplorationSandbox />}

        {activeSection === 'profile' && <DeveloperProfile />}
      </main>

      <footer className="border-t border-[#DCE5DC] bg-white/70 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#536B5E]">
          <span>
            Langkah Ceria ke Warung · Media Belajar Tenang Bilangan Bulat &
            Pecahan untuk Siswa SD
          </span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveSection('play')}
              className="hover:text-[#1E3228] transition-colors"
            >
              Mainkan
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('explore')}
              className="hover:text-[#1E3228] transition-colors"
            >
              Taman Eksplorasi
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('profile')}
              className="hover:text-[#1E3228] transition-colors"
            >
              Profil Pengembang
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
