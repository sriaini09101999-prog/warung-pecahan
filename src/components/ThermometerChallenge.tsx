import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Snowflake,
  Thermometer,
} from 'lucide-react';
import { ThermometerQuestion } from '../types/game';
import { calmAudio } from '../utils/sound';

interface ThermometerChallengeProps {
  question: ThermometerQuestion;
  onSuccess: () => void;
}

export const ThermometerChallenge: React.FC<ThermometerChallengeProps> = ({
  question,
  onSuccess,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{
    kind: 'idle' | 'retry' | 'success';
    message: string;
  }>({ kind: 'idle', message: '' });

  useEffect(() => {
    setSelectedId(null);
    setShowHint(false);
    setFeedback({ kind: 'idle', message: '' });
  }, [question]);

  const handleSelect = (itemId: string) => {
    if (feedback.kind === 'success') return;
    setSelectedId(itemId);
    setFeedback({ kind: 'idle', message: '' });
    calmAudio.playStep('neutral');
  };

  const handleCheck = () => {
    if (!selectedId) {
      setFeedback({
        kind: 'retry',
        message: 'Pilih salah satu minuman atau es krim terlebih dahulu ya.',
      });
      return;
    }

    if (selectedId === question.correctItemId) {
      calmAudio.playSuccess();
      const chosen = question.items.find((i) => i.id === selectedId);
      setFeedback({
        kind: 'success',
        message: `Benar sekali! ${chosen?.name} (${chosen?.temp}°C) adalah jawaban yang tepat.`,
      });
    } else {
      calmAudio.playGentleRetry();
      setFeedback({
        kind: 'retry',
        message:
          question.comparisonRule === 'colder'
            ? 'Ingat ya, pada suhu di bawah 0°C, angka negatif yang lebih besar nilainya lebih kecil dan lebih dingin!'
            : 'Perhatikan termometernya: angka negatif yang letaknya lebih tinggi (lebih dekat ke 0°C) terasa lebih hangat.',
      });
    }
  };

  const marks = [2, 0, -2, -4, -6, -8, -10];

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#DCE5DC] rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#536B5E] mb-2">
          <span>
            {question.sceneTitle} · {question.conceptLabel}
          </span>
          <span className="font-mono-num font-semibold text-[#0F766E]">
            Perbandingan Bilangan Negatif
          </span>
        </div>
        <p className="text-base sm:text-lg leading-relaxed text-[#1E3228] font-medium">
          {question.storyText}
        </p>
      </div>

      <div className="bg-white border border-[#DCE5DC] rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <p className="text-sm text-[#536B5E]">
            Bandingkan tinggi air raksa pada termometer, lalu pilih satu jawaban:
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {question.items.map((item) => {
            const isSelected = selectedId === item.id;
            // Map temp from -10..+2 into fill height percentage (0..100%)
            const fillPct = Math.max(
              10,
              Math.min(95, ((item.temp + 10) / 12) * 100)
            );
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`text-left p-5 rounded-2xl border transition-all flex items-center gap-5 min-h-[140px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                  isSelected
                    ? 'bg-[#E6F4EE] border-[#0F766E] ring-2 ring-[#0F766E]/25'
                    : 'bg-[#F8FAF8] border-[#DCE5DC] hover:border-[#9CB3A4]'
                }`}
              >
                {/* Visual Thermometer Gauge */}
                <div className="flex items-center gap-2 shrink-0">
                  <div className="flex flex-col justify-between h-28 text-[10px] font-mono-num text-[#536B5E] text-right">
                    {marks.map((m) => (
                      <span key={m}>{m > 0 ? `+${m}` : m}°</span>
                    ))}
                  </div>
                  <div className="relative w-5 h-28 bg-white border border-[#B6C9BC] rounded-full overflow-hidden flex flex-col justify-end">
                    <div
                      className="w-full bg-[#0EA5E9] transition-all duration-300 rounded-b-full"
                      style={{ height: `${fillPct}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[#0F766E]">
                    <Snowflake className="w-4 h-4 shrink-0" />
                    <span className="font-mono-num text-xl font-bold text-[#1E3228]">
                      {item.temp}°C
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#1E3228]">
                    {item.name}
                  </h3>
                  <p className="text-sm text-[#536B5E]">{item.description}</p>
                  <p className="text-xs font-semibold text-[#0F766E] pt-1">
                    {isSelected ? '✓ Terpilih' : 'Ketuk untuk memilih'}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 pt-4 border-t border-[#EDF2ED] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-[#536B5E]">
            <Thermometer className="w-4 h-4 text-[#0F766E]" />
            <span>
              Aturan suhu: semakin ke bawah di bawah 0°C, udara semakin dingin.
            </span>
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
