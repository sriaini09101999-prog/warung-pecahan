import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { FractionQuestion } from '../types/game';
import { ASSET_PATHS } from '../data/missions';
import { calmAudio } from '../utils/sound';

interface FractionChallengeProps {
  question: FractionQuestion;
  onSuccess: () => void;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function createSlicePath(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return [
    'M',
    cx,
    cy,
    'L',
    start.x,
    start.y,
    'A',
    r,
    r,
    0,
    largeArc,
    0,
    end.x,
    end.y,
    'Z',
  ].join(' ');
}

export const FractionChallenge: React.FC<FractionChallengeProps> = ({
  question,
  onSuccess,
}) => {
  const [selectedSlices, setSelectedSlices] = useState<number[]>([]);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{
    kind: 'idle' | 'retry' | 'success';
    message: string;
  }>({ kind: 'idle', message: '' });

  useEffect(() => {
    setSelectedSlices([]);
    setShowHint(false);
    setFeedback({ kind: 'idle', message: '' });
  }, [question]);

  const toggleSlice = (index: number) => {
    if (feedback.kind === 'success') return;
    setFeedback({ kind: 'idle', message: '' });
    if (question.visualKind === 'jar') {
      // For measuring jar, clicking level i fills 1..i+1 (or toggles down if clicking top filled)
      const clickedCount = index + 1;
      const nextCount =
        selectedSlices.length === clickedCount ? clickedCount - 1 : clickedCount;
      const next = Array.from({ length: nextCount }, (_, idx) => idx);
      setSelectedSlices(next);
      calmAudio.playSliceSelect(nextCount);
      return;
    }

    setSelectedSlices((prev) => {
      const exists = prev.includes(index);
      const next = exists
        ? prev.filter((s) => s !== index)
        : [...prev, index];
      calmAudio.playSliceSelect(next.length);
      return next;
    });
  };

  const handleReset = () => {
    if (feedback.kind === 'success') return;
    setSelectedSlices([]);
    setFeedback({ kind: 'idle', message: '' });
    calmAudio.playStep('neutral');
  };

  const handleCheck = () => {
    const count = selectedSlices.length;
    if (count === question.targetNumerator) {
      calmAudio.playSuccess();
      setFeedback({
        kind: 'success',
        message: `Hebat! Kamu sudah menyiapkan ${count}/${question.totalParts} bagian ${question.itemName} untuk keranjang belanja.`,
      });
    } else {
      calmAudio.playGentleRetry();
      const diffMsg =
        count < question.targetNumerator
          ? `Baru terpilih ${count}/${question.totalParts}. Tambah ${
              question.targetNumerator - count
            } bagian lagi ya.`
          : `Terpilih ${count}/${question.totalParts}, kebanyakan ${
              count - question.targetNumerator
            } bagian. Ketuk lagi untuk mengurangi.`;
      setFeedback({
        kind: 'retry',
        message: diffMsg,
      });
    }
  };

  const activeFillColor =
    question.visualKind === 'cake'
      ? '#34D399'
      : question.visualKind === 'martabak'
      ? '#F59E0B'
      : question.visualKind === 'watermelon'
      ? '#FB7185'
      : '#38BDF8';

  const inactiveFillColor =
    question.visualKind === 'cake'
      ? '#F3FAF6'
      : question.visualKind === 'martabak'
      ? '#FEF9EE'
      : question.visualKind === 'watermelon'
      ? '#FFF1F2'
      : '#F0F9FF';

  return (
    <div className="space-y-6">
      {/* Warung Story Card */}
      <div className="bg-white border border-[#DCE5DC] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#DCE5DC] shrink-0 bg-[#FEF9EE]">
          <img
            src={ASSET_PATHS.ibuWarungAvatar}
            alt="Ibu Nani penjaga warung"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#536B5E] mb-1.5">
            <span>
              {question.sceneTitle} · {question.conceptLabel}
            </span>
            <span className="font-mono-num font-semibold text-[#0F766E]">
              Target: {question.displayTargetLabel}
            </span>
          </div>
          <p className="text-base sm:text-lg leading-relaxed text-[#1E3228] font-medium">
            {question.storyText}
          </p>
        </div>
      </div>

      {/* Interactive Fraction Stage */}
      <div className="bg-white border border-[#DCE5DC] rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <p className="text-sm text-[#536B5E]">
            {question.visualKind === 'jar'
              ? 'Ketuk bagian gelas ukur untuk menuang isi sesuai pecahan yang diminta.'
              : 'Ketuk potongan makanan untuk memilih bagian pecahan yang diminta.'}
          </p>
          <button
            type="button"
            onClick={() => setShowHint((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F766E] bg-[#E6F4EE] hover:bg-[#D5ECE2] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <HelpCircle className="w-4 h-4" />
            {showHint ? 'Tutup Petunjuk' : 'Minta Petunjuk'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left: Interactive SVG Manipulative */}
          <div className="md:col-span-7 flex flex-col items-center justify-center py-4 bg-[#F8FAF8] border border-[#EDF2ED] rounded-2xl">
            {question.visualKind === 'jar' ? (
              <div className="flex flex-col items-center">
                <div className="w-36 border-2 border-[#64748B] border-t-0 rounded-b-2xl p-1.5 bg-white flex flex-col-reverse gap-1">
                  {Array.from({ length: question.totalParts }, (_, idx) => {
                    const isFilled = selectedSlices.includes(idx);
                    const isAdditionSecond =
                      question.additionContext &&
                      isFilled &&
                      idx >= question.additionContext.firstNum;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => toggleSlice(idx)}
                        aria-label={`Isi gelas sampai bagian ${idx + 1} dari ${
                          question.totalParts
                        }`}
                        className="w-full h-10 rounded-lg border transition-colors flex items-center justify-between px-3 font-mono-num text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
                        style={{
                          backgroundColor: isFilled
                            ? isAdditionSecond
                              ? '#0EA5E9'
                              : '#38BDF8'
                            : '#F8FAFC',
                          borderColor: isFilled ? '#0284C7' : '#CBD5E1',
                          color: isFilled ? '#FFFFFF' : '#475569',
                        }}
                      >
                        <span>
                          {idx + 1}/{question.totalParts}
                        </span>
                        <span>{isFilled ? 'Terisi' : 'Kosong'}</span>
                      </button>
                    );
                  })}
                </div>
                <span className="mt-3 text-xs font-medium text-[#536B5E]">
                  {question.itemName} ({question.totalParts} Garis Takar)
                </span>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <svg
                  viewBox="0 0 240 240"
                  className="w-56 h-56 sm:w-64 sm:h-64 select-none"
                  role="img"
                  aria-label={`Piring ${question.itemName} dibagi menjadi ${question.totalParts} bagian`}
                >
                  {/* Outer wooden plate */}
                  <circle
                    cx="120"
                    cy="120"
                    r="112"
                    fill="#F3EDE2"
                    stroke="#D6C7B2"
                    strokeWidth="3"
                  />
                  {Array.from({ length: question.totalParts }, (_, idx) => {
                    const stepAngle = 360 / question.totalParts;
                    const startAngle = idx * stepAngle;
                    const endAngle = (idx + 1) * stepAngle;
                    const isSelected = selectedSlices.includes(idx);
                    const midAngle = startAngle + stepAngle / 2;
                    const labelPos = polarToCartesian(120, 120, 62, midAngle);

                    return (
                      <g
                        key={idx}
                        onClick={() => toggleSlice(idx)}
                        className="cursor-pointer transition-opacity hover:opacity-90"
                      >
                        <path
                          d={createSlicePath(
                            120,
                            120,
                            96,
                            startAngle,
                            endAngle
                          )}
                          fill={
                            isSelected ? activeFillColor : inactiveFillColor
                          }
                          stroke="#536B5E"
                          strokeWidth="2.2"
                        />
                        <text
                          x={labelPos.x}
                          y={labelPos.y}
                          textAnchor="middle"
                          dominantBaseline="central"
                          className="font-mono-num text-[11px] font-bold pointer-events-none"
                          fill={isSelected ? '#1E3228' : '#64748B'}
                        >
                          1/{question.totalParts}
                        </text>
                      </g>
                    );
                  })}
                </svg>
                <span className="mt-2 text-xs font-medium text-[#536B5E]">
                  {question.itemName} · Total {question.totalParts} Potongan
                </span>
              </div>
            )}
          </div>

          {/* Right: Live Fraction Notation Card */}
          <div className="md:col-span-5 space-y-4">
            <div className="p-5 bg-[#F8FAF8] border border-[#DCE5DC] rounded-2xl">
              <div className="text-xs font-medium text-[#536B5E] mb-3">
                Pecahan yang Kamu Pilih Sekarang
              </div>

              <div className="flex items-center gap-6">
                {/* Large Vertical Fraction Notation */}
                <div className="flex flex-col items-center px-5 py-3 bg-white border border-[#DCE5DC] rounded-xl min-w-[88px]">
                  <span className="font-mono-num text-3xl font-bold text-[#0F766E]">
                    {selectedSlices.length}
                  </span>
                  <div className="w-10 h-0.5 bg-[#1E3228] my-1.5" />
                  <span className="font-mono-num text-3xl font-bold text-[#1E3228]">
                    {question.totalParts}
                  </span>
                </div>

                <div className="space-y-1.5 text-sm">
                  <div>
                    <span className="font-semibold text-[#0F766E]">
                      Pembilang ({selectedSlices.length}):
                    </span>{' '}
                    <span className="text-[#476054]">bagian yang diambil</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#1E3228]">
                      Penyebut ({question.totalParts}):
                    </span>{' '}
                    <span className="text-[#476054]">jumlah semua potongan</span>
                  </div>
                </div>
              </div>

              {question.equivalentContext && (
                <div className="mt-4 pt-3 border-t border-[#E2EBE2] text-xs text-[#536B5E]">
                  Petunjuk Pecahan Senilai: cari jumlah potongan yang luasnya
                  sama persis dengan{' '}
                  <span className="font-mono-num font-bold text-[#1E3228]">
                    {question.equivalentContext.baseNum}/
                    {question.equivalentContext.baseDen}
                  </span>
                  .
                </div>
              )}

              {question.additionContext && (
                <div className="mt-4 pt-3 border-t border-[#E2EBE2] text-xs text-[#536B5E]">
                  Penjumlahan:{' '}
                  <span className="font-mono-num font-bold text-[#1E3228]">
                    {question.additionContext.firstNum}/{question.totalParts} +{' '}
                    {question.additionContext.secondNum}/{question.totalParts}
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleReset}
                disabled={feedback.kind === 'success'}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-[#536B5E] hover:text-[#1E3228] hover:bg-[#F4F7F4] border border-[#DCE5DC] disabled:opacity-45 rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
                Kosongkan
              </button>

              {feedback.kind === 'success' ? (
                <button
                  type="button"
                  onClick={onSuccess}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#0D625B] rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  Lanjut Berikutnya
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleCheck}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#0D625B] rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Masukkan Keranjang
                </button>
              )}
            </div>
          </div>
        </div>

        {showHint && (
          <div className="mt-4 p-4 bg-[#FEF9E7] border border-[#F5E0A3] rounded-xl text-sm text-[#78550C]">
            <span className="font-semibold">Petunjuk Tenang: </span>
            {question.hintText}
          </div>
        )}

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
