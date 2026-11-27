import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Music,
  Play,
  RotateCcw,
  ShoppingBasket,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { GameState, LevelConfig, LevelId } from '../types/game';
import { ASSET_PATHS, LEVELS, STICKERS } from '../data/missions';
import { NumberLineChallenge } from './NumberLineChallenge';
import { ThermometerChallenge } from './ThermometerChallenge';
import { FractionChallenge } from './FractionChallenge';
import { calmAudio } from '../utils/sound';

interface GamePlayViewProps {
  playerName: string;
  unlockedStickers: string[];
  onUnlockSticker: (stickerId: string) => void;
  selectedLevelId: LevelId;
  onSelectLevelId: (id: LevelId) => void;
  gameState: GameState;
  onChangeGameState: (state: GameState) => void;
  onGoExplore: () => void;
}

export const GamePlayView: React.FC<GamePlayViewProps> = ({
  playerName,
  unlockedStickers,
  onUnlockSticker,
  selectedLevelId,
  onSelectLevelId,
  gameState,
  onChangeGameState,
  onGoExplore,
}) => {
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [sfxOn, setSfxOn] = useState<boolean>(calmAudio.getSfxEnabled());
  const [ambientOn, setAmbientOn] = useState<boolean>(
    calmAudio.getAmbientEnabled()
  );

  const activeLevel: LevelConfig =
    LEVELS.find((lvl) => lvl.id === selectedLevelId) || LEVELS[0];
  const currentQuestion = activeLevel.questions[questionIndex];

  const toggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    calmAudio.setSfxEnabled(next);
    if (next) calmAudio.playStep('neutral');
  };

  const toggleAmbient = () => {
    const next = !ambientOn;
    setAmbientOn(next);
    calmAudio.setAmbientEnabled(next);
  };

  const handleStartLevel = (lvlId: LevelId) => {
    onSelectLevelId(lvlId);
    setQuestionIndex(0);
    onChangeGameState('PLAYING');
    calmAudio.playStep('forward');
  };

  const handleQuestionSuccess = () => {
    if (questionIndex + 1 < activeLevel.questions.length) {
      setQuestionIndex((prev) => prev + 1);
    } else {
      onUnlockSticker(activeLevel.stickerId);
      onChangeGameState('ROUND_SUMMARY');
      calmAudio.playCelebration();
    }
  };

  const earnedSticker = STICKERS.find((s) => s.id === activeLevel.stickerId);

  const currentLevelIdx = LEVELS.findIndex((l) => l.id === activeLevel.id);
  const nextLevel =
    currentLevelIdx >= 0 && currentLevelIdx + 1 < LEVELS.length
      ? LEVELS[currentLevelIdx + 1]
      : null;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      {/* Calm Audio & Mode Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#DCE5DC]">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1E3228] text-balance">
            {gameState === 'TITLE_MENU'
              ? 'Pilih Rute Perjalanan ke Warung'
              : `${activeLevel.orderNumber}. ${activeLevel.title}`}
          </h1>
          <p className="text-sm text-[#536B5E] mt-1">
            {gameState === 'TITLE_MENU'
              ? `Halo ${playerName}, pilih level yang paling nyaman. Tidak ada batas waktu yang bikin buru-buru.`
              : activeLevel.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={toggleSfx}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 ${
              sfxOn
                ? 'bg-[#E6F4EE] text-[#0F766E] border-[#B2DEC8]'
                : 'bg-white text-[#536B5E] border-[#DCE5DC]'
            }`}
          >
            {sfxOn ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
            Efek Suara: {sfxOn ? 'Aktif' : 'Senyap'}
          </button>

          <button
            type="button"
            onClick={toggleAmbient}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 ${
              ambientOn
                ? 'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]'
                : 'bg-white text-[#536B5E] border-[#DCE5DC]'
            }`}
          >
            <Music className="w-4 h-4" />
            Musik Tenang: {ambientOn ? 'Nyala' : 'Mati'}
          </button>

          {gameState !== 'TITLE_MENU' && (
            <button
              type="button"
              onClick={() => onChangeGameState('TITLE_MENU')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#476054] hover:text-[#1E3228] bg-white border border-[#DCE5DC] rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              Ganti Level
            </button>
          )}
        </div>
      </div>

      {/* STATE 1: TITLE_MENU (Level Selector & Sticker Collection) */}
      {gameState === 'TITLE_MENU' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {LEVELS.map((lvl) => {
              const isCompleted = unlockedStickers.includes(lvl.stickerId);
              return (
                <div
                  key={lvl.id}
                  className="bg-white border border-[#DCE5DC] rounded-2xl p-6 flex flex-col justify-between gap-5 hover:border-[#86C5AC] transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#536B5E] mb-2">
                      <span>
                        Level {lvl.orderNumber} · {lvl.gradeHint}
                      </span>
                      <span className="font-semibold text-[#0F766E]">
                        {isCompleted ? 'Sudah Selesai ✓' : 'Siap Dimainkan'}
                      </span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#1E3228]">
                      {lvl.title}
                    </h2>
                    <p className="text-sm font-medium text-[#0F766E] mt-0.5">
                      {lvl.subtitle}
                    </p>
                    <p className="text-sm text-[#476054] leading-relaxed mt-3">
                      {lvl.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#EDF2ED] flex items-center justify-between gap-3">
                    <span className="text-xs font-mono-num text-[#536B5E]">
                      {lvl.questions.length} Tantangan Tenang
                    </span>
                    <button
                      type="button"
                      onClick={() => handleStartLevel(lvl.id)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#0D625B] rounded-xl transition-colors whitespace-nowrap shrink-0"
                    >
                      <Play className="w-4 h-4" />
                      {isCompleted ? 'Main Lagi' : 'Mulai Level'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Calm Sticker Album */}
          <div className="bg-white border border-[#DCE5DC] rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="font-display text-lg font-bold text-[#1E3228]">
                  Album Stiker Kebanggaan Emak
                </h2>
                <p className="text-xs text-[#536B5E] mt-0.5">
                  Terkumpul {unlockedStickers.length} dari {STICKERS.length}{' '}
                  stiker · Tersimpan otomatis di perangkat ini
                </p>
              </div>
              <button
                type="button"
                onClick={onGoExplore}
                className="text-xs font-semibold text-[#0F766E] hover:underline whitespace-nowrap shrink-0"
              >
                Coba Taman Eksplorasi Bebas →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {STICKERS.map((stiker) => {
                const unlocked = unlockedStickers.includes(stiker.id);
                return (
                  <div
                    key={stiker.id}
                    className={`p-4 rounded-xl border transition-colors ${
                      unlocked
                        ? 'bg-[#F8FAF8] border-[#A7D7C0]'
                        : 'bg-[#F8FAF8]/60 border-dashed border-[#CBD5E1] opacity-75'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`text-xs font-bold font-mono-num ${
                          unlocked ? stiker.accentText : 'text-[#64748B]'
                        }`}
                      >
                        {unlocked ? 'TERBUKA' : 'TERKUNCI'}
                      </span>
                      <Award
                        className={`w-5 h-5 ${
                          unlocked ? 'text-[#D97706]' : 'text-[#94A3B8]'
                        }`}
                      />
                    </div>
                    <h3 className="font-display text-sm font-bold text-[#1E3228]">
                      {stiker.title}
                    </h3>
                    <p className="text-xs text-[#536B5E] mt-1 leading-relaxed">
                      {stiker.caption}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* STATE 2: PLAYING */}
      {gameState === 'PLAYING' && currentQuestion && (
        <div className="space-y-5">
          {/* Step Progress Bar */}
          <div className="bg-white border border-[#DCE5DC] rounded-2xl px-5 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <ShoppingBasket className="w-5 h-5 text-[#0F766E] shrink-0" />
              <span className="text-sm font-semibold text-[#1E3228]">
                Langkah {questionIndex + 1} dari {activeLevel.questions.length}
              </span>
            </div>

            <div className="flex items-center gap-2 flex-1 max-w-md">
              {activeLevel.questions.map((q, idx) => {
                const isDone = idx < questionIndex;
                const isCurrent = idx === questionIndex;
                return (
                  <div
                    key={q.id}
                    className={`h-2.5 flex-1 rounded-full transition-colors ${
                      isDone
                        ? 'bg-[#0F766E]'
                        : isCurrent
                        ? 'bg-[#F59E0B]'
                        : 'bg-[#E2EBE2]'
                    }`}
                    aria-label={`Langkah ${idx + 1} ${
                      isDone ? 'selesai' : isCurrent ? 'sedang dikerjakan' : 'belum'
                    }`}
                  />
                );
              })}
            </div>

            <span className="text-xs text-[#536B5E] font-medium">
              Belanjaan: {playerName}
            </span>
          </div>

          {/* Active Interactive Stage */}
          {currentQuestion.type === 'number_line' && (
            <NumberLineChallenge
              question={currentQuestion}
              onSuccess={handleQuestionSuccess}
            />
          )}

          {currentQuestion.type === 'thermometer' && (
            <ThermometerChallenge
              question={currentQuestion}
              onSuccess={handleQuestionSuccess}
            />
          )}

          {currentQuestion.type === 'fraction' && (
            <FractionChallenge
              question={currentQuestion}
              onSuccess={handleQuestionSuccess}
            />
          )}
        </div>
      )}

      {/* STATE 3: ROUND_SUMMARY */}
      {gameState === 'ROUND_SUMMARY' && (
        <div className="bg-white border border-[#DCE5DC] rounded-2xl p-6 sm:p-10 max-w-3xl mx-auto text-center space-y-6">
          <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-[#0F766E] bg-[#E6F4EE]">
            <img
              src={ASSET_PATHS.playerAvatar}
              alt="Pemain berhasil pulang membawa belanjaan"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#0F766E]">
              Misi Selesai · {activeLevel.title}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E3228] text-balance">
              Selamat, {playerName}! Belanjaan Emak Lengkap Semua
            </h2>
            <p className="text-sm sm:text-base text-[#476054] max-w-xl mx-auto leading-relaxed">
              Kamu sudah melangkah dengan tenang di garis bilangan dan menakar
              pecahan dengan tepat di Warung Ibu Nani.
            </p>
          </div>

          {earnedSticker && (
            <div className="p-5 bg-[#FEF9EE] border border-[#F5E0A3] rounded-2xl max-w-md mx-auto flex items-center gap-4 text-left">
              <div className="w-12 h-12 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-semibold text-[#B45309]">
                  Stiker Baru Terbuka
                </div>
                <div className="font-display text-base font-bold text-[#1E3228]">
                  {earnedSticker.title}
                </div>
                <div className="text-xs text-[#536B5E] mt-0.5">
                  {earnedSticker.caption}
                </div>
              </div>
            </div>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => handleStartLevel(activeLevel.id)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#1E3228] bg-[#F4F7F4] hover:bg-[#E2EBE2] border border-[#DCE5DC] rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              Ulangi Level Ini
            </button>

            {nextLevel ? (
              <button
                type="button"
                onClick={() => handleStartLevel(nextLevel.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#0D625B] rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <CheckCircle2 className="w-4 h-4" />
                Lanjut ke {nextLevel.title}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onChangeGameState('TITLE_MENU')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#0D625B] rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                Lihat Semua Level & Stiker
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
