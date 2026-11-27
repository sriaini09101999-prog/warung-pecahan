import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { NumberLineStepQuestion } from '../types/game';
import { ASSET_PATHS } from '../data/missions';
import { calmAudio } from '../utils/sound';

interface NumberLineChallengeProps {
  question: NumberLineStepQuestion;
  onSuccess: () => void;
}

export const NumberLineChallenge: React.FC<NumberLineChallengeProps> = ({
  question,
  onSuccess,
}) => {
  const [currentPos, setCurrentPos] = useState<number>(question.startPos);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{
    kind: 'idle' | 'retry' | 'success';
    message: string;
  }>({ kind: 'idle', message: '' });

  useEffect(() => {
    setCurrentPos(question.startPos);
    setShowHint(false);
    setFeedback({ kind: 'idle', message: '' });
  }, [question]);

  const numbers: number[] = [];
  for (let n = question.minRange; n <= question.maxRange; n += 1) {
    numbers.push(n);
  }

  const formatSigned = (val: number) => (val > 0 ? `+${val}` : `${val}`);

  const handleStep = (delta: number) => {
    if (feedback.kind === 'success') return;
    const next = Math.max(
      question.minRange,
      Math.min(question.maxRange, currentPos + delta)
    );
    if (next === currentPos) return;
    setCurrentPos(next);
    setFeedback({ kind: 'idle', message: '' });
    calmAudio.playStep(delta > 0 ? 'forward' : 'backward');
  };

  const handleSelectStone = (val: number) => {
    if (feedback.kind === 'success') return;
    const dir =
      val > currentPos ? 'forward' : val < currentPos ? 'backward' : 'neutral';
    setCurrentPos(val);
    setFeedback({ kind: 'idle', message: '' });
    calmAudio.playStep(dir);
  };

  const handleCheck = () => {
    if (currentPos === question.targetPos) {
      calmAudio.playSuccess();
      setFeedback({
        kind: 'success',
        message: `Tepat sekali! Posisi akhirmu berada di batu angka ${formatSigned(
          question.targetPos
        )}.`,
      });
    } else {
      calmAudio.playGentleRetry();
      const diff = question.targetPos - currentPos;
      const guide =
        diff > 0
          ? 'Coba geser sedikit lagi ke kanan (maju).'
          : 'Coba geser sedikit lagi ke kiri (mundur).';
      setFeedback({
        kind: 'retry',
        message: `Sekarang kamu berada di ${formatSigned(currentPos)}. ${guide}`,
      });
    }
  };

  const handleResetPos = () => {
    if (feedback.kind === 'success') return;
    setCurrentPos(question.startPos);
    setFeedback({ kind: 'idle', message: '' });
    calmAudio.playStep('neutral');
  };

  const totalCount = numbers.length;
  const getPercent = (val: number) => {
    const idx = val - question.minRange;
    return ((idx + 0.5) / totalCount) * 100;
  };

  const intermediatePos = question.startPos + question.delta1;

  return (
    <div className="space-y-6">
      {/* Story & Math Equation Strip */}
      <div className="bg-white border border-[#DCE5DC] rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#536B5E] mb-2">
          <span>
            {question.sceneTitle} · {question.conceptLabel}
          </span>
          <span className="font-mono-num font-semibold text-[#0F766E]">
            Garis Bilangan {formatSigned(question.minRange)} s.d.{' '}
            {formatSigned(question.maxRange)}
          </span>
        </div>

        <p className="text-base sm:text-lg leading-relaxed text-[#1E3228] font-medium">
          {question.storyText}
        </p>

        {/* Step Formula Visual */}
        <div className="mt-4 pt-4 border-t border-[#EDF2ED] flex flex-wrap items-center gap-4 text-sm text-[#476054]">
          <div>
            Posisi Awal:{' '}
            <span className="font-mono-num font-bold text-[#1E3228]">
              {formatSigned(question.startPos)}
            </span>
          </div>
          <span aria-hidden="true">·</span>
          <div>
            Langkah 1:{' '}
            <span
              className={`font-mono-num font-bold ${
                question.delta1 >= 0 ? 'text-[#0F766E]' : 'text-[#C2410C]'
              }`}
            >
              {question.delta1 >= 0
                ? `Maju ${formatSigned(question.delta1)}`
                : `Mundur ${question.delta1}`}
            </span>
          </div>
          {question.delta2 !== undefined && (
            <>
              <span aria-hidden="true">·</span>
              <div>
                Langkah 2:{' '}
                <span
                  className={`font-mono-num font-bold ${
                    question.delta2 >= 0 ? 'text-[#0F766E]' : 'text-[#C2410C]'
                  }`}
                >
                  {question.delta2 >= 0
                    ? `Maju ${formatSigned(question.delta2)}`
                    : `Mundur ${question.delta2}`}
                </span>
              </div>
            </>
          )}
          <span aria-hidden="true">·</span>
          <div>
            Pilihanmu:{' '}
            <span className="font-mono-num font-bold text-[#0F766E]">
              {formatSigned(currentPos)}
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Kampung Stepping-Stone Number Line */}
      <div className="bg-white border border-[#DCE5DC] rounded-2xl p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <p className="text-sm text-[#536B5E]">
            Ketuk batu angka di bawah atau gunakan tombol Mundur / Maju untuk melangkah.
          </p>
          <button
            type="button"
            onClick={() => setShowHint((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F766E] bg-[#E6F4EE] hover:bg-[#D5ECE2] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <HelpCircle className="w-4 h-4" />
            {showHint ? 'Tutup Petunjuk' : 'Lihat Jejak Langkah'}
          </button>
        </div>

        <div className="overflow-x-auto pb-2">
          <div className="min-w-[680px]">
            {/* Visual Arcs & Character Track */}
            <div className="relative h-28 select-none">
              {/* Optional Hint Curved Jump Arcs */}
              {showHint && (
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 1000 112"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <marker
                      id="arrow-hint-1"
                      markerWidth="6"
                      markerHeight="6"
                      refX="5"
                      refY="3"
                      orient="auto"
                    >
                      <path d="M0,0 L6,3 L0,6 Z" fill="#0F766E" />
                    </marker>
                    <marker
                      id="arrow-hint-2"
                      markerWidth="6"
                      markerHeight="6"
                      refX="5"
                      refY="3"
                      orient="auto"
                    >
                      <path d="M0,0 L6,3 L0,6 Z" fill="#D97706" />
                    </marker>
                  </defs>
                  {(() => {
                    const x1 = getPercent(question.startPos) * 10;
                    const x2 = getPercent(intermediatePos) * 10;
                    const midX = (x1 + x2) / 2;
                    return (
                      <path
                        d={`M ${x1} 92 Q ${midX} 22 ${x2} 92`}
                        fill="none"
                        stroke="#0F766E"
                        strokeWidth="2.5"
                        strokeDasharray="6 4"
                        markerEnd="url(#arrow-hint-1)"
                      />
                    );
                  })()}
                  {question.delta2 !== undefined &&
                    (() => {
                      const x2 = getPercent(intermediatePos) * 10;
                      const x3 = getPercent(question.targetPos) * 10;
                      const midX = (x2 + x3) / 2;
                      return (
                        <path
                          d={`M ${x2} 92 Q ${midX} 36 ${x3} 92`}
                          fill="none"
                          stroke="#D97706"
                          strokeWidth="2.5"
                          strokeDasharray="6 4"
                          markerEnd="url(#arrow-hint-2)"
                        />
                      );
                    })()}
                </svg>
              )}

              {/* Start Position Marker */}
              <div
                className="absolute bottom-1 -translate-x-1/2 flex flex-col items-center pointer-events-none"
                style={{ left: `${getPercent(question.startPos)}%` }}
              >
                <span className="text-[11px] font-medium text-[#536B5E] whitespace-nowrap">
                  Awal
                </span>
                <div className="w-1.5 h-3 bg-[#9CB3A4] rounded-full mt-0.5" />
              </div>

              {/* Moving Player Avatar */}
              <div
                className="absolute bottom-3 -translate-x-1/2 transition-transform duration-200 ease-out"
                style={{
                  left: `${getPercent(currentPos)}%`,
                }}
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#0F766E] bg-white shadow-sm">
                    <img
                      src={ASSET_PATHS.playerAvatar}
                      alt="Posisi anak di garis bilangan"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="mt-1 px-2 py-0.5 bg-[#0F766E] text-white font-mono-num text-xs font-bold rounded-md">
                    {formatSigned(currentPos)}
                  </span>
                </div>
              </div>
            </div>

            {/* Stepping Stones Row */}
            <div className="relative flex items-center justify-between pt-2 pb-1">
              <div
                className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-1 bg-[#DCE5DC] rounded-full"
                aria-hidden="true"
              />
              {numbers.map((num) => {
                const isSelected = num === currentPos;
                const isStart = num === question.startPos;
                const isZero = num === 0;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => handleSelectStone(num)}
                    aria-label={`Pilih batu angka ${formatSigned(num)}`}
                    className={`relative z-10 min-w-[42px] h-11 rounded-xl font-mono-num text-sm font-bold transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                      isSelected
                        ? 'bg-[#0F766E] text-white scale-110 shadow-sm'
                        : isZero
                        ? 'bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B] hover:scale-105'
                        : isStart
                        ? 'bg-[#E6F4EE] text-[#0F766E] border border-[#86C5AC] hover:scale-105'
                        : num < 0
                        ? 'bg-[#FFF7ED] text-[#9A3412] border border-[#FED7AA] hover:scale-105'
                        : 'bg-[#F8FAF8] text-[#1E3228] border border-[#DCE5DC] hover:scale-105'
                    }`}
                  >
                    {formatSigned(num)}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between text-xs text-[#536B5E] mt-2 px-1">
              <span>← Arah Kiri (Mundur / Negatif)</span>
              <span className="font-medium text-[#92400E]">0 = Pos Tengah</span>
              <span>Arah Kanan (Maju / Positif) →</span>
            </div>
          </div>
        </div>

        {/* Controls Bar */}
        <div className="mt-5 pt-4 border-t border-[#EDF2ED] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              disabled={
                currentPos <= question.minRange || feedback.kind === 'success'
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#9A3412] bg-[#FFF7ED] hover:bg-[#FFEDD5] disabled:opacity-45 border border-[#FED7AA] rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              Mundur (-1)
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              disabled={
                currentPos >= question.maxRange || feedback.kind === 'success'
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0F766E] bg-[#E6F4EE] hover:bg-[#D5ECE2] disabled:opacity-45 border border-[#B2DEC8] rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              Maju (+1)
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleResetPos}
              disabled={feedback.kind === 'success'}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-[#536B5E] hover:text-[#1E3228] hover:bg-[#F4F7F4] disabled:opacity-45 rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              Ulang Posisi
            </button>
          </div>

          {feedback.kind === 'success' ? (
            <button
              type="button"
              onClick={onSuccess}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#0D625B] rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              Lanjut Langkah Berikutnya
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleCheck}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#0D625B] rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <CheckCircle2 className="w-4 h-4" />
              Periksa Jawaban
            </button>
          )}
        </div>

        {/* Gentle Hint Box */}
        {showHint && (
          <div className="mt-4 p-4 bg-[#FEF9E7] border border-[#F5E0A3] rounded-xl text-sm text-[#78550C]">
            <span className="font-semibold">Petunjuk Tenang: </span>
            {question.hintText}
          </div>
        )}

        {/* Calm Feedback Message */}
        {feedback.kind !== 'idle' && (
          <div
            role="status"
            className={`mt-4 p-4 rounded-xl border text-sm font-medium flex items-center gap-3 ${
              feedback.kind === 'success'
                ? 'bg-[#E6F4EE] border-[#A7D7C0] text-[#0F5132]'
                : 'bg-[#FFF7ED] border-[#FED7AA] text-[#9A3412]'
            }`}
          >
            {feedback.kind === 'success' ? (
              <CheckCircle2 className="w-5 h-5 shrink-0 text-[#0F766E]" />
            ) : (
              <HelpCircle className="w-5 h-5 shrink-0 text-[#C2410C]" />
            )}
            <span>{feedback.message}</span>
          </div>
        )}
      </div>
    </div>
  );
};
